(() => {
  const { AXIS_LABEL, QUESTIONS, scoreAnswers } = quizData;
  const { applyLanguage, localize, setLanguage } = i18n;
  const { loadFandomPortraits } = portraits;
  const { renderPicker, renderLast, renderHistory, renderTypes, renderCharacters, renderResult, copyResult } = views;

  const $ = selector => document.querySelector(selector);
  const VIEWS = ['test', 'results', 'types', 'characters', 'mbti-guide'];
  let picks = [];
  let order = [];
  let questionIndex = 0;
  let pendingAnswer = false;
  let answerTimer = null;

  function canResumeQuiz() {
    return picks.length > 0 && questionIndex < QUESTIONS.length;
  }

  function route() {
    const hash = location.hash.slice(1);
    const view = VIEWS.includes(hash) ? hash : 'test';
    for (const name of VIEWS) {
      $(`#view-${name}`).hidden = name !== view;
    }
    for (const tab of document.querySelectorAll('.tabs a')) {
      if (tab.dataset.view === view) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    }

    const results = resultHistory.list();
    if (view === 'types') renderTypes(results[0]?.type);
    if (view === 'characters') renderCharacters();
    if (view === 'test') renderLast(results[0]);
    if (view === 'results') renderHistory(results);
  }

  function showScreen(name) {
    $('#screen-start').hidden = name !== 'start';
    $('#screen-quiz').hidden = name !== 'quiz';
    $('#screen-result').hidden = name !== 'result';
    window.scrollTo(0, 0);
  }

  function showHome() {
    clearTimeout(answerTimer);
    const canResume = canResumeQuiz();
    $('#btn-start').hidden = canResume;
    $('#btn-resume').hidden = !canResume;
    $('#btn-restart').hidden = !canResume;
    renderLast(resultHistory.list()[0]);
    showScreen('start');
  }

  function clearRemovedResult() {
    const result = $('#screen-result');
    if (!result.dataset.resultId || resultHistory.get(result.dataset.resultId)) return false;
    result.replaceChildren();
    delete result.dataset.type;
    delete result.dataset.resultId;
    return !result.hidden;
  }

  function removeSavedResult(id) {
    if (!resultHistory.remove(id)) return;
    const viewingRemovedResult = clearRemovedResult();
    if (!$('#view-results').hidden) {
      if (viewingRemovedResult) showHome();
      renderHistory(resultHistory.list());
      $('#history-title').focus();
      return;
    }
    showHome();
    $('#btn-start:not([hidden]), #btn-resume:not([hidden])').focus({ preventScroll: true });
  }

  function startQuiz() {
    clearTimeout(answerTimer);
    pendingAnswer = false;
    picks = [];
    questionIndex = 0;
    order = QUESTIONS.map(() => Math.random() < 0.5);
    showScreen('quiz');
    renderQuestion();
    if (location.hash !== '#test') location.hash = '#test';
  }

  function resumeQuiz() {
    showScreen('quiz');
    if (pendingAnswer) advanceQuestion();
    else renderQuestion();
    if (location.hash !== '#test') location.hash = '#test';
  }

  function renderQuestion() {
    const question = QUESTIONS[questionIndex];
    const options = order[questionIndex] ? [question.b, question.a] : [question.a, question.b];
    $('#q-count').textContent = `Question ${questionIndex + 1} of ${QUESTIONS.length}`;
    $('#q-axis').textContent = AXIS_LABEL[question.axis];
    $('#q-text').textContent = question.text;

    const progress = $('#q-progress');
    progress.setAttribute('aria-valuenow', String(questionIndex));
    progress.setAttribute('aria-valuemax', String(QUESTIONS.length));
    progress.firstElementChild.style.width = `${questionIndex / QUESTIONS.length * 100}%`;

    $('#q-opts').innerHTML = options.map((option, index) => `
      <button type="button" class="opt${picks[questionIndex] === option.pole ? ' sel' : ''}" data-pole="${option.pole}">
        <span class="key">${index ? 'B' : 'A'}</span>
        <span class="t">${option.text}</span>
      </button>
    `).join('');
    $('#btn-back').disabled = questionIndex === 0;
    const card = $('#q-card');
    card.classList.remove('rise');
    void card.offsetWidth;
    card.classList.add('rise');
    localize($('#screen-quiz'));
  }

  function choose(pole) {
    if (pendingAnswer || questionIndex >= QUESTIONS.length) return;
    pendingAnswer = true;
    picks[questionIndex] = pole;
    for (const option of document.querySelectorAll('#q-opts .opt')) {
      option.classList.toggle('sel', option.dataset.pole === pole);
    }
    answerTimer = setTimeout(advanceQuestion, 160);
  }

  function advanceQuestion() {
    pendingAnswer = false;
    questionIndex += 1;
    if (questionIndex === QUESTIONS.length) finish();
    else renderQuestion();
  }

  function back() {
    if (pendingAnswer || questionIndex === 0) return;
    questionIndex -= 1;
    renderQuestion();
  }

  function finish() {
    const result = resultHistory.add(scoreAnswers(picks));
    picks = [];
    showResult(result);
  }

  function showResult(result) {
    renderResult(result);
    showScreen('result');
    if (location.hash !== '#test') {
      location.hash = '#test';
      route();
    }
    $('#screen-result .res-name').focus({ preventScroll: true });
  }

  document.addEventListener('click', event => {
    const control = event.target.closest('button, a');
    if (!control) return;

    if (control.classList.contains('brand')) {
      if (!event.defaultPrevented && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) showHome();
      return;
    }
    if (control.dataset.lang) return setLanguage(control.dataset.lang);
    if (control.id === 'btn-resume') return resumeQuiz();
    if (control.id === 'btn-history-test') return canResumeQuiz() ? resumeQuiz() : startQuiz();
    if (control.id === 'btn-start' || control.id === 'btn-restart' || control.id === 'btn-retake') return startQuiz();
    if (control.id === 'btn-back') return back();
    if (control.id === 'btn-copy') return copyResult();
    if (control.dataset.removeResult) return removeSavedResult(control.dataset.removeResult);
    if (control.dataset.viewResult) {
      const saved = resultHistory.get(control.dataset.viewResult);
      if (saved) showResult(saved);
      return;
    }
    if (control.classList.contains('opt')) return choose(control.dataset.pole);
    if (control.dataset.show) return showResult({ type: control.dataset.show });
    if (control.dataset.type && control.closest('#picker')) showResult({ type: control.dataset.type });
  });

  document.addEventListener('keydown', event => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if ($('#view-test').hidden || $('#screen-quiz').hidden) return;
    const key = event.key.toLowerCase();
    if (key === 'arrowleft') {
      event.preventDefault();
      back();
      return;
    }
    const [first, second] = document.querySelectorAll('#q-opts .opt');
    if ((key === '1' || key === 'a') && first) {
      event.preventDefault();
      choose(first.dataset.pole);
    } else if ((key === '2' || key === 'b') && second) {
      event.preventDefault();
      choose(second.dataset.pole);
    }
  });

  window.addEventListener('hashchange', route);
  window.addEventListener('storage', event => {
    if (!resultHistory.sync(event)) return;
    if (clearRemovedResult()) showHome();
    route();
  });
  renderPicker();
  route();
  applyLanguage();
  loadFandomPortraits();
})();
