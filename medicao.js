// Visit measurement (Microsoft Clarity), without cookies. What it collects is explained in privacidade.html.
// The project ID is public. Only the canonical address is measured: local copies and test browsers are not.
// Visitors who send Do Not Track or Global Privacy Control are left out.
(function () {
  var ID = 'zx8l5rlm3h';
  var n = navigator;
  if (!ID || location.hostname !== 'gabrielbelcastro.labsaero.com') return;
  if (n.webdriver || n.globalPrivacyControl || n.doNotTrack === '1') return;
  window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
  window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.clarity.ms/tag/' + ID;
  document.head.appendChild(s);
})();
