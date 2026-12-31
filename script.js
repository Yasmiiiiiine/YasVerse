/* YasVerse — interactions (menu, reveals en cascade, onglet actif, progression, parallaxe) */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* menu mobile */
  var menuButton = document.querySelector('.menu');
  var nav = document.querySelector('#nav');
  var overlay = document.createElement('div');
  overlay.className = 'nav-overlay';
  document.body.appendChild(overlay);
  nav?.querySelectorAll('.tab,.tab-sep').forEach(function (el, i) { el.style.setProperty('--i', i); });
  function setMenu(open) {
    menuButton?.setAttribute('aria-expanded', String(open));
    nav?.classList.toggle('open', open);
    overlay.classList.toggle('show', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  menuButton?.addEventListener('click', function () { setMenu(menuButton.getAttribute('aria-expanded') !== 'true'); });
  overlay.addEventListener('click', function () { setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 780) setMenu(false); });
  nav?.querySelectorAll('a').forEach(function (link) { link.addEventListener('click', function () { setMenu(false); }); });
  document.querySelector('#year').textContent = new Date().getFullYear();

  /* reveal au scroll + cascade */
  var SELECTORS = '.quote,.university,.experience,.project,.practice';
  function stagger(els, base, step) {
    els.forEach(function (el, i) {
      el.style.setProperty('--motion-delay', (base + i * step) + 'ms');
    });
  }
  document.querySelectorAll('.profile-grid,.experience-list,.project-grid').forEach(function (group) {
    stagger(Array.from(group.children), 0, 80);
  });
  var items = Array.from(document.querySelectorAll(SELECTORS));
  if ('IntersectionObserver' in window && !reduced) {
    items.forEach(function (el) { el.classList.add('reveal'); });
    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); obs.unobserve(entry.target); }
      });
    }, { threshold: .12, rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { observer.observe(el); });
  }

  /* barre de progression de scroll + ombre du header */
  var bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.appendChild(bar);
  var header = document.querySelector('header');
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    if (header) header.classList.toggle('scrolled', h.scrollTop > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* onglet actif selon la section visible */
  var tabs = nav ? Array.from(nav.querySelectorAll('.tab[data-section]')) : [];
  if (tabs.length && 'IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        tabs.forEach(function (t) {
          t.classList.toggle('active', t.dataset.section === entry.target.id);
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    ['profil', 'parcours', 'projets'].forEach(function (id) {
      var section = document.getElementById(id);
      if (section) spy.observe(section);
    });
  }

  /* parallaxe légère du portrait au mouvement de la souris */
  var hero = document.querySelector('.hero');
  var portraitArea = document.querySelector('.portrait-area');
  if (hero && portraitArea && !reduced) {
    hero.addEventListener('mousemove', function (e) {
      var x = (e.clientX / window.innerWidth - .5) * 14;
      var y = (e.clientY / window.innerHeight - .5) * 12;
      portraitArea.style.translate = x + 'px ' + y + 'px';
    }, { passive: true });
  }
})();

