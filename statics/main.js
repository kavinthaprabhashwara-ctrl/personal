(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Mobile menu */
  var burger = document.querySelector('.burger'), menu = document.getElementById('menu');
  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  menu.addEventListener('click', function () { menu.classList.remove('open'); });

  /* Background music (statics/clip.mp3). Browsers block autoplay, so it
     starts on the first tap, click or key press if needed. */
  var bgm = document.getElementById('bgm'), mb = document.getElementById('music'), userOff = false;
  bgm.volume = 0.35;
  function setUi(on) {
    mb.classList.toggle('on', on);
    mb.setAttribute('aria-pressed', on);
    mb.title = on ? 'Pause music' : 'Play music';
  }
  function play() {
    var p = bgm.play();
    if (p && p.then) { p.then(function () { setUi(true); }).catch(function () { setUi(false); }); }
    else { setUi(!bgm.paused); }
  }
  mb.addEventListener('click', function () {
    if (bgm.paused) { userOff = false; play(); } else { bgm.pause(); userOff = true; setUi(false); }
  });
  var evs = ['pointerdown', 'keydown', 'touchstart'];
  function first(e) {
    if (e.target.closest && e.target.closest('#music')) return;
    if (bgm.paused && !userOff) play();
    evs.forEach(function (n) { removeEventListener(n, first); });
  }
  evs.forEach(function (n) { addEventListener(n, first); });
  play();

  /* Typing roles */
  var roles = ['Assistant IT Manager', 'Cybersecurity MSc Candidate', 'Software Engineer', 'Cover Song Creator'];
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
  }, { threshold: .1 });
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
  document.querySelectorAll('.masonry img').forEach(function (i) {
    i.addEventListener('error', function () { i.parentNode.style.display = 'none'; });
  });

  /* Matrix-style code rain background */
  var cv = document.getElementById('net'), ctx = cv.getContext('2d'), fs = 16, W, H, drops = [], last = 0;
  var chars = '01{}[]<>/\\#$%&*+=;:ABCDEF'.split('');
  function size() {
    W = cv.width = innerWidth; H = cv.height = innerHeight;
    drops = [];
    for (var i = 0; i < Math.floor(W / fs); i++) drops.push(Math.random() * H / fs);
    ctx.fillStyle = '#04080c'; ctx.fillRect(0, 0, W, H);
  }
  addEventListener('resize', size); size();
  function step() {
    ctx.fillStyle = 'rgba(4,8,12,.1)'; ctx.fillRect(0, 0, W, H);
    ctx.font = fs + 'px "JetBrains Mono", monospace';
    for (var i = 0; i < drops.length; i++) {
      ctx.fillStyle = Math.random() > .97 ? '#d6fff0' : 'rgba(0,255,156,.85)';
      ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * fs, drops[i] * fs);
      if (drops[i] * fs > H && Math.random() > .975) drops[i] = 0;
      drops[i]++;
    }
  }
  function loop(ts) {
    if (ts - last > 60) { step(); last = ts; }
    requestAnimationFrame(loop);
  }
  if (reduce) { for (var k = 0; k < 40; k++) step(); } else { requestAnimationFrame(loop); }
})();
