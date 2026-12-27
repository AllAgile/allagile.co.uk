/* All Agile site script: keeps the collapsed mobile menu out of the tab order. */
(function () {
  var menu = document.getElementById('siteMenu');
  var toggle = document.querySelector('[data-target="#siteMenu"]');
  if (!menu || !toggle) return;
  function sync() {
    var collapsed = window.getComputedStyle(toggle).display !== 'none' && !menu.classList.contains('show');
    if (collapsed) menu.setAttribute('inert', ''); else menu.removeAttribute('inert');
  }
  if (window.jQuery) {
    jQuery(menu).on('show.bs.collapse', function () { menu.removeAttribute('inert'); });
    jQuery(menu).on('hidden.bs.collapse', sync);
  }
  window.addEventListener('resize', sync);
  sync();
})();

/* Insights: filter posts by topic. Without JavaScript every post simply shows. */
(function () {
  var bar = document.querySelector('.topic-filter');
  if (!bar) return;
  var cards = document.querySelectorAll('.post-card[data-topic]');
  var buttons = bar.querySelectorAll('[data-topic-filter]');
  bar.hidden = false;
  bar.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-topic-filter]');
    if (!btn) return;
    var topic = btn.getAttribute('data-topic-filter');
    buttons.forEach(function (b) {
      var on = b === btn;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    cards.forEach(function (c) {
      c.hidden = topic !== 'all' && c.getAttribute('data-topic') !== topic;
    });
    /* A heading with no post showing under it is hidden too. */
    document.querySelectorAll('.post-list').forEach(function (list) {
      var heading = list.previousElementSibling;
      if (heading && /^H[2-6]$/.test(heading.tagName)) {
        heading.hidden = !list.querySelector('.post-card:not([hidden])');
      }
    });
  });
})();

/* Cookie bar: put our own plain sentence in place of the script's default one.
   The privacy link and both buttons are kept, so the choice works as before. */
(function () {
  var TEXT = 'This site uses cookies for visitor statistics, only if you allow them. ';
  function reword() {
    var p = document.querySelector('#cookie-bar p');
    if (!p || p.getAttribute('data-worded')) return;
    p.setAttribute('data-worded', '1');
    Array.prototype.slice.call(p.childNodes).forEach(function (n) {
      if (n.nodeType === 3) p.removeChild(n);
    });
    p.insertBefore(document.createTextNode(TEXT), p.firstChild);
    var yes = document.getElementById('cookie-bar-button');
    var no = document.getElementById('cookie-bar-button-no');
    if (yes) yes.textContent = 'Allow';
    if (no) no.textContent = 'Disallow';
  }
  /* The script's buttons are links with no address, so the Tab key skips them.
     Make them real buttons for the keyboard: Enter or Space runs the button's own click. */
  function keyable(id) {
    var b = document.getElementById(id);
    if (!b || b.getAttribute('data-keyable')) return;
    b.setAttribute('data-keyable', '1');
    b.setAttribute('role', 'button');
    b.setAttribute('tabindex', '0');
    b.addEventListener('keydown', function (e) {
      var k = e.key;
      if (k === 'Enter' || k === ' ' || k === 'Spacebar') {
        e.preventDefault();
        b.click();
      }
    });
  }
  function setup() {
    reword();
    keyable('cookie-bar-button');
    keyable('cookie-bar-button-no');
  }
  setup();
  if (window.MutationObserver) {
    new MutationObserver(setup).observe(document.documentElement, { childList: true, subtree: true });
  }
})();
