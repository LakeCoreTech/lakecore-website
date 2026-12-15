// Preserve production analytics without recording localhost or preview visits.
(function () {
  if (!['lakecore.com.au', 'www.lakecore.com.au'].includes(window.location.hostname)) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', 'G-9BXT4W6QJ3');
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=G-9BXT4W6QJ3';
  document.head.appendChild(tag);
})();
