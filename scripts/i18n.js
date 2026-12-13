const i18n = (() => {
  const { CHARS } = characterData;
  const JA = japaneseTranslations;

  const LANG_KEY = 'chiikawa-mbti-lang';
  let lang = 'en';
  try { const saved = localStorage.getItem(LANG_KEY); lang = ['en','ja'].includes(saved) ? saved : (navigator.language.toLowerCase().startsWith('ja') ? 'ja' : 'en'); }
  catch(e) { lang = navigator.language.toLowerCase().startsWith('ja') ? 'ja' : 'en'; }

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
    if((m = s.match(/^You are viewing the mapping for (\w+) without taking the test\.$/))) return `診断を受けずに${m[1]}の対応結果を表示しています。`;
    if((m = s.match(/^Types (.+) covers in this mapping$/))) return `この診断で${jaName(m[1])}に対応するタイプ`;
    if((m = s.match(/^How fans read (.+)$/))) return `ファンが考察する${jaName(m[1])}のタイプ`;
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
      if(!originalText.has(node)) originalText.set(node, node.nodeValue);
      const original = originalText.get(node);
      const trimmed = original.trim();
      if(trimmed){
        let translated = localString(trimmed);
        // The small secondary label shows the other language, not a duplicate name.
        if(node.parentElement.matches('.res-jp,.chead .jp') && lang === 'ja'){
          const c = Object.values(CHARS).find(x => x.jp === trimmed);
          if(c) translated = c.name;
        }
        node.nodeValue = original.replace(trimmed,translated);
      }
    }
    const elements = [...root.querySelectorAll('[aria-label]')];
    if(root.hasAttribute('aria-label')) elements.push(root);
    elements.forEach(el => {
      if(!originalAttrs.has(el)) originalAttrs.set(el,el.getAttribute('aria-label'));
      el.setAttribute('aria-label',localString(originalAttrs.get(el)));
    });
    const times = root.querySelectorAll('time[datetime]');
    if(times.length){
      const formatter = new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeStyle: 'short' });
      times.forEach(time => time.textContent = formatter.format(new Date(time.dateTime)));
    }
  }
  const metaOriginal = [...document.querySelectorAll('meta[name="description"],meta[property="og:title"],meta[property="og:description"]')].map(el=>[el,el.content]);
  const titleOriginal = document.title;
  function applyLanguage(){
    document.documentElement.lang = lang;
    document.title = localString(titleOriginal);
    metaOriginal.forEach(([el,s])=>el.content=localString(s));
    document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
    localize(document.querySelector('.shell'));
  }
  function setLanguage(next){
    if(!['en','ja'].includes(next)) return;
    lang = next;
    try{localStorage.setItem(LANG_KEY,lang);}catch(e){}
    applyLanguage();
  }

  function formatResult(type, nickname, character, isPersonal) {
    if (!isPersonal) {
      return lang === 'ja'
        ? `${type}（${JA[nickname]}）にぴったりのちいかわキャラクターは${jaName(character.name)}です。`
        : `${type} (${nickname}) matches ${character.name} (${character.jp}).`;
    }
    return lang === 'ja'
      ? `私の診断結果は${type}（${JA[nickname]}）！ ぴったりのちいかわキャラクターは${jaName(character.name)}です。`
      : `I got ${type} (${nickname}). My Chiikawa match: ${character.name} (${character.jp}).`;
  }

  return { applyLanguage, setLanguage, localize, formatResult, translate: localString, getLanguage: () => lang };
})();
