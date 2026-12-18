(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Footer year */
  document.getElementById('yr').textContent = new Date().getFullYear();

  /* Mobile menu */
  var burger = document.querySelector('.burger'), menu = document.getElementById('menu');
  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  menu.addEventListener('click', function () { menu.classList.remove('open'); });

  /* Typing roles */
  var roles = ['Assistant IT Manager', 'Software Engineer', 'Cybersecurity MSc Candidate', 'Singer & Audio Producer'];
  var el = document.getElementById('typed'), r = 0, c = 0, del = false;
  function type() {
    var w = roles[r];
    el.textContent = w.slice(0, c);
    if (!del && c === w.length) { del = true; return setTimeout(type, 1600); }
    if (del && c === 0) { del = false; r = (r + 1) % roles.length; }
    c += del ? -1 : 1;
    setTimeout(type, del ? 35 : 70);
  }
  if (reduce) { el.textContent = roles[0]; } else { type(); }

  /* 3D tilt on cards and images */
  document.querySelectorAll('[data-tilt]').forEach(function (n) {
    if (reduce) return;
    n.addEventListener('mousemove', function (e) {
      var b = n.getBoundingClientRect();
      var x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
      n.style.transform = 'perspective(800px) rotateY(' + x * 14 + 'deg) rotateX(' + -y * 14 + 'deg) scale(1.03)';
    });
    n.addEventListener('mouseleave', function () { n.style.transform = ''; });
  });

  /* Reveal on scroll + stat counters */
  var io = new IntersectionObserver(function (items) {
    items.forEach(function (i) {
      if (!i.isIntersecting) return;
      i.target.classList.add('in');
      i.target.querySelectorAll('[data-count]').forEach(count);
      io.unobserve(i.target);
    });
  }, { threshold: .12 });
  document.querySelectorAll('.sec').forEach(function (s) { s.classList.add('rv'); io.observe(s); });
  function count(b) {
    var t = +b.dataset.count, n = 0;
    var id = setInterval(function () { b.textContent = ++n; if (n >= t) clearInterval(id); }, 90);
  }

  /* Gallery filter */
  var btns = document.querySelectorAll('.filters button');
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      btns.forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      document.querySelectorAll('.masonry figure').forEach(function (f) {
        f.classList.toggle('hide', b.dataset.f !== 'all' && f.dataset.c !== b.dataset.f);
      });
    });
  });

  /* Hide broken gallery images gracefully */
  document.querySelectorAll('.masonry img').forEach(function (i) {
    i.addEventListener('error', function () { i.parentNode.style.display = 'none'; });
  });

  /* Particle network background with mouse parallax */
  var cv = document.getElementById('net'), ctx = cv.getContext('2d'), pts = [], mx = 0, my = 0, W, H;
  function size() {
    W = cv.width = innerWidth; H = cv.height = innerHeight;
    pts = [];
    var n = Math.min(90, Math.floor(W * H / 16000));
    for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, z: Math.random() * .8 + .2, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3 });
  }
  addEventListener('resize', size); size();
  addEventListener('mousemove', function (e) { mx = e.clientX / W - .5; my = e.clientY / H - .5; });
  function draw() {
    ctx.clearRect(0, 0, W, H);
    pts.forEach(function (p) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      p.px = p.x + mx * 40 * p.z; p.py = p.y + my * 40 * p.z;
    });
    for (var i = 0; i < pts.length; i++) {
      var a = pts[i];
      ctx.fillStyle = 'rgba(0,229,255,' + a.z * .8 + ')';
      ctx.beginPath(); ctx.arc(a.px, a.py, a.z * 2, 0, 6.3); ctx.fill();
      for (var j = i + 1; j < pts.length; j++) {
        var b = pts[j], d = Math.hypot(a.px - b.px, a.py - b.py);
        if (d < 130) { ctx.strokeStyle = 'rgba(124,77,255,' + (1 - d / 130) * .35 + ')'; ctx.beginPath(); ctx.moveTo(a.px, a.py); ctx.lineTo(b.px, b.py); ctx.stroke(); }
      }
    }
    if (!reduce) requestAnimationFrame(draw);
  }
  draw();
})();