/* Mouvements partagés : tête qui se tourne vers le curseur, flottement, regard au repos (inspiré d'Iris) */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var m = reduced ? 0.25 : 1;
  var pointer = { x: 0, y: 0, last: -1e9 };
  function setPointer(x, y) { pointer.x = x; pointer.y = y; pointer.last = performance.now(); }
  window.addEventListener('pointermove', function (e) { setPointer(e.clientX, e.clientY); }, { passive: true });
  window.addEventListener('touchmove', function (e) { if (e.touches[0]) setPointer(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* fabrique un "acteur" : suit le curseur, lissé, avec idle et flottement */
  function actor(el, apply) {
    if (!el) return;
    var look = { x: 0, y: 0 }, visible = true, t0 = performance.now(), prev = t0, phase = Math.random() * 6;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }, { threshold: 0 }).observe(el);
    }
    function frame(now) {
      requestAnimationFrame(frame);
      if (!visible) { prev = now; return; }
      var dt = Math.min((now - prev) / 1000, 0.05); prev = now;
      var t = (now - t0) / 1000 + phase;
      var r = el.getBoundingClientRect();
      var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      var tx, ty;
      if (now - pointer.last > 3500) {            /* au repos : regarde lentement autour */
        tx = Math.sin(t * 0.45) * 0.45; ty = Math.sin(t * 0.31 + 1.2) * 0.2;
      } else {                                      /* sinon : se tourne vers le curseur */
        tx = clamp((pointer.x - cx) / Math.max(window.innerWidth * 0.55, 500), -1.2, 1.2);
        ty = clamp((pointer.y - cy) / Math.max(window.innerHeight * 0.55, 400), -1.2, 1.2);
      }
      var k = 1 - Math.pow(0.0025, dt);
      look.x += (tx - look.x) * k; look.y += (ty - look.y) * k;
      apply(look, t, m);
    }
    requestAnimationFrame(frame);
  }

  /* portrait : flotte, se tourne vers le curseur, la branche suit légèrement */
  var portraitFrame = document.querySelector('.portrait-frame');
  if (portraitFrame && !reduced) {
    var branch = portraitFrame.querySelector('.profil-branch');
    actor(portraitFrame, function (look, t, m) {
      var bob = Math.sin(t * 1.6) * 4 * m;
      portraitFrame.style.transform = 'perspective(900px) translate3d(' + (look.x * 5).toFixed(2) + 'px,' + (bob + look.y * 3).toFixed(2) + 'px,0) ' +
        'rotateY(calc(' + (look.x * 8).toFixed(2) + 'deg + var(--try, 0deg))) rotateX(calc(' + (-look.y * 6).toFixed(2) + 'deg + var(--trx, 0deg))) rotateZ(' + (Math.sin(t * 1.1) * 0.6 * m - look.x * 0.8).toFixed(2) + 'deg)';
      if (branch) branch.style.translate = (look.x * -7).toFixed(2) + 'px ' + (bob * 0.6 + look.y * -4).toFixed(2) + 'px';
    });
  }

})();

/* Pétales de cerisier qui tombent en douceur devant le portrait */
(function () {
  'use strict';
  var area = document.querySelector('.portrait-area');
  if (!area || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var layer = document.createElement('div');
  layer.className = 'portrait-petals';
  layer.setAttribute('aria-hidden', 'true');
  var count = window.innerWidth < 700 ? 10 : 16;
  function r(a, b) { return a + Math.random() * (b - a); }
  for (var k = 0; k < count; k++) {
    var p = document.createElement('span');
    p.className = 'pp';
    p.style.cssText = '--x:' + r(2, 96).toFixed(1) + '%;--s:' + r(9, 17).toFixed(1) + 'px;--d:' + r(9, 15).toFixed(1) + 's;' +
      '--w:' + r(2.4, 4.2).toFixed(1) + 's;--delay:-' + r(0, 14).toFixed(1) + 's;--drift:' + r(-90, 90).toFixed(0) + 'px;--b:' + (Math.random() < .3 ? '1.2px' : '0px');
    p.appendChild(document.createElement('i'));
    layer.appendChild(p);
  }
  area.appendChild(layer);
  function size() { layer.style.setProperty('--fall', layer.clientHeight + 'px'); }
  size(); window.addEventListener('resize', size, { passive: true });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { layer.classList.toggle('paused', !en[0].isIntersecting); }).observe(area);
  }
})();


