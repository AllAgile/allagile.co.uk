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

  // Remove Google Analytics and Hotjar cookies, including ones set on the parent domain.
  function clearTrackingCookies() {
    var host = location.hostname;
    var domains = ['', host, '.' + host.replace(/^www\./, '')];
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (!/^(_ga|_gid|_gat|_hj)/.test(name)) return;
      domains.forEach(function (d) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }

  if (consentGiven()) loadTracking();
  else if (/(?:^|;\s*)cookiebar=CookieDisallowed/.test(document.cookie)) clearTrackingCookies();

  document.addEventListener('cookiebarConsent', function (e) {
    if (!e.detail) return;
    if (e.detail.consent === 'CookieAllowed') loadTracking();
    if (e.detail.consent === 'CookieDisallowed') clearTrackingCookies();
  });

  // "Cookie settings" link in the footer: forget the choice and show the cookie bar again.
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-cookie-settings]');
    if (!el) return;
    e.preventDefault();
    document.cookie = 'cookiebar=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    clearTrackingCookies();
    location.reload();
  });
})();
