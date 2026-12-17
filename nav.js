/*
 * nav.js — menu de navegação compartilhado dos dashboards de rankings (PGI/PLAN - UFF)
 *
 * Uso: em cada dashboard, antes de </body>:
 *   <script src="nav.js" defer></script>
 *
 * Para incluir/renomear um ranking, edite apenas a lista GROUPS abaixo.
 * O menu é autônomo: não depende de Bootstrap JS nem de Font Awesome.
 */
(function () {
  'use strict';

  const HOME = { href: 'index.html', name: 'Página inicial' };

  // Agrupado por tema; cores iguais às do index.html
  const GROUPS = [
    {
      title: 'Rankings gerais',
      items: [
        { href: 'the.html', name: 'THE World', color: '#8B0000' },
        { href: 'qs.html', name: 'QS World', color: '#1e40af' },
        { href: 'usnews.html', name: 'US News', color: '#0e7490' },
        { href: 'cwur.html', name: 'CWUR', color: '#dc2626' },
        { href: 'rur.html', name: 'RUR', color: '#2563eb' }
      ]
    },
    {
      title: 'Sustentabilidade',
      items: [
        { href: 'the_impact_rankings.html', name: 'THE Impact', color: '#7c3aed' },
        { href: 'qs_sus.html', name: 'QS Sustainability', color: '#166534' },
        { href: 'greenmetric.html', name: 'UI GreenMetric', color: '#0d6b3a' }
      ]
    },
    {
      title: 'Produção científica e web',
      items: [
        { href: 'cwts.html', name: 'CWTS Leiden', color: '#000080' },
        { href: 'scimago.html', name: 'SCImago', color: '#6d28d9' },
        { href: 'webometrics.html', name: 'Webometrics', color: '#0c7d3e' }
      ]
    },
    {
      title: 'Nacional',
      items: [
        { href: 'folha.html', name: 'RUF (Folha)', color: '#059669' }
      ]
    }
  ];

  const ICON_MENU = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/></svg>';
  const ICON_CLOSE = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/></svg>';
  const ICON_HOME = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M3 11.5L12 4l9 7.5M5.5 9.5V20h5v-5.5h3V20h5V9.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';

  const CSS = `
  .rk-nav-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;
    font-family:inherit;font-weight:600;line-height:1;cursor:pointer;
    transition:background .2s ease,transform .2s ease,box-shadow .2s ease,opacity .25s ease}
  .rk-nav-btn:focus-visible,.rk-nav-drawer a:focus-visible,.rk-nav-close:focus-visible{outline:3px solid #fbbf24;outline-offset:2px}

  /* botão dentro do cabeçalho colorido */
  .rk-nav-btn--header{font-size:.85rem;padding:9px 14px;margin:0 14px 0 0;vertical-align:middle;position:relative;top:-3px;
    color:#fff;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.35);border-radius:50px}
  .rk-nav-btn--header:hover{background:rgba(255,255,255,.28)}

  /* botão flutuante: aparece quando o cabeçalho sai da tela */
  .rk-nav-btn--float{position:fixed;top:14px;left:14px;z-index:2000;font-size:.82rem;padding:10px 15px;
    color:#1f2937;background:#fff;border:1px solid rgba(0,0,0,.08);border-radius:50px;
    box-shadow:0 6px 18px rgba(0,0,0,.14);opacity:0;pointer-events:none;transform:translateY(-8px)}
  .rk-nav-btn--float.rk-show{opacity:1;pointer-events:auto;transform:none}
  .rk-nav-btn--float:hover{box-shadow:0 8px 24px rgba(0,0,0,.2)}

  .rk-nav-overlay{position:fixed;inset:0;z-index:2001;background:rgba(15,23,42,.45);
    opacity:0;visibility:hidden;transition:opacity .25s ease,visibility .25s ease}
  .rk-nav-drawer{position:fixed;top:0;left:0;bottom:0;z-index:2002;width:300px;max-width:86vw;
    background:#fff;box-shadow:8px 0 30px rgba(0,0,0,.18);display:flex;flex-direction:column;
    font-family:'Inter','Plus Jakarta Sans',system-ui,sans-serif;color:#1f2937;
    transform:translateX(-100%);visibility:hidden;transition:transform .3s cubic-bezier(.165,.84,.44,1),visibility .3s}
  .rk-nav-open .rk-nav-overlay{opacity:1;visibility:visible}
  .rk-nav-open .rk-nav-drawer{transform:none;visibility:visible}

  .rk-nav-head{display:flex;align-items:center;justify-content:space-between;padding:18px 18px 14px;
    border-bottom:1px solid #eef0f3}
  .rk-nav-head strong{font-size:1rem;font-weight:700;color:rgb(0,91,170)}
  .rk-nav-close{display:inline-flex;border:none;background:#f3f4f6;color:#374151;border-radius:50%;
    width:34px;height:34px;align-items:center;justify-content:center;cursor:pointer}
  .rk-nav-close:hover{background:#e5e7eb}

  .rk-nav-body{overflow-y:auto;padding:10px 10px 24px;flex:1}
  .rk-nav-home{display:flex;align-items:center;gap:10px;margin:4px 0 6px;padding:11px 12px;border-radius:10px;
    font-weight:700;font-size:.92rem;color:rgb(0,91,170);background:#f0f6fc;text-decoration:none}
  .rk-nav-home:hover{background:#e1eefa}
  .rk-nav-group{margin-top:14px}
  .rk-nav-group h3{font-size:.68rem;font-weight:700;letter-spacing:1.3px;text-transform:uppercase;
    color:#9ca3af;margin:0 0 4px 12px}
  .rk-nav-drawer ul{list-style:none;margin:0;padding:0}
  .rk-nav-link{display:flex;align-items:center;gap:11px;padding:9px 12px;border-radius:9px;
    font-size:.92rem;font-weight:500;color:#374151;text-decoration:none;border-left:3px solid transparent}
  .rk-nav-link:hover{background:#f6f8fb;color:#111827}
  .rk-nav-dot{width:9px;height:9px;border-radius:50%;flex-shrink:0}
  .rk-nav-link[aria-current="page"]{font-weight:700;color:var(--rk-c);background:#f6f8fb;border-left-color:var(--rk-c)}
  .rk-nav-link[aria-current="page"]::after{content:"você está aqui";margin-left:auto;font-size:.66rem;
    font-weight:600;color:#9ca3af;text-transform:uppercase;letter-spacing:.5px}

  @media (max-width:767.98px){
    .rk-nav-btn--header .rk-nav-label{display:none}
    .rk-nav-btn--header{padding:8px 10px;margin-right:10px;top:-2px}
  }
  @media (prefers-reduced-motion:reduce){
    .rk-nav-drawer,.rk-nav-overlay,.rk-nav-btn{transition:none}
  }`;

  function currentFile() {
    const f = decodeURIComponent(location.pathname.split('/').pop() || '');
    return f === '' ? 'index.html' : f;
  }

  function makeButton(variant) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'rk-nav-btn rk-nav-btn--' + variant;
    b.setAttribute('aria-controls', 'rk-nav-drawer');
    b.setAttribute('aria-expanded', 'false');
    b.setAttribute('aria-label', 'Abrir menu de rankings');
    b.innerHTML = ICON_MENU + '<span class="rk-nav-label">Rankings</span>';
    return b;
  }

  function init() {
    const here = currentFile();
    if (here === HOME.href) return; // a página inicial já lista tudo

    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    // ---- drawer ----
    const overlay = document.createElement('div');
    overlay.className = 'rk-nav-overlay';

    const drawer = document.createElement('aside');
    drawer.className = 'rk-nav-drawer';
    drawer.id = 'rk-nav-drawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-label', 'Navegação entre rankings');

    const groupsHtml = GROUPS.map(g => `
      <div class="rk-nav-group">
        <h3>${g.title}</h3>
        <ul>${g.items.map(it => {
          const cur = it.href === here ? ' aria-current="page"' : '';
          return `<li><a class="rk-nav-link" href="${it.href}"${cur} style="--rk-c:${it.color}">
            <span class="rk-nav-dot" style="background:${it.color}"></span>${it.name}</a></li>`;
        }).join('')}</ul>
      </div>`).join('');

    drawer.innerHTML = `
      <div class="rk-nav-head">
        <strong>Rankings da UFF</strong>
        <button type="button" class="rk-nav-close" aria-label="Fechar menu">${ICON_CLOSE}</button>
      </div>
      <nav class="rk-nav-body" aria-label="Dashboards">
        <a class="rk-nav-home" href="${HOME.href}">${ICON_HOME}${HOME.name}</a>
        ${groupsHtml}
      </nav>`;

    document.body.appendChild(overlay);
    document.body.appendChild(drawer);

    // ---- botões ----
    const buttons = [];
    const header = document.querySelector('.dashboard-header');
    const title = header && header.querySelector('h1');
    if (title) {
      const hb = makeButton('header');
      title.insertBefore(hb, title.firstChild);
      buttons.push(hb);
    }
    const fb = makeButton('float');
    document.body.appendChild(fb);
    buttons.push(fb);

    if (header && 'IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        fb.classList.toggle('rk-show', !entries[0].isIntersecting);
      }).observe(header);
    } else {
      fb.classList.add('rk-show');
    }

    // ---- abrir/fechar ----
    let lastFocus = null;
    const focusables = () => Array.from(drawer.querySelectorAll('a[href], button'));

    function open() {
      lastFocus = document.activeElement;
      const sbw = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = 'hidden';
      if (sbw > 0) document.body.style.paddingRight = sbw + 'px';
      document.documentElement.classList.add('rk-nav-open');
      buttons.forEach(b => b.setAttribute('aria-expanded', 'true'));
      const cur = drawer.querySelector('[aria-current="page"]');
      setTimeout(() => (cur || focusables()[0]).focus({ preventScroll: true }), 50);
      if (cur) cur.scrollIntoView({ block: 'nearest' });
    }

    function close() {
      document.documentElement.classList.remove('rk-nav-open');
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
      buttons.forEach(b => b.setAttribute('aria-expanded', 'false'));
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }

    const isOpen = () => document.documentElement.classList.contains('rk-nav-open');

    buttons.forEach(b => b.addEventListener('click', open));
    overlay.addEventListener('click', close);
    drawer.querySelector('.rk-nav-close').addEventListener('click', close);
    drawer.addEventListener('click', e => {
      const a = e.target.closest('a[aria-current="page"]');
      if (a) { e.preventDefault(); close(); } // clicar na página atual só fecha
    });

    document.addEventListener('keydown', e => {
      if (!isOpen()) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key === 'Tab') {
        const f = focusables();
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

/*
 * Toque nos gráficos (celular)
 * O Plotly bloqueia a rolagem da página quando o dedo começa em um gráfico. Aqui ele deixa de
 * receber o toque: deslizar rola a página, dois dedos dão zoom e um toque curto mostra o valor.
 */
(function () {
  const PLOT_AREA = '.nsewdrag, .maindrag'; // área sensível dos gráficos (a legenda fica de fora)
  const find = (el, selector) => el.closest ? el.closest(selector) : null;
  const mouse = (type, el, t) => el.dispatchEvent(new MouseEvent(type, {
    bubbles: true, clientX: t ? t.clientX : 0, clientY: t ? t.clientY : 0
  }));
  let start = null, shown = null;

  document.addEventListener('touchstart', e => {
    const t = e.touches[0];
    const area = find(e.target, PLOT_AREA);
    start = area && e.touches.length === 1 ? { area, x: t.clientX, y: t.clientY, time: Date.now() } : null;
    // ao tocar em outro lugar, some o valor que estava à mostra
    if (shown && shown !== area) {
      if (shown.isConnected) mouse('mouseout', shown);
      shown = null;
    }
    if (find(e.target, '.js-plotly-plot')) e.stopPropagation();
  }, { capture: true, passive: true });

  document.addEventListener('touchend', e => {
    if (!start) return;
    const { area, x, y, time } = start, t = e.changedTouches[0];
    start = null;
    const tap = Math.hypot(t.clientX - x, t.clientY - y) < 10 && Date.now() - time < 600;
    if (!tap || !e.cancelable) return;
    e.preventDefault(); // evita o mouse simulado pelo navegador, que apagaria o valor
    mouse('mousemove', area, t);
    shown = area;
  }, { capture: true, passive: false });

  document.addEventListener('touchcancel', () => { start = null; }, { capture: true, passive: true });
})();
