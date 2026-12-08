/* Janela Photo Booth da home. O HTML já vem pronto na página (funciona sem JS);
   aqui só liga troca de foto, bolinhas da janela, setas, teclado e gesto.
   Vermelha = esconde/mostra miniaturas · amarela = foto inteira/recortada · verde = tela cheia. */
(function () {
  var R = window.RETRATOS, roots = document.querySelectorAll('[data-pb]');
  if (!R || !roots.length) return;
  var UI = {
    pt: { r: ['Esconder miniaturas', 'Mostrar miniaturas'], y: ['Ver foto inteira', 'Ver foto recortada'], close: 'Fechar', full: 'Foto ampliada' },
    en: { r: ['Hide thumbnails', 'Show thumbnails'], y: ['See whole photo', 'See cropped photo'], close: 'Close', full: 'Enlarged photo' },
    es: { r: ['Ocultar miniaturas', 'Mostrar miniaturas'], y: ['Ver foto entera', 'Ver foto recortada'], close: 'Cerrar', full: 'Foto ampliada' }
  };
  var L = (document.documentElement.lang || 'pt').slice(0, 2); if (!UI[L]) L = 'pt';
  var t = UI[L], calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // tela cheia (verde): um <dialog> só para a página
  var full = document.createElement('dialog');
  full.className = 'pb-full'; full.setAttribute('aria-label', t.full);
  full.innerHTML = '<img alt=""><button type="button" aria-label="' + t.close + '"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13"/></svg></button>';
  document.body.appendChild(full);
  var fullImg = full.querySelector('img');
  full.querySelector('button').addEventListener('click', function () { full.close(); });
  full.addEventListener('click', function (e) { if (e.target === full) full.close(); });

  /* Recorte: rosto no centro horizontal e a 45% da altura (centro ótico). Pega o maior recorte que
     mantém o rosto nessa posição sem sair da foto; o rosto ocupa no mínimo MAIN/THUMB da largura. */
  var MAIN = 0.14, THUMB = 0.34, FYD = 0.45;
  function crop(el, r, box, minFace) {
    var bw = box.clientWidth, bh = box.clientHeight; if (!bw || !bh) return;
    // ajustes por foto (retratos.js): cy = altura do rosto na moldura; mf = rosto mínimo no visor (menor = menos zoom); by = limite de baixo do recorte
    var FY = r.cy || FYD; if (minFace === MAIN && r.mf) minFace = r.mf;
    var a = bw / bh, W = r.w, H = r.h, X = r.fx * W, Y = r.fy * H;
    var w = Math.min(2 * Math.min(X, W - X), a * Y / FY, a * ((r.by || 1) * H - Y) / (1 - FY), r.fw * W / minFace), h = w / a;
    var s = el.style;
    s.objectFit = 'fill'; s.right = s.bottom = 'auto';
    s.width = (W / w * 100) + '%'; s.height = (H / h * 100) + '%';
    s.left = (-(X - w / 2) / w * 100) + '%'; s.top = (-(Y - FY * h) / h * 100) + '%';
  }
  function clear(el) { var s = el.style; s.objectFit = s.width = s.height = s.left = s.top = s.right = s.bottom = ''; }

  roots.forEach(function (root) {
    var img = root.querySelector('.pb__img'), flash = root.querySelector('.pb__flash'), num = root.querySelector('.pb__n'),
        view = root.querySelector('.pb__view'), thumbs = [].slice.call(root.querySelectorAll('.pb__thumb')), i = 0;

    /* Correção da foto esticada: trocar src e recorte juntos fazia o navegador mostrar a foto antiga
       com as medidas da nova até a nova carregar. Agora decodifica antes e aplica tudo no mesmo quadro. */
    function paint(k) {
      var r = R[k], pre = new Image();
      thumbs.forEach(function (b, n) { b.setAttribute('aria-pressed', n === k); });
      num.textContent = (k + 1) + ' / ' + R.length;
      pre.src = r.src;
      function apply() {
        if (k !== i) return; // usuário já trocou de novo; ignora a foto antiga
        img.src = r.src; img.width = r.w; img.height = r.h; img.alt = r.alt[L];
        fit();
        if (!calm) { img.classList.remove('is-in'); void img.offsetWidth; img.classList.add('is-in'); }
      }
      (pre.decode ? pre.decode() : Promise.resolve()).then(apply, apply);
    }
    function go(k) {
      k = (k + R.length) % R.length; if (k === i) return; i = k;
      if (calm) return paint(k);
      flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go');
      setTimeout(function () { paint(k); }, 60); // troca no pico do flash
    }

    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.k) return go(+b.dataset.k);
      var a = b.dataset.a;
      if (a === 'prev') go(i - 1);
      else if (a === 'next') go(i + 1);
      else if (a === 'tray' || a === 'whole') {
        var on = root.classList.toggle(a === 'tray' ? 'no-tray' : 'is-whole'), lab = (a === 'tray' ? t.r : t.y)[on ? 1 : 0];
        b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', lab); b.title = lab;
        requestAnimationFrame(fitAll);
      } else if (a === 'full') {
        fullImg.src = R[i].src; fullImg.alt = R[i].alt[L];
        full.showModal ? full.showModal() : full.setAttribute('open', '');
      }
    });
    root.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { go(i + 1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { go(i - 1); e.preventDefault(); }
    });
    // recorta cada moldura com o rosto no centro (recalcula quando a moldura muda de tamanho)
    function fit() { if (root.classList.contains('is-whole')) { clear(img); return; } crop(img, R[i], view, MAIN); }
    function fitAll() { fit(); thumbs.forEach(function (b, n) { crop(b.firstElementChild, R[n], b, THUMB); }); }
    if (window.ResizeObserver) { var ro = new ResizeObserver(fitAll); ro.observe(view); thumbs.forEach(function (b) { ro.observe(b); }); }
    fitAll();

    var x0 = null; // deslizar no celular
    view.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
    view.addEventListener('pointerup', function (e) {
      if (x0 === null) return; var d = e.clientX - x0; x0 = null;
      if (Math.abs(d) > 40) go(i + (d < 0 ? 1 : -1));
    });
  });
  // pré-carrega as outras fotos depois que a página termina
  addEventListener('load', function () { R.slice(1).forEach(function (r) { new Image().src = r.src; }); });
})();
