const compatibilityView = (() => {
  const { CHARS, TYPES, GROUPS } = characterData;
  const { localize, translate, getLanguage } = i18n;
  const { badge } = portraits;
  const { typeChip, copyText } = views;
  const view = document.querySelector('#view-compatibility');
  const form = view.querySelector('form');
  const result = view.querySelector('.compat-result');
  const selects = [...form.querySelectorAll('select')];
  let routeHash;
  let ownTypeEdited = false;
  let pendingFocus = false;

  const typeGroups = GROUPS.map((_, group) => {
    const types = Object.keys(TYPES).filter(type => TYPES[type].group === group);
    return `<optgroup>${types.map(type => `<option value="${type}">${type}</option>`).join('')}</optgroup>`;
  }).join('');
  for (const select of selects) select.insertAdjacentHTML('beforeend', typeGroups);

  function selection() {
    return {
      you: form.elements.you.value,
      other: form.elements.other.value,
      mode: form.elements.mode.value,
    };
  }

  function renderPreviews() {
    for (const select of selects) {
      const preview = select.parentElement.querySelector('.compat-preview');
      const type = select.value;
      if (preview.dataset.type === type) continue;
      preview.dataset.type = type;
      if (type) {
        const { char, group, nick } = TYPES[type];
        select.setAttribute('data-mbti-group', group);
        preview.innerHTML = `${badge(char, 'lg')}
          <span class="char-name">${CHARS[char].name}</span>
          <span class="note">${nick}</span>`;
      } else {
        select.removeAttribute('data-mbti-group');
        preview.innerHTML = '<span class="compat-placeholder" aria-hidden="true">?</span>';
      }
      localize(preview);
    }
  }

  function resultPortrait(type) {
    const { char } = TYPES[type];
    return `<div class="compat-match">
      ${badge(char, 'lg')}
      <span class="char-name">${CHARS[char].name}</span>
      ${typeChip(type, true)}
    </div>`;
  }

  function focusResult() {
    result.querySelector('h2').focus({ preventScroll: true });
    result.scrollIntoView({ block: 'start' });
  }

  function renderResult(pair, animate = true) {
    const { you, other, mode } = pair;
    const { title, dynamic, strength, challenges, advice, activity, people } = compatibility.describe(pair, getLanguage());
    const romance = mode === 'romance';
    result.dataset.mode = mode;
    result.innerHTML = `
      <div class="compat-scene card${animate ? ' rise' : ''}">
        <div class="compat-portrait-pair">
          ${resultPortrait(you)}
          <span class="compat-spark" aria-hidden="true">${romance ? '♥' : '✦'}</span>
          ${resultPortrait(other)}
        </div>
        <div class="sect">
          <p class="eyebrow">${romance ? 'Romance' : 'Friendship'}</p>
          <h2 id="compat-result-title" tabindex="-1">${title}</h2>
          <p class="compat-dynamic">${dynamic}</p>
        </div>
        <div class="compat-share">
          <button type="button" class="btn ghost" id="compat-share">Copy share link</button>
          <div class="status" id="compat-share-status" aria-live="polite"></div>
        </div>
      </div>
      <div class="compat-insights">
        <section class="card sect">
          <h3>What brings you together</h3>
          <p>${strength}</p>
          ${people.map(person => `<div class="compat-trait">${typeChip(person.type, false)} <p>${person.strength}</p></div>`).join('')}
        </section>
        <section class="card sect">
          <h3>Where you might get stuck</h3>
          <ul class="compat-challenges">${challenges.map(challenge => `<li>${challenge}</li>`).join('')}</ul>
        </section>
      </div>
      <section class="card stack">
        <h3>Communication and emotional needs</h3>
        ${people.length === 1 ? '<p class="note">You share a type. Ask which of these feels true for each of you.</p>' : ''}
        <div class="compat-insights">
          ${people.map(({ type, voice, need }) => `
            <div class="compat-person sect" data-mbti-group="${TYPES[type].group}">
              ${typeChip(type, true)}
              <dl class="compat-needs">
                <dt>How you might communicate</dt>
                <dd>${voice}</dd>
                <dt>What might help you feel cared for</dt>
                <dd>${need}</dd>
              </dl>
            </div>`).join('')}
        </div>
      </section>
      <div class="compat-insights">
        <section class="card sect">
          <h3>Something to try together</h3>
          ${advice.map(tip => `<p>${tip}</p>`).join('')}
        </section>
        <section class="card sect compat-outing">
          <h3>${romance ? 'A date idea for two' : 'An idea for your next hangout'}</h3>
          ${activity.map(idea => `<p>${idea}</p>`).join('')}
        </section>
      </div>
      <p class="note">Use this reading as a conversation starter and see which parts feel true for you.</p>`;
    result.hidden = false;
    localize(result);
  }

  function open(hash, latestType) {
    if (hash === routeHash) {
      if (!ownTypeEdited && result.hidden && !compatibility.readHash(hash).you) {
        form.elements.you.value = latestType ?? '';
        renderPreviews();
      }
      return;
    }

    routeHash = hash;
    ownTypeEdited = false;
    const pair = compatibility.readHash(hash);
    form.elements.you.value = pair.you || latestType || '';
    form.elements.other.value = pair.other;
    form.elements.mode.value = pair.mode;
    renderPreviews();
    if (pair.you && pair.other) {
      renderResult(pair);
      if (pendingFocus) focusResult();
    } else {
      result.hidden = true;
      result.replaceChildren();
    }
    pendingFocus = false;
  }

  function refreshLanguage() {
    selects.forEach(select => {
      [...select.querySelectorAll('optgroup')].forEach((group, index) => {
        group.label = translate(GROUPS[index]);
      });
    });
    if (!result.hidden) renderResult(selection(), false);
  }

  form.addEventListener('change', event => {
    if (event.target.name === 'you') ownTypeEdited = true;
    renderPreviews();
    if (result.hidden) return;
    const pair = selection();
    routeHash = compatibility.href(pair);
    history.replaceState(history.state, '', routeHash);
    renderResult(pair);
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const hash = compatibility.href(selection());
    if (location.hash === hash) {
      focusResult();
      return;
    }
    pendingFocus = true;
    location.hash = hash;
  });

  result.addEventListener('click', event => {
    if (!event.target.closest('#compat-share')) return;
    const link = new URL(location.href);
    link.search = '';
    link.hash = compatibility.href(selection());
    copyText(link.href, result.querySelector('#compat-share-status'), 'Compatibility link to copy');
  });

  refreshLanguage();
  return { open, refreshLanguage };
})();
