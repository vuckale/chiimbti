// Shared by the static generator and the in-place quiz language switch.
function quizSchema(url, lang, name, description, questions) {
  const page = { url, inLanguage: lang, name, description };
  const website = {
    '@type': 'WebSite', '@id': url + '#website', url, name, inLanguage: lang
  };
  return {
    '@context': 'https://schema.org',
    '@graph': [website, {
      '@type': 'WebPage', ...page,
      isPartOf: { '@id': website['@id'] },
      mainEntity: { '@type': 'Quiz', ...page },
      hasPart: questions.map(([question, answer]) => ({
        '@type': 'Question', name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer }
      }))
    }]
  };
}

function refreshQuizSchema() {
  const questions = [...document.querySelectorAll('.quiz-faq details')].map(item =>
    [item.querySelector('summary').textContent, item.querySelector('p').textContent]);
  const url = document.querySelector('link[rel="canonical"]').href;
  const lang = document.documentElement.lang;
  const description = document.querySelector('meta[name="description"]').content;
  const schema = quizSchema(url, lang, document.title, description, questions);
  const root = document.querySelector('link[hreflang="en"]').href;
  const tags = socialMetadata(root, url, lang, document.title, description);
  for (const [key, value] of Object.entries(tags)) {
    document.querySelector(`meta[property="${key}"],meta[name="${key}"]`).content = value;
  }
  document.querySelector('script[type="application/ld+json"]').textContent = JSON.stringify(schema);
}

function socialMetadata(siteRoot, url, lang, name, description) {
  const japanese = lang === 'ja';
  const image = new URL(`assets/share-${lang}.jpg`, siteRoot).href;
  const alt = japanese
    ? 'ちいかわの顔写真と合格印が入った草むしり検定証風のMBTI診断カード。'
    : 'A weeding certificate with a portrait of Chiikawa, a red stamp and the question “Which character are you?”';
  return {
    'og:type': 'website',
    'og:site_name': 'Chii × MBTI',
    'og:locale': japanese ? 'ja_JP' : 'en_US',
    'og:locale:alternate': japanese ? 'en_US' : 'ja_JP',
    'og:url': url,
    'og:title': name,
    'og:description': description,
    'og:image': image,
    'og:image:type': 'image/jpeg',
    'og:image:width': '1200',
    'og:image:height': '630',
    'og:image:alt': alt,
    'twitter:card': 'summary_large_image',
    'twitter:title': name,
    'twitter:description': description,
    'twitter:image': image,
    'twitter:image:alt': alt
  };
}
