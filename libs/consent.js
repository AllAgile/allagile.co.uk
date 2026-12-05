/*
 * Load Google Analytics and Hotjar only after the visitor clicks "Allow cookies"
 * on the cookie bar. The cookie bar stores the choice in a "cookiebar" cookie
 * (CookieAllowed or CookieDisallowed) and fires a "cookiebarConsent" event
 * when the visitor clicks a button.
 */
(function () {
  var loaded = false;

  function consentGiven() {
    return /(?:^|;\s*)cookiebar=CookieAllowed(?:;|$)/.test(document.cookie);
  }

  function loadTracking() {
    if (loaded) return;
    loaded = true;

    // Google Analytics
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', 'G-JWCD0EWTPY');
    var ga = document.createElement('script');
    ga.async = true;
    ga.src = 'https://www.googletagmanager.com/gtag/js?id=G-JWCD0EWTPY';
    document.head.appendChild(ga);

    // Hotjar
    (function (h, o, t, j, a, r) {
      h.hj = h.hj || function () { (h.hj.q = h.hj.q || []).push(arguments); };
      h._hjSettings = { hjid: 1625936, hjsv: 6 };
      a = o.getElementsByTagName('head')[0];
      r = o.createElement('script'); r.async = 1;
      r.src = t + h._hjSettings.hjid + j + h._hjSettings.hjsv;
      a.appendChild(r);
    })(window, document, 'https://static.hotjar.com/c/hotjar-', '.js?sv=');
  }

  if (consentGiven()) loadTracking();

  document.addEventListener('cookiebarConsent', function (e) {
    if (e.detail && e.detail.consent === 'CookieAllowed') loadTracking();
  });
})();
