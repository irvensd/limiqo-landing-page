(() => {
  const stores = document.querySelector('[data-stores]');
  const config = window.LIMIQO_CONFIG || {};
  const listings = [
    { url: config.appStoreUrl, host: 'apps.apple.com', label: 'Download on the', name: 'App Store' },
    { url: config.googlePlayUrl, host: 'play.google.com', label: 'Get it on', name: 'Google Play' }
  ];
  let available = 0;
  [...stores.children].forEach((button, index) => {
    const listing = listings[index];
    try {
      const url = new URL(listing.url);
      if (url.protocol !== 'https:' || url.hostname !== listing.host) return;
      const link = document.createElement('a');
      link.className = button.className;
      link.href = url.href;
      link.setAttribute('aria-label', `Download Limiqo on the ${listing.name}`);
      link.innerHTML = button.innerHTML;
      link.querySelector('small').textContent = listing.label;
      button.replaceWith(link);
      available++;
    } catch { /* An unreleased listing remains clearly marked coming soon. */ }
  });
  const copy = stores.cloneNode(true);
  copy.removeAttribute('data-stores');
  document.querySelector('#download-stores').append(copy);
  if (available === 2) document.querySelectorAll('.availability').forEach(el => {
    el.textContent = 'Available for iOS & Android.';
  });
  else if (available === 1) document.querySelectorAll('.availability').forEach(el => {
    el.textContent = 'Choose your platform. More availability coming soon.';
  });
})();
