import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { runInNewContext } from 'node:vm';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const read = path => readFileSync(path, 'utf8');
// Load the site's classic scripts together. Only the markup helpers run at build time.
const sources = ['seo', 'character-data', 'locales/ja', 'i18n', 'compatibility-data', 'compatibility', 'portraits', 'views'];
const { characterData, compatibilityData, portraits, views, socialMetadata, quizSchema, ja, translate } = runInNewContext(
  sources.map(name => read(`scripts/${name}.js`)).join('\n') +
  '\n({ characterData, compatibilityData, portraits, views, socialMetadata, quizSchema, ja: japaneseTranslations, translate: i18n.translate })',
  { document: { addEventListener() {}, documentElement: { lang: 'ja' }, querySelectorAll: () => [] }, quizData: {}, URL, URLSearchParams }
);
const { CHARS, TYPES, HARD, CONF_LABEL, typesForChar, primaryTypeForChar } = characterData;
const attr = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
const typeLink = (type, preview = false) => `<a${preview ? ` data-preview="#types?type=${type}"` : ''} class="chip mono mbti-type" data-mbti-group="${TYPES[type].group}" href="types/${type.toLowerCase()}/">${type}</a>`;
const directory = `<!-- profiles:start -->
            <details class="profile-links">
              <summary>Character and type profiles</summary>
              <div class="chips">
                ${Object.entries(CHARS).map(([key, c]) => `<a class="chip char-name" href="characters/${key}/" data-preview="#types?match=${primaryTypeForChar(key)}">${c.name}</a>`).join('\n                ')}
              </div>
              <div class="chips">
                ${Object.keys(TYPES).map(type => typeLink(type, true)).join('\n                ')}
              </div>
            </details>
            <!-- profiles:end -->`;

function output(path, html) {
  if (process.argv.includes('--check')) {
    if (read(path) !== html) throw new Error(`Regenerate ${path} with node scripts/build-profiles.mjs`);
  } else {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, html);
  }
}

for (const profile of Object.values(compatibilityData.profiles)) {
  for (const [en, jp] of Object.values(profile)) ja[en] = jp;
}

const home = read('index.html');
const directoryPattern = /<!-- profiles:start -->[\s\S]*?<!-- profiles:end -->/;
const localePattern = /<!-- locales:start -->[\s\S]*?<!-- locales:end -->/;
if (!directoryPattern.test(home) || !localePattern.test(home)) throw new Error('Missing homepage markers');

// Keep the trailing slash so links resolve under the GitHub Pages project path.
const siteRoot = 'https://vuckale.github.io/chiimbti/';
function localized(html, path, lang) {
  const root = '../'.repeat((path ? 2 : 0) + (lang === 'ja' ? 1 : 0));
  const links = { en: path, ja: 'ja/' + path };
  const relative = code => root + links[code] || './';
  const url = code => new URL(links[code], siteRoot).href;
  const metadata = `<!-- locales:start -->
  <link rel="canonical" href="${url(lang)}">
  <link rel="alternate" hreflang="en" href="${url('en')}">
  <link rel="alternate" hreflang="ja" href="${url('ja')}">
  <link rel="alternate" hreflang="x-default" href="${url('en')}">
  <!-- locales:end -->`;
  html = html.replace(localePattern, metadata)
    .replace(/<a data-lang="(en|ja)" [^>]+>/g, (_, code) =>
      `<a data-lang="${code}" lang="${code}" aria-current="${lang === code ? 'page' : 'false'}" href="${relative(code)}">`)
    .replace(/(src|href|data-dark)="(scripts|styles|assets|manga-locked)\//g, `$1="${root}$2/`);
  if (lang === 'en') return html;
  return html.replace('<html lang="en">', '<html lang="ja">')
    .replace(/>([^<>]+)</g, (_, text) => {
      const key = text.trim();
      return '>' + text.replace(key, translate(key)) + '<';
    })
    .replace(/(<div class="res-jp">)([^<]+)/g, (_, tag, jp) =>
      tag + Object.values(CHARS).find(c => c.jp === jp).name)
    .replace(/(aria-label|content)="([^"]*)"/g, (_, name, value) =>
      `${name}="${attr(translate(value))}"`);
}

const urls = new Set();
function publish(file, html) {
  const url = new URL(file.replace(/index\.html$/, ''), siteRoot).href;
  if (urls.has(url) || !html.includes(`<link rel="canonical" href="${url}">`)) {
    throw new Error(`Duplicate page or incorrect canonical for ${file}`);
  }
  urls.add(url);
  const lang = file.startsWith('ja/') ? 'ja' : 'en';
  const root = new URL(lang === 'ja' ? 'ja/' : '', siteRoot).href;
  const name = html.match(/<title>([^<]+)<\/title>/)[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)[1]
    .replaceAll('&quot;', '"').replaceAll('&amp;', '&');
  let schema;
  if (url === root) {
    const faq = html.match(/<section class="card stack quiz-faq"[^>]*>([\s\S]*?)<\/section>/)[1];
    const questions = [...faq.matchAll(/<summary>([^<]+)<\/summary>\s*<p>([^<]+)<\/p>/g)]
      .map(([, question, answer]) => [question, answer]);
    if (!questions.length || questions.length !== faq.split('<details>').length - 1) {
      throw new Error(`Cannot extract FAQ from ${file}`);
    }
    schema = quizSchema(url, lang, name, description, questions);
  } else {
    const subject = html.match(/<h1[^>]*>([^<]+)<\/h1>/)[1];
    schema = {
      '@context': 'https://schema.org', '@type': 'WebPage',
      url, name, description, inLanguage: lang,
      isPartOf: { '@type': 'WebSite', '@id': root + '#website', url: root },
      about: { '@type': file.includes('types/') ? 'DefinedTerm' : 'Thing', name: subject },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Chii × MBTI', item: root },
          { '@type': 'ListItem', position: 2, name: subject, item: url }
        ]
      }
    };
  }
  const social = Object.entries(socialMetadata(siteRoot, url, lang, name, description))
    .map(([key, value]) => `  <meta ${key.startsWith('og:') ? 'property' : 'name'}="${key}" content="${attr(value)}">`)
    .join('\n');
  const json = JSON.stringify(schema, null, 2).replaceAll('<', '\\u003c');
  output(file, html.replace('  <!-- locales:end -->', () =>
    `${social}\n  <script type="application/ld+json">\n${json}\n  </script>\n  <!-- locales:end -->`));
}

const homepage = home.replace(directoryPattern, directory);
publish('index.html', localized(homepage, '', 'en'));
publish('ja/index.html', localized(homepage, '', 'ja'));

// Share the header, navigation, theme and footer, excluding the quiz and personal history.
const shell = home.slice(0, home.indexOf('<main>')) + '<main>PROFILE</main>\n\n    ' +
  home.slice(home.indexOf('<footer'));
function page(path, title, description, titleJa, descriptionJa, article) {
  const html = shell
    .replace('<html lang="en">', '<html lang="en">\n<!-- Generated by scripts/build-profiles.mjs -->')
    .replace(/^  <script src="scripts\/(seo|quiz-data|result-history|result-card|locales\/ja|i18n|compatibility-data|compatibility|views|compatibility-view)\.js" defer><\/script>\n/gm, '')
    .replace('scripts/app.js', 'scripts/profile-page.js')
    .replace('data-view="types"', 'data-view="types" aria-current="page"')
    .replace('PROFILE', `
      <a class="linkbtn" href="#types">← <span>Explore</span></a>
      ${article.trim()}
    `)
    .replace(/href="#types\?match=([A-Z]{4})"/g, (_, type) => `href="characters/${TYPES[type].char}/"`)
    .replaceAll('href="#', 'href="../../#')
    .replace(/href="(characters|types)\//g, 'href="../../$1/');
  for (const [lang, heading, summary] of [['en', title, description], ['ja', titleJa, descriptionJa]]) {
    const result = localized(html, path + '/', lang)
      .replace(/<title>.*<\/title>/, `<title>${heading}</title>`)
      .replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${attr(summary)}"`);
    publish(`${lang === 'ja' ? 'ja/' : ''}${path}/index.html`, result);
  }
}

