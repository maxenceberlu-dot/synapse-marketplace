// Chat en direct Crisp (réponses depuis l'application Crisp sur téléphone)
// Chargé après l'affichage de la page pour ne pas ralentir le site.
(function () {
  'use strict';
  if (window.$crisp) return;
  if (/bot|crawl|spider|slurp|Googlebot|HeadlessChrome/i.test(navigator.userAgent)) return;

  window.$crisp = [];
  window.CRISP_WEBSITE_ID = '5b3341ae-8bb8-46ea-9c13-c419073b11c5';
  window.CRISP_RUNTIME_CONFIG = { locale: 'fr' };
  window.$crisp.push(['config', 'color:theme', ['deep_purple']]);
  window.$crisp.push(['set', 'session:data', [[['page', location.pathname]]]]);

  function load() {
    if (document.getElementById('crisp-loader')) return;
    var s = document.createElement('script');
    s.id = 'crisp-loader';
    s.src = 'https://client.crisp.chat/l.js';
    s.async = true;
    document.head.appendChild(s);
  }

  function later() {
    if ('requestIdleCallback' in window) requestIdleCallback(load, { timeout: 3000 });
    else setTimeout(load, 1500);
  }

  if (document.readyState === 'complete') later();
  else window.addEventListener('load', later);
})();
