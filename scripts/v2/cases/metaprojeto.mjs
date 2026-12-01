/* Case Este portfólio (/projetos/portfolio/): apresentação viva página a página com vídeos reais,
   simuladores interativos de tipografia, cor dominante, mosaico justificado e recortes de carreira. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const D = {
  ...JSON.parse(fs.readFileSync(path.join(HERE, 'metaprojeto.json'), 'utf8')),
  ...JSON.parse(fs.readFileSync(path.join(HERE, 'metaprojeto-p2.json'), 'utf8'))
};
const CSS = fs.readFileSync(path.join(HERE, 'metaprojeto.css'), 'utf8').replace(/\n+/g, '');
const tx = (o, l) => typeof o === 'string' ? o : (o[l] || o.pt);
const PRE = { pt: '', en: '/en', es: '/es' };
const VDIR = '/assets/projetos/metaprojeto/video/';

const ICO_VID = '<svg class="i-pause" viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="2.5" width="3.2" height="11" rx="1" fill="currentColor"/><rect x="9.3" y="2.5" width="3.2" height="11" rx="1" fill="currentColor"/></svg><svg class="i-play" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.6l8.6 5.4-8.6 5.4z" fill="currentColor"/></svg>';

const vidFigure = ({ name, urlLabel, cap, l, esc, mob = false }) => `<figure class="mp-vid${mob ? ' mp-vid--mob' : ''}" data-case-vid data-reveal>
  <div class="mp-vid__box">
    <div class="mp-vid__bar"><span class="mp-vid__url">${esc(urlLabel)}</span><button class="mp-vid__btn" type="button" data-vid-btn aria-pressed="false" aria-label="${esc(tx(D.vidToggle, l))}">${ICO_VID}</button></div>
    <video src="${VDIR}${name}.mp4" poster="${VDIR}${name}-poster.webp" muted loop playsinline preload="metadata" width="${mob ? 390 : 1280}" height="${mob ? 844 : 800}"></video>
  </div>
  <figcaption class="mp-vid__cap">${esc(cap)}</figcaption>
</figure>`;

export default {
  cor: '#141413',
  ct: '#F5F4F0',
  c2: '#6F6F6F',
  head: () => `<style>${CSS}</style>`,
  cover: ({ l, esc }) => `<div class="mp-hero">
    <div class="mp-hero__stage">
      <div class="mp-hero__desk" data-case-vid aria-label="${esc(tx(D.hero.deskLabel, l))}">
        <video src="${VDIR}01-abertura-idiomas.mp4" poster="${VDIR}01-abertura-idiomas-poster.webp" autoplay muted loop playsinline preload="metadata" width="1280" height="800"></video>
      </div>
      <div class="mp-hero__mob" data-case-vid aria-label="${esc(tx(D.hero.mobLabel, l))}">
        <video src="${VDIR}06-mobile-experiencia.mp4" poster="${VDIR}06-mobile-experiencia-poster.webp" autoplay muted loop playsinline preload="metadata" width="390" height="844"></video>
      </div>
    </div>
  </div>`,
  extra: [
    {
      id: 'sistema',
      t: D.ch1.t,
      lead: D.ch1.lead,
      html: ({ l, esc }) => `<div class="mp-stack">
        <div class="mp-spec" data-reveal>
          <div class="mp-spec__top">
            <span>${esc(tx(D.ch1.specKicker, l))}</span>
            <label class="mp-spec__ctrl" for="mp-w"><span>${esc(tx(D.ch1.specWeight, l))}</span><b data-wght-out="mp-w">400</b><input id="mp-w" type="range" min="300" max="600" step="20" value="400" data-wght="#mp-sample"></label>
          </div>
          <p class="mp-spec__sample" id="mp-sample"><span class="dim">${esc(tx(D.ch1.specDim, l))}</span><span id="mp-sample-ink">${esc(tx(D.ch1.specInk, l))}</span></p>
          <div class="mp-spec__foot">
            <input class="mp-spec__in" type="text" placeholder="${esc(tx(D.ch1.specPh, l))}" aria-label="${esc(tx(D.ch1.specPh, l))}" data-specimen-input="#mp-sample-ink">
            <p class="mp-spec__note">${esc(tx(D.ch1.specNote, l))}</p>
          </div>
        </div>
        <div class="mp-split2">
          <div data-reveal>
            <h3 class="mp-sub">${esc(tx(D.ch1.tokTitle, l))}</h3>
            <div class="mp-toks">${D.ch1.tokens.map((tk) => `<button class="mp-tok" type="button" style="background:${tk.hex};color:${tk.on}" data-copy="${tk.hex}" data-copy-msg="${tk.hex} ${esc(tx(D.copied, l))}"><span class="mp-tok__n">${esc(tx(tk.n, l))}</span><span class="mp-tok__m"><b>${tk.hex}</b><span>${tk.var}</span></span></button>`).join('')}</div>
          </div>
          <div class="mp-sim" data-reveal>
            <div><h3 class="mp-sub">${esc(tx(D.ch1.simTitle, l))}</h3><p class="mp-p">${esc(tx(D.ch1.simDesc, l))}</p></div>
            <div class="mp-pills" data-mp-brand="mp-brand-stage">${D.ch1.brands.map((b, i) => `<button class="mp-pill" type="button" aria-pressed="${i === 0}" data-c="${b.c}" data-ct="${b.ct}" data-name="${esc(b.name)}" data-chap="${esc(tx(b.chap, l))}"><i style="background:${b.c}"></i><span>${esc(b.name)}</span></button>`).join('')}</div>
            <div class="mp-stage" id="mp-brand-stage">
              <div class="mp-stage__top">
                <div class="mp-stage__row"><b class="mp-stage__name" data-mp-name>${esc(D.ch1.brands[0].name)}</b><span class="mp-stage__codes"><span>${esc(tx(D.ch1.simDomLabel, l))}: <b data-mp-hex>${D.ch1.brands[0].c}</b></span><span>${esc(tx(D.ch1.simOnLabel, l))}: <b data-mp-on>${D.ch1.brands[0].ct}</b></span></span></div>
              </div>
              <div class="mp-stage__bar"><span>${esc(tx(D.ch1.simCurtain, l))}</span><span class="mp-stage__chip" data-mp-chap>${esc(tx(D.ch1.brands[0].chap, l))}</span></div>
            </div>
          </div>
        </div>
        ${vidFigure({ name: '01-abertura-idiomas', urlLabel: 'henrictrl.github.io · PT / EN / ES + 18h–6h', cap: tx(D.ch1.vidCap, l), l, esc })}
      </div>`
    },
    {
      id: 'inicio',
      t: D.ch2.t,
      lead: D.ch2.lead,
      html: ({ l, esc }) => `<div class="mp-stack">
        ${vidFigure({ name: '02-inicio-mosaico', urlLabel: 'henrictrl.github.io/ · Início', cap: tx(D.ch2.vidCap, l), l, esc })}
        <div class="mp-rowdemo" data-reveal>
          <div><h3 class="mp-sub">${esc(tx(D.ch2.rowTitle, l))}</h3><p class="mp-p">${esc(tx(D.ch2.rowDesc, l))}</p></div>
          <div class="mp-pills" data-mp-row="mp-jrow">${D.ch2.presets.map((pr, i) => `<button class="mp-pill" type="button" aria-pressed="${i === 0}" data-ars="${pr.ars}" data-lbs="${pr.lbs}">${esc(pr.label)}</button>`).join('')}</div>
          <div class="mp-jrow" id="mp-jrow">
            <div class="mp-jtile" data-mp-tile style="--ar:1.5"><img src="/assets/projetos/classic-tattoo/capa.webp" alt="Classic Tattoo" loading="lazy" decoding="async" width="1200" height="800"><b>3:2 (1.50)</b></div>
            <div class="mp-jtile" data-mp-tile style="--ar:0.75"><img src="/assets/projetos/optica-leopoldina/capa.webp" alt="Óptica Leopoldina" loading="lazy" decoding="async" width="1200" height="800"><b>3:4 (0.75)</b></div>
            <div class="mp-jtile" data-mp-tile style="--ar:1.5"><img src="/assets/projetos/basement/capa.webp" alt="Basement" loading="lazy" decoding="async" width="1200" height="800"><b>3:2 (1.50)</b></div>
          </div>
        </div>
        <div class="mp-cols3">${D.ch2.mechanics.map((m, i) => `<article class="mp-item" data-reveal><span class="mp-item__n">0${i + 1}</span><h3>${esc(tx(m.k, l))}</h3><p>${esc(tx(m.d, l))}</p></article>`).join('')}</div>
      </div>`
    },
    {
      id: 'conteudos',
      t: D.ch3.t,
      lead: D.ch3.lead,
      html: ({ l, esc }) => `<div class="mp-stack">
        ${vidFigure({ name: '03-conteudos-leitor', urlLabel: 'henrictrl.github.io/conteudos/ · 258 itens + leitor', cap: tx(D.ch3.vidCap, l), l, esc })}
        <div data-reveal>
          <h3 class="mp-sub">${esc(tx(D.ch3.algTitle, l))}</h3>
          <p class="mp-p">${esc(tx(D.ch3.algDesc, l))}</p>
          <div class="mp-cols3">${D.ch3.steps.map((s) => `<article class="mp-item"><span class="mp-item__n">${s.n}</span><h3>${esc(tx(s.t, l))}</h3><p>${esc(tx(s.d, l))}</p></article>`).join('')}</div>
        </div>
      </div>`
    },
    {
      id: 'cases',
      t: D.ch4.t,
      lead: D.ch4.lead,
      html: ({ l, esc, I }) => `<div class="mp-stack">
        ${vidFigure({ name: '04-cases-vivos', urlLabel: 'henrictrl.github.io/projetos/rino/ · Manual interativo', cap: tx(D.ch4.vidCap, l), l, esc })}
        <div class="mp-cases">${D.ch4.archetypes.map((a) => {
          const title = tx(a.t, l), href = `${PRE[l]}${a.href}`;
          return `<a class="mp-case" href="${href}" data-tr="${esc(title)}" data-c="${a.c}" data-ct="${a.ct}" data-reveal>
            <div>
              <div class="mp-case__top"><span class="mp-case__tag">${esc(tx(a.tag, l))}</span><i class="mp-case__dot" style="background:${a.c}"></i></div>
              <h3>${esc(title)}</h3>
              <p>${esc(tx(a.d, l))}</p>
            </div>
            <span class="mp-case__lk"><span>${esc(tx(D.openLive, l))}</span>${I.arrow}</span>
          </a>`;
        }).join('')}</div>
      </div>`
    },
    {
      id: 'experiencia',
      t: D.ch5.t,
      lead: D.ch5.lead,
      html: ({ l, esc }) => `<div class="mp-vduo">
        ${vidFigure({ name: '05-sobre-fisica', urlLabel: 'henrictrl.github.io/sobre/ · CV + física 2D', cap: tx(D.ch5.deskCap, l), l, esc })}
        ${vidFigure({ name: '06-mobile-experiencia', urlLabel: '390×844 · Dock móvel', cap: tx(D.ch5.mobCap, l), l, esc, mob: true })}
      </div>`
    },
    {
      id: 'arquitetura',
      t: D.ch6.t,
      lead: D.ch6.lead,
      html: ({ l, esc, I }) => `<div class="mp-stack">
        <div class="mp-edbox" data-reveal>
          <div><h3 class="mp-sub">${esc(tx(D.ch6.edTitle, l))}</h3><p class="mp-p">${esc(tx(D.ch6.edDesc, l))}</p></div>
          <div class="mp-pills" role="tablist" data-tabs>${D.ch6.editions.map((ed, i) => `<button class="mp-pill" type="button" role="tab" id="mp-tab-${ed.id}" aria-controls="mp-pan-${ed.id}" aria-selected="${i === 0}">${esc(tx(ed.tab, l))}</button>`).join('')}</div>
          ${D.ch6.editions.map((ed, i) => {
            const href = ed.url === '/' ? (PRE[l] + '/') : ed.url;
            return `<div class="mp-edpanel" role="tabpanel" id="mp-pan-${ed.id}" aria-labelledby="mp-tab-${ed.id}"${i ? ' hidden' : ''}>
              <div class="mp-edshot"><img src="${ed.img}" alt="${esc(tx(ed.tab, l))}" loading="lazy" decoding="async" width="1280" height="800"></div>
              <div class="mp-edmeta">
                <p class="mp-edstats">${esc(tx(ed.stats, l))}</p>
                <p class="mp-edrole">${esc(tx(ed.role, l))}</p>
                <div><a class="btn-ink" href="${href}" target="_blank" rel="noopener"><span>${esc(tx(D.openLive, l))}</span>${I.ext}</a></div>
              </div>
            </div>`;
          }).join('')}
        </div>
        <div data-reveal>
          <h3 class="mp-sub">${esc(tx(D.ch6.pipeTitle, l))}</h3>
          <div class="mp-pipe">${D.ch6.pipe.map((st) => `<article class="mp-pstep"><code>${esc(st.step)}</code><h4>${esc(tx(st.t, l))}</h4><p>${esc(tx(st.d, l))}</p></article>`).join('')}</div>
        </div>
      </div>`
    }
  ]
};
