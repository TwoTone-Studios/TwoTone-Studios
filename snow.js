/* Soft Christmas snow. Runs only from 1 Dec to 6 Jan, never for people who prefer less motion, and stops while the tab is hidden. */
(function () {
  try {
    var now = new Date(), m = now.getMonth(), d = now.getDate();
    if (!((m === 11) || (m === 0 && d <= 6))) return;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var c = document.createElement('canvas');
    c.setAttribute('aria-hidden', 'true');
    c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:10';
    document.body.appendChild(c);
    var x = c.getContext('2d'), w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 1.5), flakes = [];
    var phone = Math.min(innerWidth, screen.width || innerWidth) < 700;
    var N = phone ? 26 : 48;
    function size() { w = innerWidth; h = innerHeight; c.width = w * dpr; c.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function flake(top) {
      var z = Math.random();
      return { x: Math.random() * w, y: top ? -10 : Math.random() * h, r: 1.2 + z * 2.6, v: 0.25 + z * 0.75, s: Math.random() * 6.28, a: 0.55 + z * 0.4 };
    }
    size();
    for (var i = 0; i < N; i++) flakes.push(flake(false));
    addEventListener('resize', size);
    var last = 0, run = true;
    document.addEventListener('visibilitychange', function () { run = !document.hidden; if (run) requestAnimationFrame(tick); });
    function tick(t) {
      if (!run) return;
      requestAnimationFrame(tick);
      if (t - last < 33) return; last = t;
      x.clearRect(0, 0, w, h);
      x.shadowColor = 'rgba(30,30,40,.22)'; x.shadowBlur = 3;
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.v * 1.1; f.s += 0.012; f.x += Math.sin(f.s) * 0.35;
        if (f.y > h + 10) flakes[i] = f = flake(true);
        x.beginPath(); x.fillStyle = 'rgba(255,255,255,' + f.a + ')'; x.arc(f.x, f.y, f.r, 0, 6.2832); x.fill();
      }
    }
    requestAnimationFrame(tick);
  } catch (e) {}
})();
