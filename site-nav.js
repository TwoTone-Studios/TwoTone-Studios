/* Opens and closes the Shop by garment menu (button on desktop, hamburger on phones). */
(function () {
  var bs = document.querySelectorAll('.nav .sb2, .nav .mn'), m = document.querySelector('.mega');
  if (!bs.length || !m) return;
  function set(o) { bs.forEach(function (b) { b.setAttribute('aria-expanded', o ? 'true' : 'false'); }); m.classList.toggle('on', o); }
  bs.forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); set(!m.classList.contains('on')); }); });
  document.addEventListener('click', function (e) { if (!m.contains(e.target)) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  m.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  var w = window.innerWidth;
  window.addEventListener('resize', function () { if (window.innerWidth !== w) { w = window.innerWidth; set(false); } });
})();

/* Keep the menu directly under the sticky offer bar, whatever height the bar is on this screen. */
(function () {
  function fit() { var t = document.querySelector('.top'); if (t) document.documentElement.style.setProperty('--tbh', t.offsetHeight + 'px'); }
  fit(); window.addEventListener('resize', fit); window.addEventListener('load', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();
