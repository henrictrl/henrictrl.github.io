/* Retrato da abertura (dez 2026)
   .pf--pont → pontilhado fino 1px que se dissolve ponto a ponto no hover/toque (portfolio geral e design)
   .pf--foco → fundo desfoca e o retrato se aproxima (redação e marketing); só alterna a classe .on
   Mouse: hover. Toque/teclado: alterna. Respeita prefers-reduced-motion e troca de tema. */
(function () {
  'use strict';
  var RM = matchMedia('(prefers-reduced-motion: reduce)');
  var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

  /* tons 0..1 da foto no tamanho w×h (object-fit: cover), com contraste automático */
  function lum(img, w, h) {
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    var x = c.getContext('2d'), iw = img.naturalWidth, ih = img.naturalHeight, r = Math.max(w / iw, h / ih);
    x.drawImage(img, (w - iw * r) / 2, (h - ih * r) / 2, iw * r, ih * r);
    var d, n = w * h, L = new Float32Array(n), i, vis = 0;
    try { d = x.getImageData(0, 0, w, h).data; } catch (e) { return null; }
    c.width = c.height = 0;                              // libera memória (iOS tem teto de canvas)
    for (i = 0; i < n; i++) { L[i] = (d[i * 4] * .299 + d[i * 4 + 1] * .587 + d[i * 4 + 2] * .114) / 255; if (d[i * 4 + 3]) vis++; }
    if (vis < n * .5) return null;                       // foto não desenhou (decodificação/memória): evita quadro preto
    var s = Float32Array.from(L).sort(), lo = s[Math.floor(n * .01)], hi = s[Math.floor(n * .99)] || 1;
    if (hi - lo < .04) return null;                      // imagem chapada = leitura falhou
    for (i = 0; i < n; i++) L[i] = Math.min(1, Math.max(0, ((L[i] - lo) / (hi - lo || 1) - .5) * 1.15 + .5));
    return L;
  }
  /* Floyd–Steinberg 1 bit */
  function floyd(L, w, h) {
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      var i = y * w + x, o = L[i], v = o > .5 ? 1 : 0, e = (o - v) / 16; L[i] = v;
      if (x + 1 < w) L[i + 1] += e * 7;
      if (y + 1 < h) { if (x > 0) L[i + w - 1] += e * 3; L[i + w] += e * 5; if (x + 1 < w) L[i + w + 1] += e; }
    }
    return L;
  }
  function rgb(hex) { hex = hex.trim().replace('#', ''); if (hex.length === 3) hex = hex.replace(/./g, '$&$&'); var n = parseInt(hex, 16); return isNaN(n) ? null : [n >> 16 & 255, n >> 8 & 255, n & 255]; }

  function pont(fig) {
    var img = fig.querySelector('.pf-cor'), cv = fig.querySelector('.pf-tx'), ctx = cv.getContext('2d');
    var S = null, p = 0, to = 0, raf = 0;
    fig.classList.add('pf-wait');                       // esconde a foto até o pontilhado estar pronto
    setTimeout(function () { fig.classList.remove('pf-wait'); }, 2500);

    function colors() {                                 // claro = papel no modo diurno, tinta no noturno
      var cs = getComputedStyle(fig), a = rgb(cs.getPropertyValue('--white') || '#fff') || [255, 255, 255], b = rgb(cs.getPropertyValue('--ink') || '#111') || [17, 17, 17];
      var la = a[0] + a[1] + a[2], lb = b[0] + b[1] + b[2];
      return la >= lb ? { hi: a, lo: b } : { hi: b, lo: a };
    }
    var tries = 0;
    function fail() {                                   // sem pontilhado: mostra só a foto, nunca um quadro preto
      S = null; cv.style.visibility = 'hidden'; fig.classList.remove('pf-wait');
    }
    function setup() {
      if (!img.complete || !img.naturalWidth) return;
      var dpr = Math.min(devicePixelRatio || 1, 2), W = Math.round(cv.clientWidth * dpr), H = Math.round(cv.clientHeight * dpr);
      if (!W || !H) return;
      var s = Math.max(1, Math.round(dpr)), w = Math.ceil(W / s), h = Math.ceil(H / s), L = lum(img, w, h);
      if (!L) {                                         // 1ª falha: espera decodificar e tenta de novo; depois desiste
        if (tries++ < 2 && img.decode) img.decode().then(function () { setTimeout(setup, 60); }, fail);
        else fail();
        return;
      }
      tries = 0; cv.style.visibility = '';
      cv.width = W; cv.height = H;
      var B = floyd(L, w, h), cell = new Float32Array(w * h); for (var j = 0; j < cell.length; j++) cell[j] = Math.random();  // ordem de dissolução
      S = { W: W, H: H, s: s, w: w, B: B, cell: cell, img: ctx.createImageData(W, H), c: colors() };
      draw(); fig.classList.remove('pf-wait');
    }
    function draw() {
      if (!S) return;
      var o = S.img.data, e = ease(p), hi = S.c.hi, lo = S.c.lo, W = S.W, H = S.H, s = S.s, w = S.w;
      for (var y = 0; y < H; y++) {
        var row = Math.floor(y / s) * w;
        for (var x = 0, k = y * W * 4; x < W; x++, k += 4) {
          var j = row + Math.floor(x / s);
          if (S.cell[j] < e) { o[k + 3] = 0; continue; }   // ponto já dissolvido: mostra a foto
          var c = S.B[j] > .5 ? hi : lo; o[k] = c[0]; o[k + 1] = c[1]; o[k + 2] = c[2]; o[k + 3] = 255;
        }
      }
      ctx.putImageData(S.img, 0, 0);
    }
    function go(on) {
      to = on ? 1 : 0;
      if (RM.matches) { p = to; return draw(); }
      if (raf) return;
      var last = performance.now();
      var tick = function (now) {
        var dt = (now - last) / 750; last = now;
        p = to ? Math.min(1, p + dt) : Math.max(0, p - dt); draw();
        raf = p === to ? 0 : requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }
    img.addEventListener('load', function () { tries = 0; setup(); });   // inclui troca de recorte mobile ↔ desktop
    img.addEventListener('error', fail);
    if (img.complete) (img.decode ? img.decode().then(setup, setup) : setup());
    cv.addEventListener('contextlost', function () { S = null; });          // Chrome descarta canvas em aba inativa
    cv.addEventListener('contextrestored', setup);
    addEventListener('pageshow', function (e) { if (e.persisted) setup(); }); // volta pelo histórico (bfcache)
    var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(setup, 200); });
    new MutationObserver(function () { if (S) { S.c = colors(); draw(); } }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
    return go;
  }

  document.querySelectorAll('.pf').forEach(function (fig) {
    var go = fig.classList.contains('pf--pont') ? pont(fig) : null;
    var set = function (on) { fig.classList.toggle('on', on); fig.setAttribute('aria-pressed', String(on)); if (go) go(on); };
    var touch = matchMedia('(hover: none), (pointer: coarse)'), last = touch.matches ? 'touch' : 'mouse';
    fig.addEventListener('pointerdown', function (e) { last = e.pointerType || 'touch'; });
    fig.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && !touch.matches) set(true); });
    fig.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && !touch.matches) set(false); });
    // toque: o Safari do iPhone às vezes marca o clique como "mouse", então decide pelo último pointerdown
    fig.addEventListener('click', function () { if (last !== 'mouse' || touch.matches) set(!fig.classList.contains('on')); });
    fig.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); set(!fig.classList.contains('on')); } });

    // celular: ao rolar para baixo a foto ativa sozinha; de volta ao topo, retorna ao estado inicial
    if (touch.matches) {
      var ticking = false, state = null;
      var check = function () {
        ticking = false;
        var y = window.scrollY || document.documentElement.scrollTop, on = y > 24 ? true : y < 4 ? false : state;
        if (on !== null && on !== state) { state = on; set(on); }
      };
      addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(check); } }, { passive: true });
      fig.addEventListener('click', function () { state = fig.classList.contains('on'); });   // toque manual vira o estado atual
    }
  });
})();
