(function () {
  // ----- project steps: one open at a time -----
  var buttons = document.querySelectorAll('.step-btn');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      buttons.forEach(function (b) {
        b.setAttribute('aria-expanded', 'false');
        document.getElementById(b.getAttribute('aria-controls')).hidden = true;
      });
      if (!open) {
        btn.setAttribute('aria-expanded', 'true');
        document.getElementById(btn.getAttribute('aria-controls')).hidden = false;
      }
    });
  });

  // ----- springy name and nav -----
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var K = 200;   // spring stiffness
  var C = 13;    // damping (below critical, so it overshoots)
  var pointer = { x: -9999, y: -9999 };
  var running = false;
  var last = 0;

  var items = Array.prototype.map.call(document.querySelectorAll('[data-spring]'), function (el) {
    var isLetter = el.hasAttribute('data-letter');
    return {
      el: el,
      strength: parseFloat(el.getAttribute('data-spring')) || 1,
      radius: isLetter ? 230 : 120,
      isLetter: isLetter,
      s: 1, vs: 0,
      y: 0, vy: 0,
      r: 0, vr: 0,
      ts: 1, ty: 0, tr: 0,
      heat: 0
    };
  });

  // One entrance: the letters drop in and settle on springs.
  items.forEach(function (it, i) {
    if (!it.isLetter) return;
    it.y = 70 + i * 14;
    it.s = 0.7;
    it.r = (i % 2 ? 1 : -1) * 8;
  });

  function kick(it, power) {
    it.vs += 5 * power;
    it.vy -= 60 * power;
    it.vr += (Math.random() - 0.5) * 80 * power;
    start();
  }

  function setTargets() {
    items.forEach(function (it) {
      var rect = it.el.getBoundingClientRect();
      var cx = rect.left + rect.width / 2;
      var cy = rect.top + rect.height / 2 - it.y;
      var dx = pointer.x - cx;
      var dy = pointer.y - cy;
      var d = Math.sqrt(dx * dx + dy * dy);
      var t = Math.max(0, 1 - d / it.radius);
      var k = it.strength;
      it.ts = 1 + 0.4 * t * k;
      it.ty = -12 * t * k;
      it.tr = Math.max(-1, Math.min(1, dx / it.radius)) * 7 * t * k;
      it.heat = t;
    });
  }

  function step(now) {
    var dt = Math.min(0.032, (now - last) / 1000 || 0.016);
    last = now;
    setTargets();
    var moving = false;

    items.forEach(function (it) {
      it.vs += (K * (it.ts - it.s) - C * it.vs) * dt;
      it.s += it.vs * dt;
      it.vy += (K * (it.ty - it.y) - C * it.vy) * dt;
      it.y += it.vy * dt;
      it.vr += (K * (it.tr - it.r) - C * it.vr) * dt;
      it.r += it.vr * dt;

      it.el.style.transform =
        'translateY(' + it.y.toFixed(2) + 'px) rotate(' + it.r.toFixed(2) + 'deg) scale(' + it.s.toFixed(3) + ')';
      if (it.isLetter) it.el.style.setProperty('--heat', it.heat.toFixed(2));

      if (Math.abs(it.vs) > 0.01 || Math.abs(it.vy) > 0.05 || Math.abs(it.vr) > 0.05 ||
          Math.abs(it.s - it.ts) > 0.002 || Math.abs(it.y - it.ty) > 0.05 || Math.abs(it.r - it.tr) > 0.05) {
        moving = true;
      }
    });

    if (moving) {
      requestAnimationFrame(step);
    } else {
      running = false;
    }
  }

  function start() {
    if (running) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(step);
  }

  window.addEventListener('pointermove', function (e) {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    start();
  }, { passive: true });

  document.addEventListener('pointerleave', function () {
    pointer.x = pointer.y = -9999;
    start();
  });

  items.forEach(function (it) {
    it.el.addEventListener('pointerdown', function () { kick(it, it.isLetter ? 1 : 0.5); });
    it.el.addEventListener('focus', function () { kick(it, 0.4); });
  });

  start();
})();