/* Partage du profil : un clic ou toucher sur la photo ouvre le partage (email, Facebook, Telegram, WhatsApp, X, LinkedIn…) */
(function () {
  'use strict';
  var trigger = document.querySelector('.portrait-frame');
  if (!trigger) return;
  var URL_P = 'https://yas-verse.vercel.app/';
  var T = {
    fr: { title: 'Partager mon portfolio', sub: 'Choisissez où envoyer ce lien.', text: 'Découvre le portfolio de Rabia Yasmine : YasVerse', mail: 'Email', copy: 'Copier', sending: 'Envoi', shared: 'Partagé ✓', morph: 'Changer la forme', name: 'Rabia Yasmine', copied: 'Lien copié ✓', more: 'Plus…', close: 'Fermer' },
    en: { title: 'Share my portfolio', sub: 'Choose where to send this link.', text: 'Check out Rabia Yasmine’s portfolio: YasVerse', mail: 'Email', copy: 'Copy', sending: 'Sending', shared: 'Shared ✓', morph: 'Change shape', name: 'Rabia Yasmine', copied: 'Link copied ✓', more: 'More…', close: 'Close' }
  };
  var P = {
    mail: 'M2 5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5zm2 0v.5l8 5.5 8-5.5V5H4zm16 3-8 5.5L4 8v11h16V8z',
    fb: 'M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.4-1.7 1.8-1.7h1.6V3.8c-.3 0-1.3-.2-2.4-.2-2.5 0-4.1 1.5-4.1 4.2v2.7H7.6v3.3h2.8V22h3.1z',
    tg: 'M21.9 4.3 18.7 19.5c-.2 1-.9 1.3-1.7.8l-4.7-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.4-4.8 8.7-7.9c.4-.3-.1-.5-.6-.2L6.7 13.4 2 12c-1-.3-1-1 .2-1.5L20.6 3.4c.9-.3 1.6.2 1.3.9z',
    wa: 'M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.2 13.9c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.2 1.400 2.5 1.500.3.1.5.1.6-.1l.9-1.100c.2-.3.4-.2.6-.1l1.800.9c.3.1.4.2.5.3.1.2.1.700-.1 1.300z',
    x: 'M17.8 3h3L14.2 10.600 22 21h-6.100l-4.800-6.300L5.600 21h-3l7.100-8.100L2 3h6.200l4.300 5.700L17.800 3zm-1 16.200h1.700L7.300 4.700H5.500l11.300 14.500z',
    li: 'M4.500 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM3 9h3v12H3V9zm6 0h2.900v1.700c.5-.9 1.700-1.900 3.500-1.900 3.600 0 4.100 2.400 4.100 5.400V21h-3v-5.900c0-1.400 0-3.100-1.900-3.100s-2.200 1.500-2.200 3V21H9V9z',
    sh: 'M18 16a3 3 0 0 0-2.200 1l-7-3.800a3 3 0 0 0 0-2.400l7-3.800A3 3 0 1 0 15 5c0 .4.100.8.200 1.100l-7 3.800a3 3 0 1 0 0 4.200l7 3.800A3 3 0 1 0 18 16z'
  };
  var ov;
  function L() { return document.documentElement.lang === 'en' ? T.en : T.fr; }
  function ico(k) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + P[k] + '"/></svg>'; }
  function build() {
    var t = L(), u = encodeURIComponent(URL_P), x = encodeURIComponent(t.text);
    var items = [
      ['mail', t.mail, 'mailto:?subject=' + encodeURIComponent('YasVerse') + '&body=' + x + '%20' + u],
      ['fb', 'Facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + u],
      ['tg', 'Telegram', 'https://t.me/share/url?url=' + u + '&text=' + x],
      ['wa', 'WhatsApp', 'https://wa.me/?text=' + x + '%20' + u],
      ['x', 'X', 'https://twitter.com/intent/tweet?text=' + x + '&url=' + u],
      ['li', 'LinkedIn', 'https://www.linkedin.com/sharing/share-offsite/?url=' + u]
    ];
    var grid = items.map(function (i) {
      return '<a href="' + i[2] + '" target="_blank" rel="noopener noreferrer">' + ico(i[0]) + i[1] + '</a>';
    }).join('');
    if (navigator.share) grid += '<button type="button" data-native>' + ico('sh') + t.more + '</button>';
    /* aperçu du profil : skeleton (chargement) puis contenu, avec avatar « morph » */
    var prof = '<div class="share-prof is-loading">' +
      '<div class="sk" aria-hidden="true"><i class="sk-b sk-av"></i><span class="sk-l"><i class="sk-b"></i><i class="sk-b"></i></span></div>' +
      '<div class="real"><button type="button" class="morph" data-morph data-s="0" aria-label="' + t.morph + '" title="' + t.morph + '"><span class="morph-shape"><span class="morph-img"></span></span></button>' +
      '<span class="share-prof-t"><b>' + t.name + '</b><small>yas-verse.vercel.app</small></span></div></div>';
    clearInterval(upTimer);
    ov.innerHTML = '<div class="share-box" role="dialog" aria-modal="true" aria-label="' + t.title + '"><h3>' + t.title + '</h3><p>' + t.sub + '</p>' + prof +
      '<div class="share-grid">' + grid + '</div>' +
      '<div class="share-link"><input type="text" readonly value="' + URL_P + '" aria-label="URL"><button type="button" data-copy data-up><span class="up-fill"></span><span class="up-lbl">' + t.copy + '</span></button></div>' +
      '<button type="button" class="share-close" data-close>' + t.close + '</button></div>';
  }
  /* pétales de sakura qui tombent dans la fenêtre de partage (même effet que l'accueil) */
  function petals() {
    var box = ov.querySelector('.share-box');
    if (!box) return;
    var layer = document.createElement('div');
    layer.className = 'portrait-petals share-petals';
    layer.setAttribute('aria-hidden', 'true');
    function r(a, b) { return a + Math.random() * (b - a); }
    for (var k = 0; k < 14; k++) {
      var p = document.createElement('span');
      p.className = 'pp';
      p.style.cssText = '--x:' + r(2, 96).toFixed(1) + '%;--sy:' + r(4, 92).toFixed(0) + '%;--s:' + r(9, 17).toFixed(1) + 'px;--d:' + r(8, 13).toFixed(1) + 's;' +
        '--w:' + r(2.4, 4.2).toFixed(1) + 's;--delay:-' + r(0, 13).toFixed(1) + 's;--drift:' + r(-60, 60).toFixed(0) + 'px;--b:' + (Math.random() < .3 ? '1.2px' : '0px');
      p.appendChild(document.createElement('i'));
      layer.appendChild(p);
    }
    box.insertBefore(layer, box.firstChild);
    layer.style.setProperty('--fall', box.clientHeight + 'px');
  }
  /* fond nuageux animé : le même shader que l'accueil */
  var cv = null, cvReady = false;
  function shader() {
    var box = ov.querySelector('.share-box');
    var pal = document.documentElement.getAttribute('data-theme') === 'dark' ? 'night' : 'light';
    if (!box || !window.yvShader) return;
    if (!cv) {
      cv = document.createElement('canvas');
      cv.className = 'share-shader';
      cv.setAttribute('aria-hidden', 'true');
      cv.setAttribute('data-shader', pal);
    }
    box.insertBefore(cv, box.firstChild);
    if (!cvReady) { cvReady = true; window.yvShader(cv); }
    else if (cv.yvSetPalette) cv.yvSetPalette(pal);
  }
  /* effet Upload : le bouton se remplit en barre de progression puis confirme (copie ou partage terminé) */
  var upTimer = 0, skTimer = 0;
  function upload(kind) {
    var b = ov.querySelector('[data-up]');
    if (!b || b.getAttribute('data-busy')) return;
    var t = L(), fill = b.querySelector('.up-fill'), lbl = b.querySelector('.up-lbl'), p = 0;
    b.setAttribute('data-busy', '1');
    fill.style.width = '0%'; lbl.textContent = t.sending + ' 0%';
    upTimer = setInterval(function () {
      p += 10;
      fill.style.width = p + '%';
      lbl.textContent = t.sending + ' ' + p + '%';
      if (p >= 100) {
        clearInterval(upTimer);
        lbl.textContent = kind === 'copy' ? t.copied : t.shared;
        b.classList.add('done');
        setTimeout(function () {
          fill.style.width = '0%'; lbl.textContent = t.copy;
          b.classList.remove('done'); b.removeAttribute('data-busy');
        }, 1500);
      }
    }, 110);
  }
  function close() { if (ov) { ov.classList.remove('open'); var pl = ov.querySelector('.share-petals'); if (pl) pl.classList.add('paused'); document.removeEventListener('keydown', onKey); trigger.focus(); } }
  function onKey(e) { if (e.key === 'Escape') close(); }
  function open() {
    if (!ov) {
      ov = document.createElement('div');
      ov.className = 'share-ov';
      document.body.appendChild(ov);
      ov.addEventListener('click', function (e) {
        var el = e.target;
        if (el === ov || el.closest('[data-close]')) return close();
        var mo = el.closest('[data-morph]');
        if (mo) { mo.setAttribute('data-s', String((+mo.getAttribute('data-s') + 1) % 3)); return; }
        if (el.closest('[data-native]')) {
          navigator.share({ title: 'YasVerse', text: L().text, url: URL_P }).then(function () { upload('share'); }, function () {});
        } else if (el.closest('[data-copy]')) {
          var inp = ov.querySelector('input'), done = function () { upload('copy'); };
          if (navigator.clipboard) navigator.clipboard.writeText(URL_P).then(done, function () { inp.select(); document.execCommand('copy'); done(); });
          else { inp.select(); document.execCommand('copy'); done(); }
        } else if (el.closest('.share-grid a')) {
          upload('share');
        }
      });
    }
    build();
    petals();
    shader();
    clearTimeout(skTimer);
    skTimer = setTimeout(function () { var pf = ov.querySelector('.share-prof'); if (pf) pf.classList.remove('is-loading'); }, 850);
    ov.classList.add('open');
    document.addEventListener('keydown', onKey);
    var f = ov.querySelector('a'); if (f) f.focus();
  }
  trigger.addEventListener('click', function (e) { e.preventDefault(); open(); });
  trigger.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
  });
})();


