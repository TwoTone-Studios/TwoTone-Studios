/* Opens and closes the Shop by garment drop down. */
(function () {
  var b = document.querySelector('.cats .sb2'), m = document.querySelector('.mega');
  if (!b || !m) return;
  function set(o) { b.setAttribute('aria-expanded', o ? 'true' : 'false'); m.classList.toggle('on', o); }
  b.addEventListener('click', function (e) { e.stopPropagation(); set(b.getAttribute('aria-expanded') !== 'true'); });
  document.addEventListener('click', function (e) { if (!m.contains(e.target)) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  m.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
})();
