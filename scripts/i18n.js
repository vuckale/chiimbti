const i18n = (() => {
  const { CHARS } = characterData;
  const JA = japaneseTranslations;

  let lang = document.documentElement.lang;
  // Seed the original English text for the pretranslated Japanese homepage.
  const english = new Map(lang === 'ja' ? Object.entries(JA).map(([en, ja]) => [ja, en]) : []);
  const source = value => english.get(value) ?? value;

  const originalText = new WeakMap(), originalAttrs = new WeakMap();
  function jaName(name){ return JA[name] || name; }
  function localString(s){
    if(lang !== 'ja') return s;
    if(Object.hasOwn(JA,s)) return JA[s];
    let m;
    if((m = s.match(/^Question (\d+) of (\d+)$/))) return `全${m[2]}問中 ${m[1]}問目`;
    if((m = s.match(/^(\d+) questions$/))) return `全${m[1]}問`;
    if((m = s.match(/^(\d+) questions · about (\d+) minutes$/))) return `全${m[1]}問 · 約${m[2]}分`;
    if((m = s.match(/^Resume the test \((\d+) questions\)$/))) return `診断を再開（全${m[1]}問）`;
    if((m = s.match(/^Show result for (\w+)$/))) return `${m[1]}の結果を見る`;
    if((m = s.match(/^Mapping confidence: (.+)$/))) return `マッチングの確からしさ：${JA[m[1]] || m[1]}`;
    if((m = s.match(/^Explore (.+)’s personality types$/))) return `${jaName(m[1])}の性格タイプを見る`;
    if((m = s.match(/^Why (.+) matches ([A-Z]{4})$/))) return `${jaName(m[1])}が${m[2]}に合う理由`;
    if((m = s.match(/^Alternative: (.+)$/))) return `別の候補：${m[1].split(', ').map(jaName).join('、')}`;
    if((m = s.match(/^([A-Z]{4}) → (.+)\.$/))) return `${m[1]} → ${jaName(m[2])}。`;
    if((m = s.match(/^· (.+)$/))) return `· ${jaName(m[1])}`;
    if((m = s.match(/^(.+) (\d+)%$/))) return `${JA[m[1]] || m[1]} ${m[2]}%`;
    if((m = s.match(/^(\d+)% (.+)$/))) return `${m[1]}% ${JA[m[2]] || m[2]}`;
    if((m = s.match(/^(.+) (\d+) percent, (.+) (\d+) percent$/))) return `${JA[m[1]] || m[1]} ${m[2]}%、${JA[m[3]] || m[3]} ${m[4]}%`;
    return s;
  }
  function localize(root){
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while((node = walker.nextNode())){
      if(!originalText.has(node)) {
        const key = node.nodeValue.trim();
        originalText.set(node, node.nodeValue.replace(key, source(key)));
      }
      const original = originalText.get(node);
      const trimmed = original.trim();
      if(trimmed){
        let translated = localString(trimmed);
        // The small secondary label shows the other language, not a duplicate name.
        if(node.parentElement.matches('.res-jp') && lang === 'ja'){
          const c = Object.values(CHARS).find(x => x.jp === trimmed);
          if(c) translated = c.name;
        }
        node.nodeValue = original.replace(trimmed,translated);
      }
    }
    const elements = [...root.querySelectorAll('[aria-label]')];
    if(root.hasAttribute('aria-label')) elements.push(root);
    elements.forEach(el => {
      if(!originalAttrs.has(el)) originalAttrs.set(el,source(el.getAttribute('aria-label')));
      el.setAttribute('aria-label',localString(originalAttrs.get(el)));
    });
    const times = root.querySelectorAll('time[datetime]');
    if(times.length){
      const formatter = new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeStyle: 'short' });
      times.forEach(time => time.textContent = formatter.format(new Date(time.dateTime)));
    }
  }
  const metaOriginal = [...document.querySelectorAll('meta[name="description"],meta[property="og:title"],meta[property="og:description"]')].map(el=>[el,source(el.content)]);
  const titleOriginal = source(document.title);
  function applyLanguage(){
    document.documentElement.lang = lang;
    document.title = localString(titleOriginal);
    metaOriginal.forEach(([el,s])=>el.content=localString(s));
    document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-current', b.dataset.lang === lang ? 'page' : 'false'));
    localize(document.querySelector('.shell'));
    english.clear();
  }
  function setLanguage(next){
    if(!['en','ja'].includes(next)) return;
    lang = next;
    applyLanguage();
  }

  function formatResult(type, nickname, character) {
    return lang === 'ja'
      ? `私の診断結果は${type}（${JA[nickname]}）！ ぴったりのちいかわキャラクターは${jaName(character.name)}です。`
      : `I got ${type} (${nickname}). My Chiikawa match: ${character.name} (${character.jp}).`;
  }

  return { applyLanguage, setLanguage, localize, formatResult, translate: localString, getLanguage: () => lang };
})();
