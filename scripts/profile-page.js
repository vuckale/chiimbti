// The static HTML already contains the full English profile.
for (const profile of Object.values(compatibilityData.profiles)) {
  for (const [english, japanese] of Object.values(profile)) {
    japaneseTranslations[english] = japanese;
  }
}
for (const element of document.querySelectorAll('head [data-ja]')) {
  japaneseTranslations[element.content || element.textContent] = element.dataset.ja;
}
i18n.applyLanguage();
for (const button of document.querySelectorAll('[data-lang]')) {
  button.addEventListener('click', () => i18n.setLanguage(button.dataset.lang));
}
// Cached portraits may have loaded before the deferred listeners ran.
for (const image of document.querySelectorAll('img.portrait')) {
  if (image.naturalWidth) image.parentElement.classList.add('has-portrait');
}
portraits.loadFandomPortraits();

if (location.protocol === 'file:') {
  for (const link of document.querySelectorAll('a[href^="../../"]')) {
    link.pathname += 'index.html';
  }
}
