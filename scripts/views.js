const views = (() => {
  const { AXES, POLE_NAME } = quizData;
  const { CHARS, TYPES, GROUPS, CONF_LABEL, HARD, typesForChar, primaryTypeForChar } = characterData;
  const { localize, formatResult } = i18n;
  const { badge, wikiUrl } = portraits;
  const $ = selector => document.querySelector(selector);
  const legacyNote = 'Only the MBTI type was saved for this test.';

  function removeResultButton(id) {
    return `<button class="btn ghost remove-result" type="button" data-remove-result="${id}" aria-label="Remove saved result">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 6h16M9 6V3h6v3m3 0-1 15H7L6 6m4 4v7m4-7v7" />
      </svg>
    </button>`;
  }

  function savedResultActions(id) {
    return `<div class="row">
      <button class="btn ghost" type="button" data-view-result="${id}">View certificate</button>
      ${removeResultButton(id)}
    </div>`;
  }

  function groupLabel(group) {
    return `<span class="mbti-label" data-mbti-group="${group}">${GROUPS[group]}</span>`;
  }

  function typeChip(type, selected) {
    return `<a href="#types?type=${type}" class="chip mono mbti-type${selected ? ' on' : ''}" data-mbti-group="${TYPES[type].group}">${type}</a>`;
  }

  function meter(level) {
    const dots = '<i class="on"></i>'.repeat(level) + '<i></i>'.repeat(4 - level);
    return `<span class="meter" aria-hidden="true">${dots}</span>`;
  }

  function renderPicker() {
    const legend = $('#picker-legend');
    const picker = $('#picker');
    legend.innerHTML = GROUPS.map((_, index) => groupLabel(index)).join('');
    picker.innerHTML = Object.entries(TYPES).map(([type, { group }]) => `
      <button type="button" data-type="${type}" data-mbti-group="${group}" aria-label="Show result for ${type}">${type}</button>
    `).join('');
    localize(legend);
    localize(picker);
  }

  function renderLast(last) {
    const box = $('#last-result');
    box.hidden = !last;
    if (!last) {
      box.replaceChildren();
      return;
    }

    const { char } = TYPES[last.type];
    box.innerHTML = `
      <div class="last">
        ${badge(char)}
        <div class="grow">
          <div class="eyebrow">Your last result</div>
          <div>${typeChip(last.type, true)} · <span class="char-name">${CHARS[char].name}</span></div>
        </div>
        ${savedResultActions(last.id)}
      </div>
    `;
    localize(box);
  }

  function preferencePercent(counts, pole, opposite) {
    return Math.round(counts[pole] / (counts[pole] + counts[opposite]) * 100);
  }

  function answerCount(counts) {
    return AXES.reduce((total, [left, right]) => total + counts[left] + counts[right], 0);
  }

  function compareResults(current, previous) {
    const beforeChar = TYPES[previous.type].char;
    const afterChar = TYPES[current.type].char;
    const shares = current.counts && previous.counts ? AXES.map(([pole, opposite]) => {
      const before = preferencePercent(previous.counts, pole, opposite);
      const after = preferencePercent(current.counts, pole, opposite);
      return `<li>
        <span>${POLE_NAME[pole]}</span>
        <b>${before === after ? `${after}%` : `${before}% → ${after}%`}</b>
      </li>`;
    }).join('') : '';

    return `<div class="sect history-comparison">
      <h3>Since the previous test</h3>
      ${current.type === previous.type
        ? '<p class="note">Same MBTI type</p>'
        : `<p><span>MBTI type</span> <b class="mono">${previous.type} → ${current.type}</b></p>`}
      ${beforeChar !== afterChar ? `<p><span>Character match</span> <b><span>${CHARS[beforeChar].name}</span> → <span>${CHARS[afterChar].name}</span></b></p>` : ''}
      ${shares ? `<ul class="history-shares">${shares}</ul>` : '<p class="note">Answer breakdowns are needed to compare preferences.</p>'}
    </div>`;
  }

  function renderHistory(results) {
    const list = $('#result-history');
    list.innerHTML = results.length ? results.map((entry, index) => {
      const { id, type, counts, completedAt } = entry;
      const { char } = TYPES[type];
      const date = completedAt === null ? '' : `<time datetime="${new Date(completedAt).toISOString()}"></time>`;
      const previous = results[index + 1];
      return `<article class="card stack">
        <div class="history-entry row">
          ${badge(char)}
          <div class="sect history-match">
            <h2 class="row">${typeChip(type, true)} <span class="char-name">${CHARS[char].name}</span></h2>
            ${date || `<p class="note">${legacyNote}</p>`}
            ${counts ? `<p class="note">${answerCount(counts)} questions</p>` : ''}
          </div>
          ${savedResultActions(id)}
        </div>
        ${previous ? compareResults(entry, previous) : ''}
      </article>`;
    }).join('') : '<p class="card">Complete a test to start tracking your results.</p>';
    localize(list);
  }

  function axisRows(counts) {
    return AXES.map(([left, right]) => {
      const leftPercent = preferencePercent(counts, left, right);
      const rightPercent = 100 - leftPercent;
      const leftWins = counts[left] >= counts[right];

      return `
        <div class="axis">
          <div class="axis-head">
            <span class="${leftWins ? 'win' : ''}">${POLE_NAME[left]} ${leftPercent}%</span>
            <span class="${leftWins ? '' : 'win'}">${rightPercent}% ${POLE_NAME[right]}</span>
          </div>
          <div class="axis-bar" role="img" aria-label="${POLE_NAME[left]} ${leftPercent} percent, ${POLE_NAME[right]} ${rightPercent} percent">
            <i class="l${leftWins ? ' w' : ''}" style="width:${leftPercent}%"></i>
            <i class="r${leftWins ? '' : ' w'}"></i>
          </div>
        </div>
      `;
    }).join('');
  }

  const typesBack = `<button class="linkbtn" id="types-back" type="button"><span aria-hidden="true">←</span> Back</button>`;

  function characterChip(type) {
    const { char } = TYPES[type];
    return `<a class="chip char" href="#types?match=${type}">
      ${badge(char, 'sm')}<span class="char-name">${CHARS[char].name}</span><span class="mono">${type}</span>
    </a>`;
  }

  function alternativeChips(alt) {
    return alt.map(key => characterChip(primaryTypeForChar(key))).join('');
  }

  function renderProfile(type) {
    const view = $('#view-types');
    view.innerHTML = typesBack + profileMarkup(type, i18n.getLanguage() === 'ja' ? 1 : 0);
    localize(view);
  }

  function profileMarkup(type, language) {
    const { nick, char, group, alt } = TYPES[type];
    const character = CHARS[char];
    const profile = compatibilityData.profiles[type];
    return `
      <article class="card res rise">
        <header class="res-hero b-${char}">
          <div class="res-id">
            ${badge(char, 'lg')}
            <div class="res-type-box" data-mbti-group="${group}">
              <h1 class="res-type" tabindex="-1">${type}</h1>
              <div class="res-nick">${nick}</div>
              ${groupLabel(group)}
            </div>
          </div>
          <p class="res-blurb">${profile.overview[language]}</p>
        </header>
        <div class="res-body">
          <div class="compat-insights">
            <section class="compat-person sect" data-mbti-group="${group}">
              <h3>Strengths</h3>
              <p>${profile.strength[language]}</p>
            </section>
            <section class="compat-person sect" data-mbti-group="${group}">
              <h3>Possible weaknesses</h3>
              <p>${profile.weakness[language]}</p>
            </section>
          </div>
          <section class="sect">
            <h2>Relationships and friendships</h2>
            <dl class="compat-needs">
              <dt>How you might communicate</dt>
              <dd>${profile.voice[language]}</dd>
              <dt>What might help you feel cared for</dt>
              <dd>${profile.need[language]}</dd>
            </dl>
          </section>
          <section class="sect">
            <h2>Why ${character.name} matches ${type}</h2>
            <p>${HARD[type] || profile.match[language]}</p>
            <div class="chips">${characterChip(type)}</div>
          </section>
          <section class="sect">
            <h3>Other possible matches</h3>
            <div class="chips">${alternativeChips(alt)}</div>
          </section>
          <div class="row">
            <a class="btn" href="#types">See all 16 types</a>
            <a class="btn ghost" href="${compatibility.href({ you: type })}">♡ Check compatibility</a>
          </div>
        </div>
      </article>
    `;
  }

  function certificate(type, completedAt) {
    const { char, nick } = TYPES[type];
    const date = completedAt ? new Date(completedAt) : null;
    const issued = date ? [date.getFullYear(), date.getMonth() + 1, date.getDate()]
      .map(value => String(value).padStart(2, '0')).join('.') : '';
    return `
      <div class="cert-stage">
        <div class="certificate">
          <div class="cert-paper">
            <span class="cert-weed" aria-hidden="true"></span>
            <div class="cert-title">
              <strong lang="ja">草むしり検定証</strong>
              <span>Weeding certificate</span>
            </div>
            <div class="cert-grade">
              <strong>${type}</strong>
              <span>${nick}</span>
            </div>
            <div class="cert-person">
              ${badge(char)}
              <h1 class="res-name" tabindex="-1">${CHARS[char].name}</h1>
            </div>
            <div class="cert-footer">
              <span>Chii × MBTI</span>
              ${issued ? `<span>${issued}</span>` : ''}
            </div>
            <span class="cert-stamp" lang="ja" aria-hidden="true">合格</span>
          </div>
        </div>
      </div>
      <p class="cert-hint">Move your pointer or drag across the card to tilt it.</p>`;
  }

  function enableTilt(stage) {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const card = stage.querySelector('.certificate');
    function reset() {
      card.removeAttribute('style');
    }
    function tilt(event) {
      if (motion.matches || !event.isPrimary) return reset();
      const bounds = stage.getBoundingClientRect();
      const normalize = value => Math.max(-1, Math.min(1, value * 2 - 1));
      const x = normalize((event.clientX - bounds.left) / bounds.width);
      const y = normalize((event.clientY - bounds.top) / bounds.height);
      card.style.setProperty('--pitch', `${-y * 6}deg`);
      card.style.setProperty('--yaw', `${x * 8}deg`);
      card.style.setProperty('--shine', `${50 + x * 44}%`);
    }
    stage.addEventListener('pointermove', tilt);
    stage.addEventListener('pointerdown', tilt);
    for (const event of ['pointerleave', 'pointercancel', 'pointerup']) {
      stage.addEventListener(event, reset);
    }
  }

  function renderResult({ type, counts, id, completedAt }) {
    const { char, alt, group, conf } = TYPES[type];
    const character = CHARS[char];
    const matchingTypes = typesForChar(char).map(match => typeChip(match, match === type)).join('');
    const breakdown = counts
      ? `<h3>How your answers split</h3><p class="note">${answerCount(counts)} questions</p>${axisRows(counts)}`
      : `<p class="note">${legacyNote}</p>`;

    const result = $(id ? '#screen-result' : '#view-types');
    result.innerHTML = `
      ${id ? '' : typesBack}
      <article class="card res rise">
        <div class="res-hero cert-hero b-${char}">
          <div class="eyebrow">${id ? 'Your Chiikawa match' : 'Character match'}</div>
          ${certificate(type, completedAt)}
          <div class="row"><span class="res-jp">${character.jp}</span> ${groupLabel(group)}</div>
          <p class="res-blurb">${character.blurb}</p>
          ${id ? '' : `<a class="wiki-link" href="${wikiUrl(char)}" target="_blank" rel="noopener noreferrer">View character on Fandom</a>`}
        </div>
        <div class="res-body">
          <div class="sect">
            <div class="conf">${meter(conf)}<span>Mapping confidence: ${CONF_LABEL[conf]}</span></div>
            <p class="note">Confidence reflects how closely the character and fan readings fit this type. It is not a statistical probability.</p>
            ${HARD[type] ? `<p class="warn"><b>One of the hardest types to map.</b> ${HARD[type]}</p>` : ''}
          </div>
          ${id ? `<div class="sect">${breakdown}</div>` : ''}
          <div class="compat-invite">
            <div class="sect">
              <h3>How would you get along?</h3>
              <p class="note">Pair this type with someone else’s for a Chiikawa romance or friendship reading.</p>
            </div>
            <a class="btn ghost" href="${compatibility.href({ you: type })}">♡ Check compatibility</a>
          </div>
          <div class="sect">
            <h3>Also close to</h3>
            <div class="chips">${alternativeChips(alt)}</div>
          </div>
          <div class="sect">
            <h3>Explore ${character.name}’s personality types</h3>
            <div class="chips">${matchingTypes}</div>
          </div>
          ${id ? `
            <div class="sect">
              <div class="row">
                <button class="btn" type="button" id="btn-retake">Retake the test</button>
                <button class="btn ghost" type="button" id="btn-copy">Copy my result</button>
                <a class="btn ghost" href="#types">See all 16 types</a>
                <a class="btn ghost" href="#results">View result history</a>
                ${removeResultButton(id)}
              </div>
              <div class="status" id="copy-status" aria-live="polite"></div>
            </div>
          ` : ''}
        </div>
      </article>
    `;
    if (id) {
      result.dataset.type = type;
      result.dataset.resultId = id;
    }
    localize(result);
    enableTilt(result.querySelector('.cert-stage'));
  }

  function copyResult() {
    const { type } = $('#screen-result').dataset;
    const { nick, char } = TYPES[type];
    const text = formatResult(type, nick, CHARS[char]);
    return copyText(text, $('#copy-status'), 'Result text to copy');
  }

  async function copyText(text, status, fallbackLabel) {
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = 'Copied to clipboard.';
      localize(status);
    } catch {
      const input = document.createElement('input');
      input.className = 'copybox';
      input.readOnly = true;
      input.value = text;
      input.setAttribute('aria-label', fallbackLabel);
      status.replaceChildren(input);
      localize(status);
      input.focus();
      input.select();
    }
  }

  function renderTypes(lastType) {
    const characters = Object.entries(CHARS).map(([key, character]) => `
      <a class="ccard" href="characters/${key}/" data-preview="#types?match=${primaryTypeForChar(key)}">
        ${badge(key)}
        <span class="char-name">${character.name}</span>
        <span class="mono">${typesForChar(key).join(' · ')}</span>
      </a>
    `).join('');

    const groups = GROUPS.map((group, index) => {
      const cards = Object.entries(TYPES)
        .filter(([, type]) => type.group === index)
        .map(([key, { nick, char, alt, conf }]) => `
          <a href="types/${key.toLowerCase()}/" data-preview="#types?type=${key}" class="tcard${key === lastType ? ' me' : ''}" data-mbti-group="${index}">
            <div class="hd"><span class="ty">${key}</span><span class="nk">${nick}</span></div>
            <div class="who">${badge(char)}<span>${CHARS[char].name}</span></div>
            <div class="alt">Alternative: ${alt.map(alternative => CHARS[alternative].name).join(', ')}</div>
            <div class="conf">${meter(conf)}<span>${CONF_LABEL[conf]}</span>${key === lastType ? '<span class="you">Your result</span>' : ''}</div>
          </a>
        `).join('');
      return `
        <div class="group" data-mbti-group="${index}">
          <h3 class="eyebrow group-heading">${group}</h3>
          <div class="grid">${cards}</div>
        </div>
      `;
    }).join('');
    const hardMatches = Object.entries(HARD).map(([type, reason]) =>
      `<li><b class="mono">${type} → ${CHARS[TYPES[type].char].name}.</b> ${reason}</li>`
    ).join('');

    const view = $('#view-types');
    view.innerHTML = `
      <div class="stack-lg">
        <div class="stack">
          <h2>Characters</h2>
          <div class="character-grid">${characters}</div>
        </div>
        <div class="stack">
          <h2>All 16 types</h2>
          <p class="note">Select a type to read its profile. The meter shows how closely the character matches that type.</p>
        </div>
        ${groups}
        <div class="card stack hard">
          <h3>The three hardest types to map</h3>
          <ul>${hardMatches}</ul>
          <p class="note">These are the most speculative assignments, compared with broader Chiikawa fan analyses.</p>
        </div>
      </div>
    `;
    localize(view);
  }

  return { renderPicker, renderLast, renderHistory, renderTypes, renderProfile, profileMarkup, renderResult, copyResult, copyText, typeChip };
})();
