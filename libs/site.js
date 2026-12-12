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
  });
})();
