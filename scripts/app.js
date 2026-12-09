(() => {
  const { AXIS_LABEL, QUESTIONS, scoreAnswers } = quizData;
  const { TYPES } = characterData;
  const { applyLanguage, localize, setLanguage } = i18n;
  const { loadFandomPortraits } = portraits;
  const { renderPicker, renderLast, renderTypes, renderCharacters, renderResult, copyResult } = views;

  const $ = selector => document.querySelector(selector);
  const VIEWS = ['test', 'types', 'characters', 'mbti-guide'];
  const STORE_KEY = 'chiikawa-mbti-last';
  let lastType = null;
  let picks = [];
  let order = [];
  let questionIndex = 0;
  let pendingAnswer = false;
  let answerTimer = null;

  function loadLast() {
    try {
      const saved = localStorage.getItem(STORE_KEY);
      if (Object.hasOwn(TYPES, saved)) lastType = saved;
    } catch {
      // Storage may be disabled.
    }
  }

  function saveLast(type) {
    lastType = type;
    try {
      if (type === null) localStorage.removeItem(STORE_KEY);
      else localStorage.setItem(STORE_KEY, type);
    } catch {
      // Storage may be disabled.
    }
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

    if (view === 'types') renderTypes(lastType);
    if (view === 'characters') renderCharacters();
    if (view === 'test') renderLast(lastType);
  }

  function showScreen(name) {
    $('#screen-start').hidden = name !== 'start';
    $('#screen-quiz').hidden = name !== 'quiz';
    $('#screen-result').hidden = name !== 'result';
    window.scrollTo(0, 0);
  }

  function showHome() {
    clearTimeout(answerTimer);
    const canResume = picks.length > 0 && questionIndex < QUESTIONS.length;
    $('#btn-start').hidden = canResume;
    $('#btn-resume').hidden = !canResume;
    $('#btn-restart').hidden = !canResume;
    renderLast(lastType);
    showScreen('start');
  }

  function removeLast() {
    saveLast(null);
    if (questionIndex === QUESTIONS.length) picks = [];
    const result = $('#screen-result');
    result.replaceChildren();
    delete result.dataset.type;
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
    const { type, counts } = scoreAnswers(picks);
    saveLast(type);
    showResult(type, counts);
  }

  function showResult(type, counts) {
    renderResult(type, counts);
    showScreen('result');
    if (location.hash !== '#test') location.hash = '#test';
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
    if (control.id === 'btn-start' || control.id === 'btn-restart' || control.id === 'btn-retake') return startQuiz();
    if (control.id === 'btn-back') return back();
    if (control.id === 'btn-copy') return copyResult();
    if (control.hasAttribute('data-remove-result')) return removeLast();
    if (control.classList.contains('opt')) return choose(control.dataset.pole);
    if (control.dataset.show) return showResult(control.dataset.show);
    if (control.dataset.type && control.closest('#picker')) showResult(control.dataset.type);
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
  loadLast();
  renderPicker();
  route();
  applyLanguage();
  loadFandomPortraits();
})();
