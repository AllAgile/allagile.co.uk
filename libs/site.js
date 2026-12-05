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