/* Portrait : Tilt Card (la photo s'incline avec le pointeur + reflet) et Breath Rings (anneaux qui respirent) */
(function () {
  'use strict';
  var frame = document.querySelector('.portrait-frame');
  var portrait = frame && frame.querySelector('.portrait');
  if (!frame || !portrait || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var rings = document.createElement('span');
  rings.className = 'portrait-breath';
  rings.setAttribute('aria-hidden', 'true');
  for (var k = 0; k < 4; k++) {
    var ring = document.createElement('i');
    ring.style.setProperty('--i', k);
    rings.appendChild(ring);
  }
  frame.insertBefore(rings, frame.firstChild);

  /* cible (inclinaison + position du reflet) et valeur lissée, appliquées via variables CSS */
  var tgt = { rx: 0, ry: 0 }, cur = { rx: 0, ry: 0 }, raf = 0;
  function loop() {
    cur.rx += (tgt.rx - cur.rx) * 0.22;
    cur.ry += (tgt.ry - cur.ry) * 0.22;
    frame.style.setProperty('--trx', cur.rx.toFixed(2) + 'deg');
    frame.style.setProperty('--try', cur.ry.toFixed(2) + 'deg');
    if (Math.abs(tgt.rx - cur.rx) + Math.abs(tgt.ry - cur.ry) > 0.02) raf = requestAnimationFrame(loop);
    else raf = 0;
  }
  function go() { if (!raf) raf = requestAnimationFrame(loop); }
  frame.addEventListener('pointermove', function (e) {
    var r = frame.getBoundingClientRect();
    var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    frame.classList.add('tilting');
    tgt.rx = (0.5 - py) * 18; tgt.ry = (px - 0.5) * 18;
    portrait.style.setProperty('--gx', (px * 100).toFixed(0) + '%');
    portrait.style.setProperty('--gy', (py * 100).toFixed(0) + '%');
    go();
  });
  function reset() { frame.classList.remove('tilting'); tgt.rx = 0; tgt.ry = 0; go(); }
  frame.addEventListener('pointerleave', reset);
  frame.addEventListener('pointercancel', reset);
  frame.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') reset(); });
})();

/* Pull Cord : un cordon à tirer vers le bas active / désactive les pétales de sakura */
(function () {
  'use strict';
  var header = document.querySelector('header');
  if (!header || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var KEY = 'yv-petals', root = document.documentElement;
  function load() { try { return localStorage.getItem(KEY) !== 'off'; } catch (e) { return true; } }
  function save(v) { try { localStorage.setItem(KEY, v ? 'on' : 'off'); } catch (e) {} }
  var on = load();

  var cord = document.createElement('div');
  cord.className = 'pullcord';
  cord.setAttribute('role', 'switch');
  cord.setAttribute('tabindex', '0');
  cord.innerHTML = '<span class="pc-line"></span><span class="pc-knob"></span>';
  header.appendChild(cord);
  var line = cord.querySelector('.pc-line'), knob = cord.querySelector('.pc-knob');

  function labels() {
    var en = root.lang === 'en';
    var txt = en ? 'Sakura petals: pull the cord to turn ' + (on ? 'off' : 'on')
                 : 'Pétales de sakura : tirez le cordon pour ' + (on ? 'désactiver' : 'activer');
    cord.setAttribute('aria-label', txt);
    cord.title = txt;
  }
  function render() {
    cord.setAttribute('aria-checked', String(on));
    root.classList.toggle('no-petals', !on);
    labels();
  }
  function toggle() { on = !on; save(on); render(); }

  var startY = null, pull = 0;
  function setPull(y) { pull = y; cord.style.setProperty('--pull', y + 'px'); }
  knob.addEventListener('pointerdown', function (e) {
    knob.setPointerCapture(e.pointerId);
    startY = e.clientY;
    cord.classList.add('pulling');
  });
  knob.addEventListener('pointermove', function (e) {
    if (startY !== null) setPull(Math.min(36, Math.max(0, e.clientY - startY)));
  });
  function release(cancel) {
    if (startY === null) return;
    var tap = pull < 4;                     /* simple clic ou toucher : on bascule aussi */
    if (!cancel && (pull > 18 || tap)) toggle();
    cord.classList.remove('pulling');
    setPull(0);
    startY = null;
  }
  knob.addEventListener('pointerup', function () { release(false); });
  knob.addEventListener('pointercancel', function () { release(true); });
  cord.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setPull(30);
      toggle();
      setTimeout(function () { setPull(0); }, 160);
    }
  });
  new MutationObserver(labels).observe(root, { attributes: true, attributeFilter: ['lang'] });
  render();
})();