for (const [type, { nick, char }] of Object.entries(TYPES)) {
  const name = CHARS[char].name;
  page(`types/${type.toLowerCase()}`,
    `${type} (${nick}) – ${name} | Chiikawa MBTI`,
    `Why does ${type} match ${name}? Explore the ${nick}’s strengths, possible weaknesses, friendships and alternative Chiikawa matches in this fan guide.`,
    `${type}（${ja[nick]}）と${ja[name]} | ちいかわMBTI`,
    `${type}と${ja[name]}の共通点は？${ja[nick]}の長所や弱点、友だちとの関わり方、ほかに似ているキャラクターをファンの視点で紹介します。`,
    views.profileMarkup(type, 0));
}

for (const [key, c] of Object.entries(CHARS)) {
  const types = typesForChar(key);
  const matches = types.map(type => `
          <section class="sect">
            <h2>Why ${c.name} matches ${type}</h2>
            <p>${HARD[type] || compatibilityData.profiles[type].match[0]}</p>
            <p class="note">Mapping confidence: ${CONF_LABEL[TYPES[type].conf]}</p>
            <div class="chips">
              ${typeLink(type)}
              <a class="linkbtn" href="#compatibility?you=${type}">♡ Check compatibility</a>
            </div>
          </section>`).join('');
  page(`characters/${key}`,
    `${c.name} MBTI – ${types.join(', ')} | Chiikawa Personality Guide`,
    `Which MBTI types fit ${c.name} (${c.jp})? See why the Chiikawa quiz pairs ${c.name} with ${types.join(', ')} and compare fan interpretations.`,
    `${ja[c.name]}のMBTIは？${types.join('・')} | ちいかわMBTI`,
    `${ja[c.name]}の性格と${types.join('・')}の共通点を紹介します。診断結果とファンの考察を比べてみましょう。`,
    `<article class="card res">
        <header class="res-hero b-${key}">
          <div class="res-id">
            ${portraits.badge(key, 'lg')}
            <div>
              <h1 class="res-name">${c.name}</h1>
              <div class="res-jp">${c.jp}</div>
            </div>
          </div>
          <p class="res-blurb">${c.blurb}</p>
          <a class="wiki-link" href="${portraits.wikiUrl(key)}" target="_blank" rel="noopener noreferrer">View character on Fandom</a>
        </header>
        <div class="res-body">
          <section class="sect">
            <h2>Quiz matches</h2>
            <div class="chips">${types.map(type => typeLink(type)).join('')}</div>
            <p class="note">Confidence reflects how closely the character and fan readings fit this type. It is not a statistical probability.</p>
          </section>${matches}
          <section class="sect">
            <h2>Fan interpretations</h2>
            <div class="chips">${c.fan.map(type => typeLink(type)).join('')}</div>
            <p>${c.note}</p>
          </section>
          <div class="row">
            <a class="btn" href="#test">Take the test</a>
            <a class="btn ghost" href="#types">See all 16 types</a>
          </div>
        </div>
      </article>`);
}

output('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...urls].map(url => `  <url><loc>${url.replaceAll('&', '&amp;')}</loc></url>`).join('\n')}
</urlset>
`);
output('robots.txt', `Sitemap: ${new URL('sitemap.xml', siteRoot).href}\n`);
