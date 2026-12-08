const portraits = (() => {
  const { CHARS } = characterData;

  /* Fandom page titles and verified official image URLs for fallback.
     Fandom's pageimages API supplies the actual CDN URL at runtime. */
  const PORTRAITS = {
    chiikawa:{wiki:'Chiikawa',fallback:'https://www.anime-chiikawa.jp/images/characters/bt_chara_01.png'},
    hachiware:{wiki:'Hachiware',fallback:'https://www.anime-chiikawa.jp/images/characters/bt_chara_02.png'},
    usagi:{wiki:'Usagi',fallback:'https://www.anime-chiikawa.jp/images/characters/bt_chara_03.png'},
    rakko:{wiki:'Rakko',fallback:'https://www.anime-chiikawa.jp/images/characters/bt_chara_09.png'},
    furuhonya:{wiki:'Furuhonya',fallback:'https://www.anime-chiikawa.jp/images/characters/bt_chara_12.png'},
    shisa:{wiki:'Shisa',fallback:'https://www.anime-chiikawa.jp/images/characters/bt_chara_10.png'},
    momonga:{wiki:'Momonga',fallback:'https://www.anime-chiikawa.jp/images/characters/bt_chara_04.png'},
    kurimanju:{wiki:'Kuri-Manjū',fallback:'https://www.anime-chiikawa.jp/images/characters/bt_chara_05.png'}
  };

  const fandomImages = Object.create(null);
  function escapeAttr(value){return String(value).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function wikiUrl(key){return 'https://chiikawa.fandom.com/wiki/'+encodeURIComponent(PORTRAITS[key].wiki);}
  function badge(key, size){
    const src = fandomImages[key] || PORTRAITS[key].fallback;
    return '<span class="badge b-'+key+(size?' '+size:'')+'" aria-hidden="true"><span class="kana">'+CHARS[key].kana+'</span><img class="portrait" data-character="'+key+'" src="'+escapeAttr(src)+'" alt="" decoding="async" referrerpolicy="no-referrer"></span>';
  }
  // Capture image events, including dynamically rendered result and character cards.
  document.addEventListener('load', e => {
    if(e.target.matches && e.target.matches('img.portrait')) e.target.parentElement.classList.add('has-portrait');
  }, true);
  document.addEventListener('error', e => {
    const img = e.target;
    if(!img.matches || !img.matches('img.portrait')) return;
    img.parentElement.classList.remove('has-portrait');
    const key = img.dataset.character, fallback = PORTRAITS[key].fallback;
    if(img.getAttribute('src') !== fallback){delete fandomImages[key]; img.src = fallback;}
  }, true);
  async function loadFandomPortraits(){
    const params = new URLSearchParams({action:'query',prop:'pageimages',piprop:'thumbnail|original',pithumbsize:'320',pilimit:'50',redirects:'1',format:'json',formatversion:'2',origin:'*',titles:Object.values(PORTRAITS).map(p=>p.wiki).join('|')});
    const controller = new AbortController();
    const timeout = setTimeout(()=>controller.abort(),8000);
    try{
      const response = await fetch('https://chiikawa.fandom.com/api.php?'+params,{signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'});
      if(!response.ok) return;
      const data = await response.json();
      const pages = data.query?.pages || [];
      for(const [key,p] of Object.entries(PORTRAITS)){
        const title = data.query?.redirects?.find(r=>r.from===p.wiki)?.to || p.wiki;
        const page = pages.find(x=>x.title===title);
        const url = page?.thumbnail?.source || page?.original?.source;
        if(!url) continue;
        const parsed = new URL(url);
        if(parsed.protocol!=='https:' || !['static.wikia.nocookie.net','images.wikia.com','static.fandom.com'].includes(parsed.hostname)) continue;
        const probe = new Image();
        probe.referrerPolicy = 'no-referrer';
        probe.onload = () => {
          fandomImages[key] = url;
          document.querySelectorAll('img.portrait[data-character="'+key+'"]').forEach(img=>{img.src=url;});
        };
        probe.src = url;
      }
    }catch(e){ /* Keep official images or kana when the Wiki is unavailable. */ }
    finally{clearTimeout(timeout);}
  }

  return { badge, wikiUrl, loadFandomPortraits };
})();
