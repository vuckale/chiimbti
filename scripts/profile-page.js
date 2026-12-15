// Cached portraits may have loaded before the deferred listeners ran.
for (const image of document.querySelectorAll('img.portrait')) {
  if (image.naturalWidth) image.parentElement.classList.add('has-portrait');
}
portraits.loadFandomPortraits();

if (location.protocol === 'file:') {
  for (const link of document.querySelectorAll('a[href^="../../"], a[data-lang]')) {
    link.pathname += 'index.html';
  }
}
