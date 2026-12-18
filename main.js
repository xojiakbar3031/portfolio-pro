// Portfolio interaktivligi: preloader, aurora va 3D suyuq shar (WebGL), rang mavzulari,
// gorizontal galereya, kursor, uchqunlar, magnit tugmalar, agent terminali va forma.
(function () {
  'use strict';
  var doc = document.documentElement, body = document.body;
  doc.classList.add('js');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var mouse = { x: innerWidth / 2, y: innerHeight / 2, nx: 0.5, ny: 0.5 };
  addEventListener('pointermove', function (e) {
    mouse.x = e.clientX; mouse.y = e.clientY;
    mouse.nx = e.clientX / innerWidth; mouse.ny = e.clientY / innerHeight;
  }, { passive: true });
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  /* ---------- Themes (temporary picker until a colour is chosen) ---------- */
  var THEMES = [['silver', 'Monoxrom'], ['gold', 'Shampan'], ['emerald', 'Zumrad'], ['klein', 'Klein ko\'k'], ['sand', 'Terrakota'], ['red', 'Atirgul']];
  var TC = { a: [1, 1, 1], b: [.6, .6, .6], c: [.2, .2, .2] };
  function hex(v) { v = v.trim().replace('#', ''); return [0, 2, 4].map(function (i) { return parseInt(v.substr(i, 2), 16) / 255; }); }
  function setTheme(t) {
    doc.setAttribute('data-theme', t);
    var cs = getComputedStyle(doc);
    TC.a = hex(cs.getPropertyValue('--c1')); TC.b = hex(cs.getPropertyValue('--c2')); TC.c = hex(cs.getPropertyValue('--c3'));
    var m = document.querySelector('meta[name=theme-color]'); if (m) m.content = cs.getPropertyValue('--bg').trim();
    document.querySelectorAll('[data-theme-set]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.themeSet === t)); });
    var lbl = document.getElementById('themeName'); if (lbl) THEMES.forEach(function (x) { if (x[0] === t) lbl.textContent = x[1]; });
    try { localStorage.setItem('theme', t); } catch (e) {}
    if (window.__redraw) window.__redraw();
  }
  // one look now: light iOS with system blue (the theme picker is gone)
  setTheme('light');

  /* ---------- small WebGL helper ---------- */
  function glProgram(canvas, fs, opts) {
    var gl = canvas.getContext('webgl', opts);
    if (!gl) return null;
    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; }
    var v = sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'), f = sh(gl.FRAGMENT_SHADER, fs);
    if (!v || !f) return null;
    var pr = gl.createProgram(); gl.attachShader(pr, v); gl.attachShader(pr, f); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    return { gl: gl, u: function (n) { return gl.getUniformLocation(pr, n); } };
  }

  /* ---------- Background: red/ember aurora ---------- */
  (function aurora() {
    var c = document.getElementById('aurora');
    var P = c && glProgram(c, [
      'precision mediump float;',
      'uniform vec2 r;uniform float t;uniform vec2 m;uniform float s;uniform vec3 A;uniform vec3 B;uniform vec3 C;',
      'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
      'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}',
      'float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}',
      'void main(){',
      ' vec2 uv=gl_FragCoord.xy/r; vec2 p=uv; p.x*=r.x/r.y; float tt=t*.045;',
      ' vec2 q=vec2(fbm(p*1.4+vec2(0.,tt)),fbm(p*1.4+vec2(5.2,-tt))); q+=(m-.5)*.35;',
      ' float f=fbm(p*1.6+q*1.8+vec2(tt*.6,-tt*.3));',
      // iOS-like wallpaper: three soft colour fields drifting through a warped plane
      ' vec2 w=p+q*.55;',
      ' float b1=smoothstep(.95,.0,length(w-vec2(.25+.12*sin(tt*1.3),.85+.1*cos(tt))));',
      ' float b2=smoothstep(.9,.0,length(w-vec2(r.x/r.y*.85+.1*cos(tt*1.1),.35+.12*sin(tt*.9))));',
      ' float b3=smoothstep(.85,.0,length(w-vec2(r.x/r.y*.5+.15*sin(tt*.7),-.05+.1*cos(tt*1.2))));',
      ' vec3 bg=vec3(.953,.957,.972);',
      ' vec3 o=bg; o=mix(o,C,b1*.55); o=mix(o,B,b2*.5); o=mix(o,A,b3*.38);',
      ' o=mix(o,A,.07*smoothstep(.45,0.,length(uv-m)));',
      ' o*=.97+.03*f;',
      ' gl_FragColor=vec4(o,1.);}'
    ].join('\n'), { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!P) return;
    var gl = P.gl, uR = P.u('r'), uT = P.u('t'), uM = P.u('m'), uS = P.u('s'), uA = P.u('A'), uB = P.u('B'), uC = P.u('C');
    function size() { c.width = Math.max(1, Math.round(innerWidth * 0.5)); c.height = Math.max(1, Math.round(innerHeight * 0.5)); gl.viewport(0, 0, c.width, c.height); }
    size(); addEventListener('resize', size);
    doc.classList.add('has-gl');
    var mx = 0.5, my = 0.5, t0 = performance.now();
    function draw(now) {
      if (document.hidden) return;
      mx += (mouse.nx - mx) * 0.04; my += ((1 - mouse.ny) - my) * 0.04;
      gl.uniform2f(uR, c.width, c.height); gl.uniform1f(uT, reduced ? 20 : (now - t0) / 1000);
      gl.uniform2f(uM, mx, my); gl.uniform1f(uS, scrollY);
      gl.uniform3fv(uA, TC.a); gl.uniform3fv(uB, TC.b); gl.uniform3fv(uC, TC.c);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    var prevRedraw = window.__redraw; window.__redraw = function () { if (prevRedraw) prevRedraw(); if (reduced) draw(0); };
    if (reduced) { draw(0); addEventListener('scroll', function () { draw(0); }, { passive: true }); return; }
    (function loop(now) { draw(now); requestAnimationFrame(loop); })(t0);
  })();

  // light on the glass follows the pointer
  if (finePointer && !reduced) addEventListener('pointermove', function () { doc.style.setProperty('--lx', (mouse.nx * 100).toFixed(1) + '%'); }, { passive: true });

  /* ---------- Hero title: letters ---------- */
  var title = document.querySelector('.hero__title');
  function splitTitle() {
    title.classList.remove('go', 'done');
    title.querySelectorAll('.split').forEach(function (el, li) {
      var text = el.textContent;
      el.setAttribute('aria-label', text);
      el.innerHTML = '';
      var ci = 0;
      text.split(' ').forEach(function (wd, wi) {
        if (wi) { el.appendChild(document.createTextNode(' ')); ci++; }
        var w = document.createElement('span'); w.className = 'word'; w.setAttribute('aria-hidden', 'true');
        Array.prototype.forEach.call(wd, function (ch) {
          var s = document.createElement('span'); s.className = 'char';
          s.style.setProperty('--ci', ci); s.style.setProperty('--li', li);
          if (el.classList.contains('grad')) s.style.backgroundPosition = (ci / Math.max(1, text.length - 1) * 100) + '% 0';
          s.textContent = ch; w.appendChild(s); ci++;
        });
        el.appendChild(w);
      });
    });
  }
  function playTitle() {
    requestAnimationFrame(function () { requestAnimationFrame(function () { title.classList.add('go'); }); });
    setTimeout(function () { title.classList.add('done'); }, 1900);
  }
  window.__splitTitle = function () { splitTitle(); playTitle(); };

  /* ---------- About: words light up on scroll ---------- */
  var words = [];
  window.__splitBig = function () {
    var el = document.getElementById('bigText');
    var text = el.textContent.trim();
    var hl = /^(AI|ИИ-?агентов|агент|agents?|Angren|Ангрен|Angrendanman\.?|Ангрена\.?)/i;
    el.innerHTML = text.split(/\s+/).map(function (w) { return '<span class="w' + (hl.test(w) ? ' hl' : '') + '">' + w + '</span>'; }).join(' ');
    words = Array.prototype.slice.call(el.querySelectorAll('.w'));
    onScroll();
  };

  /* ---------- Reveal (+ scramble on headings) ---------- */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target; el.classList.add('in'); io.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.reveal').forEach(function (el) {
    var sib = Array.prototype.indexOf.call(el.parentElement.children, el);
    if (el.closest('.services, .process, .timeline')) el.style.setProperty('--d', (sib % 4) * 0.09 + 's');
    io.observe(el);
  });
  /* ---------- Horizontal gallery ---------- */
  var hs = document.getElementById('hs'), track = document.getElementById('hsTrack');
  var hsNow = document.getElementById('hsNow'), hsBar = document.getElementById('hsBar');
  var panels = Array.prototype.slice.call(track.children);
  var hsDist = 0, hsX = 0, hsTarget = 0, hsOn = false;
  function sizeHS() {
    hsOn = innerWidth > 900 && !reduced;
    if (!hsOn) { hs.style.height = ''; track.style.transform = ''; return; }
    hsDist = Math.max(0, track.scrollWidth - doc.clientWidth);
    hs.style.height = (innerHeight + hsDist) + 'px';
  }
  sizeHS(); addEventListener('resize', sizeHS); addEventListener('load', sizeHS);

  /* ---------- Scroll-driven bits ---------- */
  var prog = document.getElementById('progress'), nav = document.getElementById('nav');
  var lastY = scrollY, vel = 0;
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav__links a'));
  var secs = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var tl = document.querySelector('.timeline');
  function onScroll() {
    var y = scrollY, max = doc.scrollHeight - innerHeight;
    prog.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
    if (!body.classList.contains('menu-open')) nav.classList.toggle('is-hidden', y > lastY && y > 300);
    vel += (y - lastY); lastY = y;
    var cur = -1;
    secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < innerHeight * 0.45) cur = i; });
    links.forEach(function (a, i) { a.classList.toggle('is-active', i === cur); });
    if (words.length) {
      var r = words[0].parentElement.getBoundingClientRect();
      var p = (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35);
      var n = reduced ? words.length : Math.round(clamp(p, 0, 1) * words.length);
      words.forEach(function (w, i) { w.classList.toggle('lit', i < n); });
    }
    if (tl) { var tr = tl.getBoundingClientRect(); tl.style.setProperty('--tl', clamp((innerHeight * 0.7 - tr.top) / tr.height, 0, 1).toFixed(3)); }
    if (hsOn) {
      var hr = hs.getBoundingClientRect();
      var hp = clamp(-hr.top / Math.max(1, hs.offsetHeight - innerHeight), 0, 1);
      hsTarget = hp * hsDist;
      hsBar.style.transform = 'scaleX(' + hp + ')';
      hsNow.textContent = '0' + Math.min(panels.length, 1 + Math.round(hp * (panels.length - 1)));
    }
  }
  addEventListener('scroll', onScroll, { passive: true });

  /* ---------- One frame loop: smoothing, skew, cursor, peek ---------- */
  var marquee = document.querySelector('.marquee'), skew = 0;
  var cur = document.getElementById('cursor'), dot = cur.querySelector('.cursor__dot'), ring = cur.querySelector('.cursor__ring');
  var rx = mouse.x, ry = mouse.y;
  var peek = null, px = 0, py = 0, pOn = false;
  var useCursor = finePointer && !reduced;
  if (useCursor) doc.classList.add('has-cursor');
  function frame(now) {
    vel *= 0.85;
    skew += (clamp(vel * -0.12, -7, 7) - skew) * 0.12;
    marquee.style.setProperty('--skew', skew.toFixed(2) + 'deg');
    if (hsOn) {
      hsX += (hsTarget - hsX) * 0.1;
      track.style.transform = 'translate3d(' + (-hsX).toFixed(1) + 'px,0,0)';
      var vw = innerWidth;
      for (var i = 0; i < panels.length; i++) {
        var pnl = panels[i], r = pnl.getBoundingClientRect();
        pnl.style.setProperty('--sk', (clamp((hsTarget - hsX) * -0.02, -5, 5)).toFixed(2) + 'deg');
        var img = pnl.querySelector('.panel__img img');
        if (img && r.right > 0 && r.left < vw) img.style.setProperty('--px', ((r.left + r.width / 2 - vw / 2) / vw * -60 - r.width * 0.09).toFixed(1) + 'px');
      }
    }
    if (useCursor) {
      rx += (mouse.x - rx) * 0.18; ry += (mouse.y - ry) * 0.18;
      dot.style.transform = 'translate(' + mouse.x + 'px,' + mouse.y + 'px)';
      ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
      if (peek) {
        var ox = px; px += (mouse.x - px) * 0.14; py += (mouse.y - py) * 0.14;
        var rot = clamp((px - ox) * 0.6, -12, 12);
        peek.style.transform = 'translate(' + (px - 160) + 'px,' + (py - 100) + 'px) rotate(' + rot.toFixed(1) + 'deg) scale(' + (pOn ? 1 : 0.6) + ')';
      }
    }
    requestAnimationFrame(frame);
  }

  /* ---------- Mobile menu ---------- */
  var burger = document.getElementById('burger'), sheet = document.getElementById('sheet');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', String(open));
    sheet.hidden = !open;
    body.classList.toggle('menu-open', open);
    body.style.overflow = open ? 'hidden' : '';
    if (open) nav.classList.remove('is-hidden');
  }
  burger.addEventListener('click', function () { setMenu(sheet.hidden); });
  sheet.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sheet.hidden) setMenu(false); });

  /* ---------- Pointer effects ---------- */
  if (useCursor) {
    document.addEventListener('pointerover', function (e) {
      var view = e.target.closest('[data-cursor]');
      var hov = e.target.closest('a, button, input, textarea');
      cur.classList.toggle('is-view', !!view);
      cur.classList.toggle('is-hover', !view && !!hov);
    });
    document.addEventListener('pointerleave', function () { cur.style.opacity = 0; });
    document.addEventListener('pointerenter', function () { cur.style.opacity = 1; });

    document.querySelectorAll('.magnetic').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.setProperty('--mx', ((e.clientX - r.left - r.width / 2) * 0.25).toFixed(1) + 'px');
        b.style.setProperty('--my', ((e.clientY - r.top - r.height / 2) * 0.35).toFixed(1) + 'px');
      });
      b.addEventListener('pointerleave', function () { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px'); });
    });
    document.querySelectorAll('.spot').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty('--x', (e.clientX - r.left) + 'px'); el.style.setProperty('--y', (e.clientY - r.top) + 'px');
      });
    });
    document.querySelectorAll('[data-tilt]').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = 'perspective(1100px) rotateY(' + (x * 9).toFixed(2) + 'deg) rotateX(' + (-y * 9).toFixed(2) + 'deg)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });

    // floating preview over the project index
    peek = document.createElement('div'); peek.className = 'peek'; peek.setAttribute('aria-hidden', 'true');
    var pimg = document.createElement('img'); pimg.alt = ''; peek.appendChild(pimg); body.appendChild(peek);
    document.querySelectorAll('#idx a').forEach(function (a) {
      new Image().src = a.dataset.img;
      a.addEventListener('pointerenter', function () { pimg.src = a.dataset.img; pOn = true; peek.classList.add('on'); px = mouse.x; py = mouse.y; });
      a.addEventListener('pointerleave', function () { pOn = false; peek.classList.remove('on'); });
    });

    // footer letters lift towards the pointer
    var fw = document.getElementById('footWord');
    fw.innerHTML = fw.textContent.split('').map(function (ch) { return '<span class="fl">' + ch + '</span>'; }).join('');
    var fls = Array.prototype.slice.call(fw.children);
    addEventListener('pointermove', function () {
      var r = fw.getBoundingClientRect();
      if (r.top > innerHeight || r.bottom < 0) return;
      var vy = Math.abs(mouse.y - (r.top + r.height / 2)) < r.height * 1.6;
      fls.forEach(function (s) {
        var b = s.getBoundingClientRect(), d = Math.abs(mouse.x - (b.left + b.width / 2));
        s.style.setProperty('--ly', vy ? (-Math.max(0, 1 - d / 260) * 0.22 * r.height).toFixed(1) + 'px' : '0px');
      });
    }, { passive: true });
  }

  // click sparks
  if (!reduced) addEventListener('pointerdown', function (e) {
    for (var i = 0; i < 9; i++) {
      var s = document.createElement('i'); s.className = 'spark';
      s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px';
      s.style.setProperty('--a', (i * 40 + Math.random() * 20) + 'deg');
      body.appendChild(s); setTimeout(s.remove.bind(s), 650);
    }
  }, { passive: true });

  /* ---------- Count-up ---------- */
  var cio = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      cio.unobserve(e.target);
      var el = e.target, to = +el.dataset.count, t0 = performance.now();
      if (reduced) { el.textContent = to; return; }
      (function step(now) {
        var k = Math.min(1, (now - t0) / 1400);
        el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    });
  }, { threshold: 0.6 });

  /* ---------- Voice agent: scroll-driven story ---------- */
  var story = document.getElementById('story');
  var renderStory = (function () {
    var term = document.getElementById('term'), wave = document.getElementById('wave'), list = document.getElementById('toolsList');
    var steps = Array.prototype.slice.call(document.querySelectorAll('#steps li'));
    for (var i = 0; i < 48; i++) wave.appendChild(document.createElement('i'));
    var bars = wave.children, waveOn = 0;
    (function waveLoop(now) {
      for (var j = 0; j < bars.length; j++) {
        var v = waveOn ? 0.3 + 0.62 * Math.abs(Math.sin(now / 140 + j * 0.55) * Math.sin(now / 410 + j * 0.21)) : 0.07 + 0.04 * Math.sin(now / 600 + j);
        bars[j].style.height = (v * 100).toFixed(1) + '%';
      }
      if (!reduced) requestAnimationFrame(waveLoop);
    })(0);
    var YOU = 'ovozni 25 ga tushir va kalkulyatorni och';
    var TOOLS = [['ovoz_balandligi', "Ovoz 25% ga o'rnatildi"], ['dastur_ochish', 'Ochildi: kalkulyator']];
    var AGENT = 'Ovoz 25 foizga tushirildi, kalkulyator ochildi.';
    function esc(t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
    function ln(cls, label, txt, caret) { return '<div class="ln"><span class="' + cls + '">' + label + '</span><span style="color:var(--ink)">' + esc(txt || '') + '</span>' + (caret ? '<span class="caret"></span>' : '') + '</div>'; }
    var last = '';
    return function (p) {
      var st = Math.min(3, Math.floor(p * 4)), k = clamp(p * 4 - st, 0, 1);
      steps.forEach(function (li, i) { li.classList.toggle('on', i === st); li.classList.toggle('done', i < st); li.style.setProperty('--sp', i < st ? 1 : i === st ? k.toFixed(3) : 0); });
      var h = ln('ok', 'TAYYOR.  [F10] ni bosib turib buyruq bering.', '') + ln('tool', 'Whisper: whisper-small-uz · AI miya: Groq → Gemini', '');
      h += ln('p', '[*] tinglayapman' + '...'.slice(0, 1 + Math.floor((st === 0 ? k : 1) * 2.99)), '', st === 0);
      var tool = null;
      if (st >= 1) h += ln('you', '[SIZ] ', st === 1 ? YOU.slice(0, Math.round(YOU.length * Math.min(1, k * 1.25))) : YOU, st === 1);
      if (st >= 2) {
        var n = st === 2 ? Math.min(2, Math.floor(k * 2.6)) : 2;
        if (st === 2 && n === 0) h += ln('tool', '  ...vosita tanlanmoqda', '');
        for (var t = 0; t < n; t++) h += ln('tool', '  -> ' + TOOLS[t][0] + ': ' + TOOLS[t][1], '');
        if (st === 2) tool = TOOLS[Math.max(0, n - 1)][0];
      }
      if (st === 3) h += ln('agent', '[AGENT] ', AGENT.slice(0, Math.round(AGENT.length * Math.min(1, k * 1.3))), k < 0.77);
      waveOn = st === 0 || st === 3;
      if (h !== last) { term.innerHTML = h; last = h; }
      Array.prototype.forEach.call(list.children, function (li) { li.classList.toggle('on', li.dataset.tool === tool); });
    };
  })();

  /* ---------- Zoom portrait, stacked services, drawn path ---------- */
  var zoom = document.querySelector('.zoom'), zf = document.getElementById('zoomFrame');
  var svcs = Array.prototype.slice.call(document.querySelectorAll('#services .svc'));
  var proc = document.getElementById('proc'), pLine = document.getElementById('procLine'), pBase = document.getElementById('procBase'), pHead = document.getElementById('procHead');
  var pItems = Array.prototype.slice.call(proc.querySelectorAll('li')), pLen = 0, pStops = [];
  function buildPath() {
    var box = proc.getBoundingClientRect();
    var pts = pItems.map(function (li) { var r = li.querySelector('span').getBoundingClientRect(); return [r.left + r.width / 2 - box.left, r.top + r.height / 2 - box.top]; });
    var d = 'M' + pts[0][0] + ' ' + (pts[0][1] - 90) + ' L' + pts[0][0] + ' ' + pts[0][1], segs = [d];
    for (var i = 1; i < pts.length; i++) {
      var a = pts[i - 1], b = pts[i], dy = b[1] - a[1];
      segs.push(' C' + a[0] + ' ' + (a[1] + dy * 0.6) + ' ' + b[0] + ' ' + (b[1] - dy * 0.6) + ' ' + b[0] + ' ' + b[1]);
    }
    var full = segs.join('') + ' L' + pts[pts.length - 1][0] + ' ' + (pts[pts.length - 1][1] + 90);
    pLine.setAttribute('d', full); pBase.setAttribute('d', full);
    pLen = pLine.getTotalLength();
    pStops = []; var acc = '';
    var tmp = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    proc.querySelector('svg').appendChild(tmp);
    for (var j = 0; j < pts.length; j++) { acc += segs[j]; tmp.setAttribute('d', acc); pStops.push(tmp.getTotalLength()); }
    tmp.remove();
    pLine.style.strokeDasharray = pLen; 
  }
  buildPath(); addEventListener('resize', buildPath); addEventListener('load', buildPath);
  if (document.fonts) document.fonts.ready.then(buildPath);

  function scrollScenes() {
    var vh = innerHeight;
    // agent story
    var sr = story.getBoundingClientRect();
    var P = reduced ? 1 : clamp(-sr.top / Math.max(1, story.offsetHeight - vh), 0, 1);
    var ip = clamp(P / 0.2, 0, 1), ie = 1 - Math.pow(1 - ip, 3);
    var pin = document.getElementById('storyPin'), app = document.getElementById('app');
    var cx = pin.clientWidth / 2 - (app.offsetLeft + app.offsetWidth / 2);
    var cy = pin.clientHeight / 2 - (app.offsetTop + app.offsetHeight / 2) + pin.clientHeight * 0.27;
    app.style.setProperty('--ax', ((1 - ie) * cx).toFixed(1) + 'px');
    app.style.setProperty('--ay', ((1 - ie) * cy).toFixed(1) + 'px');
    app.style.setProperty('--as', (0.36 + 0.64 * ie).toFixed(4));
    pin.style.setProperty('--io', clamp(1 - ie * 1.6, 0, 1).toFixed(3));
    pin.style.setProperty('--is', (1 - ie * 0.12).toFixed(4));
    pin.style.setProperty('--so', clamp((ip - 0.6) / 0.4, 0, 1).toFixed(3));
    renderStory(clamp((P - 0.22) / 0.78, 0, 0.999));
    // zoom portrait
    var zr = zoom.getBoundingClientRect(), zp = reduced ? 1 : clamp(-zr.top / Math.max(1, zoom.offsetHeight - vh), 0, 1);
    var e = zp < 0.75 ? 1 - Math.pow(1 - zp / 0.75, 3) : 1;
    var mob = innerWidth <= 900;
    zf.style.setProperty('--t', ((mob ? 26 : 24) * (1 - e)).toFixed(2) + '%');
    zf.style.setProperty('--s', ((mob ? 20 : 37) * (1 - e)).toFixed(2) + '%');
    zf.style.setProperty('--rad', (26 * (1 - e)).toFixed(1) + 'px');
    zf.style.setProperty('--zs', (1.3 - 0.3 * e).toFixed(3));
    zoom.style.setProperty('--wx', (e * 40).toFixed(2));
    zoom.style.setProperty('--wo', (1 - e * 1.4).toFixed(3));
    zoom.style.setProperty('--co', clamp((zp - 0.72) / 0.2, 0, 1).toFixed(3));
    // stacked service cards: each shrinks and dims as the next one covers it
    for (var i = 0; i < svcs.length - 1; i++) {
      var a = svcs[i].getBoundingClientRect(), b = svcs[i + 1].getBoundingClientRect();
      var cover = clamp(1 - (b.top - a.top) / Math.max(1, a.height), 0, 1);
      var depth = cover;
      for (var j = i + 2; j < svcs.length; j++) { var c = svcs[j].getBoundingClientRect(); depth += clamp(1 - (c.top - a.top) / Math.max(1, a.height + 22 * (j - i)), 0, 1); }
      svcs[i].style.setProperty('--sc', (1 - depth * 0.05).toFixed(4));
      svcs[i].style.setProperty('--br', (1 - depth * 0.28).toFixed(3));
    }
    // drawn process path
    if (pLen) {
      var pr = proc.getBoundingClientRect();
      var pp = reduced ? 1 : clamp((vh * 0.62 - pr.top + 90) / (pr.height + 90), 0, 1);
      var L = pp * pLen;
      pLine.style.strokeDashoffset = (pLen - L).toFixed(1);
      var pt = pLine.getPointAtLength(L);
      pHead.setAttribute('cx', pt.x); pHead.setAttribute('cy', pt.y);
      proc.classList.toggle('drawing', pp > 0 && pp < 1);
      pItems.forEach(function (li, k2) { li.classList.toggle('lit', L >= pStops[k2] - 2); });
    }
  }
  addEventListener('scroll', scrollScenes, { passive: true });
  addEventListener('resize', scrollScenes);

  /* ---------- Contact form (FormSubmit AJAX) ---------- */
  (function form() {
    var f = document.getElementById('form'), st = document.getElementById('formStatus');
    if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = 0;
      f.querySelectorAll('[required]').forEach(function (el) {
        var ok = el.value.trim().length >= (+el.getAttribute('minlength') || 1);
        el.parentElement.classList.toggle('err', !ok); if (!ok && !bad++) el.focus();
      });
      var tr = window.__t || function (k, d) { return d; };
      if (bad) { st.className = 'form__status bad'; st.textContent = tr('formErr', "Iltimos, barcha maydonlarni to'ldiring."); return; }
      st.className = 'form__status'; st.textContent = tr('formSending', 'Yuborilmoqda...');
      fetch(f.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(f) })
        .then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function () { f.reset(); st.className = 'form__status ok'; st.textContent = tr('formOk', 'Xabaringiz yetib keldi. Bir kun ichida javob beraman.'); })
        .catch(function () { st.className = 'form__status bad'; st.textContent = tr('formFail', 'Yuborilmadi. Telegram orqali yozing: @FEL1X333'); });
    });
  })();

  /* ---------- Preloader, then start ---------- */
  splitTitle();
  window.__splitBig();
  scrollScenes();
  requestAnimationFrame(frame);
  function start() {
    document.querySelectorAll('[data-count]').forEach(function (el) { el.textContent = '0'; cio.observe(el); });
    playTitle(); onScroll(); scrollScenes();
  }
  var loader = document.getElementById('loader');
  if (reduced || !loader) { if (loader) loader.remove(); start(); return; }
  body.classList.add('is-loading');
  var seen = false; try { seen = sessionStorage.getItem('seen') === '1'; sessionStorage.setItem('seen', '1'); } catch (e) {}
  var dur = seen ? 700 : 1900, t0 = performance.now(), loaded = document.readyState === 'complete';
  addEventListener('load', function () { loaded = true; });
  var num = document.getElementById('loaderNum'), bar = document.getElementById('loaderBar');
  var ln = document.getElementById('loaderName');
  ln.innerHTML = ln.textContent.split('').map(function (ch, i) { return '<span class="ll" style="--i:' + i + '">' + ch + '</span>'; }).join('');
  (function tick(now) {
    var k = clamp((now - t0) / dur, 0, loaded || now - t0 > 4000 ? 1 : 0.92);
    var e = 1 - Math.pow(1 - k, 3);
    num.textContent = Math.round(e * 100); bar.style.transform = 'scaleX(' + e + ')';
    if (k < 1) return requestAnimationFrame(tick);
    setTimeout(function () {
      loader.classList.add('out'); body.classList.remove('is-loading');
      setTimeout(start, 350);
      setTimeout(function () { loader.remove(); sizeHS(); }, 1200);
    }, 180);
  })(t0);
})();
