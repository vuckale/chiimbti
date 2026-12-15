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
  const schema = quizSchema(document.querySelector('link[rel="canonical"]').href,
    document.documentElement.lang, document.title,
    document.querySelector('meta[name="description"]').content, questions);
  document.querySelector('script[type="application/ld+json"]').textContent = JSON.stringify(schema);
}