/* Repel sur les grands titres (h1, h2) : chaque lettre s'écarte du curseur puis revient avec un ressort fluide */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var headings = Array.from(document.querySelectorAll('h1, h2'));
  if (!headings.length || reduced) {
    window.yvRepel = { unwrap: function () {}, build: function () {} };
    return;
  }

  var saved = new WeakMap();   /* élément -> tableau de ses childNodes originaux */
  var states = [];             /* { el, letters: [{ el, x, y, vx, vy, r, vr }], radius, maxPush, active } */
  var ptr = { x: -9999, y: -9999, active: false };
  var raf = 0, lastTime = 0;

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function buildChars(node) {
    var frag = document.createDocumentFragment();
    if (node.nodeType === 3) {
      var parts = node.nodeValue.split(/(\s+)/);
      parts.forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
          return;
        }
        var w = document.createElement('span');
        w.className = 'repel-w';
        w.setAttribute('aria-hidden', 'true');
        Array.from(part).forEach(function (ch) {
          var s = document.createElement('span');
          s.className = 'repel-ch';
          s.textContent = ch;
          w.appendChild(s);
        });
        frag.appendChild(w);
      });
    } else if (node.nodeType === 1) {
      if (node.tagName === 'BR') {
        frag.appendChild(node.cloneNode(false));
      } else {
        if (!saved.has(node)) saved.set(node, Array.from(node.childNodes));
        var inner = document.createDocumentFragment();
        saved.get(node).forEach(function (child) { inner.appendChild(buildChars(child)); });
        node.textContent = '';
        node.appendChild(inner);
        frag.appendChild(node);
      }
    }
    return frag;
  }

  function restoreNode(node) {
    if (node.nodeType !== 1 || node.tagName === 'BR') return;
    if (saved.has(node)) {
      var orig = saved.get(node);
      orig.forEach(restoreNode);
      node.textContent = '';
      orig.forEach(function (c) { node.appendChild(c); });
      saved.delete(node);
    }
  }

  function unwrap() {
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    headings.forEach(function (h) {
      if (!saved.has(h)) return;
      restoreNode(h);
      h.classList.remove('repel-on');
      h.removeAttribute('aria-label');
    });
    states = [];
  }

  function plainLabel(el) {
    var copy = el.cloneNode(true);
    copy.querySelectorAll('br').forEach(function (br) { br.replaceWith(' '); });
    return copy.textContent.replace(/\s+/g, ' ').trim();
  }

  function build() {
    unwrap();
    states = headings.map(function (h) {
      var label = plainLabel(h);
      var orig = Array.from(h.childNodes);
      saved.set(h, orig);
      var frag = document.createDocumentFragment();
      orig.forEach(function (child) { frag.appendChild(buildChars(child)); });
      h.textContent = '';
      h.appendChild(frag);
      h.classList.add('repel-on');
      if (label) h.setAttribute('aria-label', label);
      var fs = parseFloat(window.getComputedStyle(h).fontSize) || 56;
      var letters = Array.from(h.querySelectorAll('.repel-ch')).map(function (el) {
        return { el: el, x: 0, y: 0, vx: 0, vy: 0, r: 0, vr: 0 };
      });
      return {
        el: h,
        letters: letters,
        radius: clamp(fs * 2.05, 105, 165),
        maxPush: clamp(fs * 0.35, 18, 27)
      };
    });
    kick();
  }

  function step(now) {
    var dt = lastTime ? Math.min((now - lastTime) / 1000, 0.032) : 0.016;
    lastTime = now;
    var k = 240, damp = 20;
    var moving = false, anyNear = false;

    for (var i = 0; i < states.length; i++) {
      var st = states[i];
      var hr = st.el.getBoundingClientRect();
      var pad = st.radius + 48;
      var near = ptr.active &&
        ptr.x >= hr.left - pad && ptr.x <= hr.right + pad &&
        ptr.y >= hr.top - pad && ptr.y <= hr.bottom + pad;
      if (near) anyNear = true;
      var inView = hr.bottom > -pad && hr.top < window.innerHeight + pad;
      if (!near && !inView) continue;

      for (var j = 0; j < st.letters.length; j++) {
        var L = st.letters[j];
        var tx = 0, ty = 0, tr = 0;
        if (near) {
          var rect = L.el.getBoundingClientRect();
          var bx = rect.left + rect.width * 0.5 - L.x;
          var by = rect.top + rect.height * 0.5 - L.y;
          var dx = bx - ptr.x;
          var dy = by - ptr.y;
          var dist = Math.hypot(dx, dy);
          if (dist < st.radius) {
            if (dist < 0.5) { dx = 0; dy = -1; dist = 1; }
            var t = 1 - dist / st.radius;
            var force = t * t * (3 - 2 * t) * st.maxPush;
            tx = (dx / dist) * force;
            ty = (dy / dist) * force;
            tr = clamp((tx / st.maxPush) * 9 * (dy >= 0 ? 1 : -1), -9, 9);
          }
        }
        var ax = (tx - L.x) * k - L.vx * damp;
        var ay = (ty - L.y) * k - L.vy * damp;
        var ar = (tr - L.r) * k - L.vr * damp;
        L.vx += ax * dt; L.vy += ay * dt; L.vr += ar * dt;
        L.x += L.vx * dt; L.y += L.vy * dt; L.r += L.vr * dt;

        if (Math.abs(L.x) + Math.abs(L.y) + Math.abs(L.vx) + Math.abs(L.vy) + Math.abs(L.r) < 0.04 && tx === 0 && ty === 0) {
          if (L.x !== 0 || L.y !== 0 || L.r !== 0) {
            L.x = 0; L.y = 0; L.vx = 0; L.vy = 0; L.r = 0; L.vr = 0;
            L.el.style.transform = '';
          }
        } else {
          L.el.style.transform = 'translate3d(' + L.x.toFixed(2) + 'px,' + L.y.toFixed(2) + 'px,0) rotate(' + L.r.toFixed(2) + 'deg)';
          moving = true;
        }
      }
    }

    if (moving || anyNear) {
      raf = requestAnimationFrame(step);
    } else {
      raf = 0;
      lastTime = 0;
    }
  }

  function kick() {
    if (!raf && states.length) { lastTime = 0; raf = requestAnimationFrame(step); }
  }

  window.addEventListener('pointermove', function (e) {
    ptr.x = e.clientX; ptr.y = e.clientY; ptr.active = true;
    kick();
  }, { passive: true });
  window.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'mouse') { ptr.x = e.clientX; ptr.y = e.clientY; ptr.active = true; kick(); }
  }, { passive: true });
  function clearPtr() { ptr.active = false; ptr.x = -9999; ptr.y = -9999; kick(); }
  document.addEventListener('pointerleave', clearPtr);
  window.addEventListener('pointercancel', clearPtr);
  window.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') clearPtr(); });
  window.addEventListener('blur', clearPtr);
  window.addEventListener('resize', function () {
    states.forEach(function (st) {
      var fs = parseFloat(window.getComputedStyle(st.el).fontSize) || 56;
      st.radius = clamp(fs * 2.05, 105, 165);
      st.maxPush = clamp(fs * 0.35, 18, 27);
    });
  }, { passive: true });

  window.yvRepel = { unwrap: unwrap, build: build };
})();
