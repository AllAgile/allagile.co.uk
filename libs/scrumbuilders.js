/* Scrum Builders board: drag each note by its top bar. No libraries needed. */
document.querySelectorAll('.postIt').forEach(function (note, i) {
  var bar = note.querySelector('.postittopbar');
  note.style.left = (40 + i * 240) + 'px';
  note.style.top = '120px';
  bar.addEventListener('pointerdown', function (e) {
    var startX = e.clientX - note.offsetLeft, startY = e.clientY - note.offsetTop;
    bar.setPointerCapture(e.pointerId);
    note.style.zIndex = Date.now() % 100000;
    function move(ev) { note.style.left = (ev.clientX - startX) + 'px'; note.style.top = (ev.clientY - startY) + 'px'; }
    function up() { bar.removeEventListener('pointermove', move); bar.removeEventListener('pointerup', up); }
    bar.addEventListener('pointermove', move);
    bar.addEventListener('pointerup', up);
  });
});
