(() => {
  const { AXIS_LABEL, QUESTIONS, ADVANCED_QUESTIONS, scoreAnswers } = quizData;
  const { applyLanguage, localize, setLanguage, translate } = i18n;
  const { loadFandomPortraits } = portraits;
  const { renderPicker, renderLast, renderHistory, renderTypes, renderResult, copyResult } = views;

  const $ = selector => document.querySelector(selector);
  const VIEWS = ['test', 'compatibility', 'results', 'types', 'mbti-guide'];
  const advancedMode = $('#advanced-mode');
  let questions = QUESTIONS;
  let picks = [];
  let order = [];
  let questionIndex = 0;
  let pendingAnswer = false;
  let answerTimer = null;

  // Keep the quiz in memory while switching between the two homepage URLs.
  const languageLinks = [...document.querySelectorAll('a[data-lang]')];
  for (const link of languageLinks) {
    // Resolve once so changing the document path doesn't move the switcher targets.
    link.href = new URL(link.getAttribute('href'), document.baseURI).href;
    if (location.protocol === 'file:') link.pathname += 'index.html';
  }

  function updateFileLinks() {
    const home = languageLinks.find(link => link.dataset.lang === i18n.getLanguage());
    for (const link of document.querySelectorAll('a[data-preview]')) {
      link.dataset.path ??= link.getAttribute('href');
      link.href = new URL(link.dataset.path + 'index.html', home.href).href;
    }
  }

  // Keep the full address, because switching language changes the page's folder.
  const manga = $('.tabs .english-only');
  manga.href = manga.href;

  function switchLanguage(lang) {
    setLanguage(lang);
    if (location.protocol === 'file:') updateFileLinks();
    document.querySelector('link[rel="canonical"]').href =
      document.querySelector(`link[hreflang="${lang}"]`).href;
    refreshQuizSchema();
    resultCard.refresh();
    compatibilityView.refreshLanguage();
    const detail = typeDetail();
    if (detail?.key === 'type') views.renderProfile(detail.type);
  }

  window.addEventListener('popstate', () => {
    const current = languageLinks.find(link => link.pathname === location.pathname);
    if (current && current.dataset.lang !== i18n.getLanguage()) switchLanguage(current.dataset.lang);
  });

  function canResumeQuiz() {
    return picks.length > 0 && questionIndex < questions.length;
  }

  function typeDetail() {
    const [page, query] = location.hash.split('?');
    if (page !== '#types') return null;
    const params = new URLSearchParams(query);
    for (const key of ['type', 'match']) {
      const type = params.get(key);
      if (Object.hasOwn(characterData.TYPES, type)) return { key, type };
    }
    return null;
  }

  function route(event) {
    if (location.hash === '#characters') history.replaceState(history.state, '', '#types');
    const hash = location.hash;
    const name = hash.slice(1).split('?')[0];
    const view = VIEWS.includes(name) ? name : 'test';
    for (const name of VIEWS) {
      $(`#view-${name}`).hidden = name !== view;
    }
    for (const tab of document.querySelectorAll('.tabs a')) {
      if (tab.dataset.view === view) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    }

    const results = resultHistory.list();
    if (view === 'types') {
      const detail = typeDetail();
      if (detail) {
        // Direct links have no in-app page to go back to.
        if (history.state?.canGoBack === undefined) {
          history.replaceState({ ...history.state, canGoBack: Boolean(event?.oldURL) }, '');
        }
        if (detail.key === 'type') views.renderProfile(detail.type);
        else renderResult({ type: detail.type });
        $('#view-types h1').focus({ preventScroll: true });
      } else {
        renderTypes(results[0]?.type);
      }
      window.scrollTo(0, history.state?.typesScroll ?? 0);
    }
    if (location.protocol === 'file:') {
      updateFileLinks();
    }
    if (view === 'test') renderLast(results[0]);
    if (view === 'results') renderHistory(results);
    if (view === 'compatibility') compatibilityView.open(hash, results[0]?.type);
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
    const resumeButton = $('#btn-resume');
    resumeButton.hidden = !canResume;
    if (canResume) {
      resumeButton.textContent = `Resume the test (${questions.length} questions)`;
      localize(resumeButton);
    }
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
    if (!window.confirm(translate('Are you sure you want to remove this saved result?'))) return;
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
    questions = advancedMode.checked ? ADVANCED_QUESTIONS : QUESTIONS;
    order = questions.map(() => Math.random() < 0.5);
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
    const question = questions[questionIndex];
    const options = order[questionIndex] ? [question.b, question.a] : [question.a, question.b];
    $('#q-count').textContent = `Question ${questionIndex + 1} of ${questions.length}`;
    $('#q-axis').textContent = AXIS_LABEL[question.axis];
    $('#q-text').textContent = question.text;

    const progress = $('#q-progress');
    progress.setAttribute('aria-valuenow', String(questionIndex));
    progress.setAttribute('aria-valuemax', String(questions.length));
    progress.firstElementChild.style.width = `${questionIndex / questions.length * 100}%`;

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
    if (pendingAnswer || questionIndex >= questions.length) return;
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
    if (questionIndex === questions.length) finish();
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

  advancedMode.addEventListener('change', () => {
    const length = $('#test-length');
    length.textContent = advancedMode.checked
      ? `${ADVANCED_QUESTIONS.length} questions · about 5 minutes`
      : `${QUESTIONS.length} questions · about 3 minutes`;
    localize(length);
  });

  $('.tabs').addEventListener('focusin', event => {
    event.target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });

  document.addEventListener('click', event => {
    const control = event.target.closest('button, a');
    if (!control) return;

    if (control.classList.contains('brand')) {
      if (!event.defaultPrevented && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) showHome();
      return;
    }
    if (control.dataset.lang) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      control.hash = location.hash;
      control.search = location.search;
      event.preventDefault();
      if (location.protocol !== 'file:') history.replaceState(history.state, '', control.href);
      switchLanguage(control.dataset.lang);
      return;
    }
    if (control.id === 'types-back') {
      if (history.state?.canGoBack) history.back();
      else location.hash = '#types';
      return;
    }
    // Keep an unfinished quiz in memory while browsing profiles.
    if (control.dataset.preview && canResumeQuiz() && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      if (control.closest('#view-types')) history.replaceState({ ...history.state, typesScroll: window.scrollY }, '');
      location.hash = control.dataset.preview;
      return;
    }
    if (control.closest('#view-types') && control.hash?.startsWith('#types?')) {
      history.replaceState({ ...history.state, typesScroll: window.scrollY }, '');
    }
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
    if (control.dataset.type && control.closest('#picker')) location.hash = `#types?match=${control.dataset.type}`;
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
  applyLanguage();
  renderPicker();
  route();
  loadFandomPortraits();
})();
