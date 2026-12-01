/* DESPIECE RH · despiece-visual.js · v1.0
   v1.0 (archivo nuevo): dibujos interactivos del despiece. Sin Firebase, sin precios, sin librerías.
     1) Pieza en vivo: dibujo a escala, canto tocando el borde y marca de veta o giro.
     2) Plano táctil: un color por tipo de pieza; al tocar una se resaltan sus copias y se abre su ficha.
     3) Corte paso a paso por lámina: anterior, reproducir, siguiente y ver todo.
     4) Pantalla completa con zoom: pellizco y arrastre, rueda del mouse y botones.

   USO: <script src="despiece-visual.js"></script>
     DespieceVisual.color(indice)                       -> color de relleno del tipo de pieza
     DespieceVisual.pieza(contenedor, datos, alTocar)   -> dibuja o actualiza una pieza
        datos: { largo, ancho (mm), canto:{l1,l2,a1,a2}, veta:'respetar'|'libre',
                 vetaLamina:'sin'|'largo'|'ancho', color, texto, soloLectura }
        alTocar(lado) se llama con 'l1' | 'l2' | 'a1' | 'a2'. Quien llama cambia el dato y vuelve a dibujar.
     DespieceVisual.plano(contenedor, resultado, opciones)
        resultado: el de DespieceMotor.calcular()
        opciones: { numero(piezaId), medida(mm) -> texto, unidad, soloLectura, alEditar(piezaId) }
     DespieceVisual.limpiar()   -> detiene la reproducción y cierra la pantalla completa.
                                   Llamar ANTES de reemplazar el contenido de la página. */
(function (raiz) {
  'use strict';

  const VERSION = '1.0';
  const T_PASO = 1100;   // ms entre cortes al reproducir // ESTIMADO
  const ZOOM_MAX = 12;   // ESTIMADO
  const TOQUE = 8;       // px de movimiento que todavía cuentan como toque // ESTIMADO
  const NS = 'http://www.w3.org/2000/svg';

  // claros, para leer texto oscuro encima; el rojo queda reservado para el canto
  const COLORES = ['#ecd3a8', '#a9d3c4', '#b9cdea', '#d9c2e4', '#cfdf9f', '#f2c1a0',
    '#9fd6dd', '#e8d97f', '#c6c8d6', '#e9bfcf', '#b8dcae', '#d6bfa6'];
  const color = i => COLORES[((i % COLORES.length) + COLORES.length) % COLORES.length];

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const LADOS = ['l1', 'l2', 'a1', 'a2'];
  const NOMBRE_LADO = { l1: 'L1, arriba', l2: 'L2, abajo', a1: 'A1, izquierda', a2: 'A2, derecha' };

  /* ---------- estilos ---------- */
  const CSS = `
.dv-pz{display:block;width:100%;max-width:420px;height:auto;margin:8px auto 0;font-family:var(--S,sans-serif);user-select:none;-webkit-user-select:none}
.dv-pz .dv-zona{fill:transparent;cursor:pointer;outline:none;-webkit-tap-highlight-color:transparent}
.dv-pz .dv-zona:hover,.dv-pz .dv-zona:focus-visible{fill:var(--gold,#c9a24b);fill-opacity:.22}
.dv-pz.dv-ro .dv-zona{display:none}
.dv-ayuda{font-size:.76rem;color:var(--muted,#999);text-align:center;margin-top:2px}
.dv-hoja{margin-top:16px;border:1px solid var(--brd,#444);border-radius:10px;padding:10px;background:var(--surf,#151517)}
.dv-tit{display:flex;gap:8px;align-items:flex-start;justify-content:space-between}
.dv-tit small{display:block}
.dv-tit>div{min-width:0}
.dv-tit .dv-b{flex:none;white-space:nowrap}
.dv-lienzo{margin-top:8px}
.dv-lienzo svg{display:block;width:100%;height:auto;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
.dv-lienzo .dv-p{cursor:pointer;outline:none}
.dv-lienzo .dv-p:focus-visible>rect{stroke:#8a5a00;stroke-width:14}
.dv-ctl{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;align-items:center}
.dv-b{min-height:44px;min-width:44px;padding:0 12px;border-radius:8px;border:1px solid var(--brd,#444);background:var(--surf-light,#222);color:var(--txt,#eee);font:inherit;font-size:.85rem;cursor:pointer}
.dv-b:hover:not(:disabled){border-color:var(--gold,#c9a24b)}
.dv-b:disabled{opacity:.4;cursor:default}
.dv-b.on{border-color:var(--gold,#c9a24b);background:var(--gold-bg,rgba(201,162,75,.15));color:var(--gold,#c9a24b);font-weight:700}
.dv-b:focus-visible{outline:2px solid var(--gold,#c9a24b);outline-offset:1px}
.dv-est{font-size:.8rem;color:var(--muted,#999);margin-top:6px;min-height:1.2em}
.dv-ficha{margin-top:8px;border:1px solid var(--gold,#c9a24b);background:var(--gold-bg,rgba(201,162,75,.12));border-radius:10px;padding:10px;font-size:.85rem}
.dv-ficha-top{display:flex;gap:8px;align-items:center}
.dv-ficha-top b{flex:1;word-break:break-word}
.dv-muestra{width:18px;height:18px;border-radius:4px;border:1px solid #4a3320;flex:none}
.dv-ficha p{margin-top:4px}
.dv-ficha .dv-b{margin-top:8px}
.dv-full{position:fixed;inset:0;z-index:45;background:var(--bg,#0b0b0d);display:flex;padding:8px 8px calc(8px + env(safe-area-inset-bottom))}
.dv-full .dv-hoja{margin:0;flex:1;display:flex;flex-direction:column;min-width:0;min-height:0;overflow:auto}
.dv-full .dv-lienzo{flex:1 0 180px;position:relative;overflow:hidden;border-radius:6px}
.dv-full .dv-lienzo svg{position:absolute;inset:0;height:100%;touch-action:none;cursor:grab}
.dv-zoom{display:none}
.dv-full .dv-zoom{display:flex}
.dv-hueco{margin-top:16px}
@media (max-height:520px){.dv-full .dv-lienzo{flex-basis:140px}.dv-full .dv-tit small{display:none}}
`;
  function estilos() {
    if (document.getElementById('dv-css')) return;
    const s = document.createElement('style');
    s.id = 'dv-css'; s.textContent = CSS; document.head.appendChild(s);
  }

  /* =================== 1) PIEZA EN VIVO =================== */
  function pieza(el, d, alTocar) {
    estilos();
    const VW = 340, VH = 218, MW = 236, MH = 122, CX = VW / 2, CY = 92, MIN = 44;
    const hay = d.largo > 0 && d.ancho > 0;
    let w = MW * 0.8, h = MH * 0.8;
    if (hay) {
      const k = Math.min(MW / d.largo, MH / d.ancho);
      w = Math.max(MIN, d.largo * k); h = Math.max(MIN, d.ancho * k);
    }
    const x = CX - w / 2, y = CY - h / 2, c = d.canto || {};
    const libre = d.vetaLamina === 'sin' || d.veta === 'libre';
    const foco = el.contains(document.activeElement) ? document.activeElement.getAttribute('data-lado') : null;

    let s = '<svg class="dv-pz' + (d.soloLectura ? ' dv-ro' : '') + '" viewBox="0 0 ' + VW + ' ' + VH + '" role="group" aria-label="Dibujo de la pieza">';
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (hay ? d.color : 'none') + '" stroke="' + (hay ? '#4a3320' : 'var(--muted,#999)') + '" stroke-width="1.5"' + (hay ? '' : ' stroke-dasharray="6 5"') + '/>';
    // líneas de veta a lo largo de la pieza
    if (hay && !libre) {
      for (let i = 1; i <= 4; i++) {
        const yy = y + h * i / 5;
        s += '<path d="M' + (x + 6) + ' ' + yy + ' q ' + (w / 4) + ' -3 ' + (w / 2 - 6) + ' 0 t ' + (w / 2 - 6) + ' 0" fill="none" stroke="#4a3320" stroke-opacity=".22"/>';
      }
    }
    const borde = { l1: [x, y, x + w, y], l2: [x, y + h, x + w, y + h], a1: [x, y, x, y + h], a2: [x + w, y, x + w, y + h] };
    LADOS.forEach(k => {
      if (!c[k]) return;
      const b = borde[k];
      s += '<line x1="' + b[0] + '" y1="' + b[1] + '" x2="' + b[2] + '" y2="' + b[3] + '" stroke="#b3261e" stroke-width="6" stroke-linecap="round"/>';
    });
    // medidas dentro de la pieza
    const txt = hay ? d.texto : 'Escribe largo y ancho';
    const cabe = !hay || w >= String(d.texto).length * 6.6 + 8;
    s += '<text x="' + CX + '" y="' + (cabe ? CY : VH - 26) + '" text-anchor="middle" dominant-baseline="middle" font-size="12" font-weight="700" fill="' + (hay && cabe ? '#231a10' : 'var(--txt,#eee)') + '">' + esc(txt) + '</text>';
    // rótulos de cada lado
    const rot = (k, tx, ty) => {
      const on = !!c[k];
      s += '<rect x="' + (tx - 13) + '" y="' + (ty - 9) + '" width="26" height="18" rx="5" fill="' + (on ? '#b3261e' : 'var(--surf-light,#222)') + '" stroke="' + (on ? '#b3261e' : 'var(--brd,#444)') + '"/>' +
        '<text x="' + tx + '" y="' + ty + '" text-anchor="middle" dominant-baseline="central" font-size="11" font-weight="700" fill="' + (on ? '#fff' : 'var(--muted,#999)') + '">' + k.toUpperCase() + '</text>';
    };
    rot('l1', CX, y - 15); rot('l2', CX, y + h + 15); rot('a1', x - 19, CY); rot('a2', x + w + 19, CY);
    // veta o giro
    const pie = VH - 9;
    let nota;
    if (!libre) nota = '⟷ Veta a lo largo de la pieza';
    else nota = '⟳ ' + (d.vetaLamina === 'sin' ? 'Lámina sin veta: puede girar' : 'Puede girar');
    s += '<text x="' + CX + '" y="' + pie + '" text-anchor="middle" dominant-baseline="middle" font-size="11.5" fill="var(--muted,#999)">' + nota + '</text>';
    // zonas táctiles: cuatro trapecios alrededor del borde, sin cruzarse
    const o = 30, ix = Math.min(22, w * 0.32), iy = Math.min(22, h * 0.32);
    const O = [[x - o - 8, y - o], [x + w + o + 8, y - o], [x + w + o + 8, y + h + o], [x - o - 8, y + h + o]];
    const I = [[x + ix, y + iy], [x + w - ix, y + iy], [x + w - ix, y + h - iy], [x + ix, y + h - iy]];
    const zonas = { l1: [O[0], O[1], I[1], I[0]], a2: [O[1], O[2], I[2], I[1]], l2: [O[2], O[3], I[3], I[2]], a1: [O[3], O[0], I[0], I[3]] };
    if (!d.soloLectura) LADOS.forEach(k => {
      s += '<polygon class="dv-zona" data-lado="' + k + '" tabindex="0" role="button" aria-pressed="' + (!!c[k]) + '" aria-label="Canto ' + NOMBRE_LADO[k] + '" points="' + zonas[k].map(p => p.join(',')).join(' ') + '"/>';
    });
    s += '</svg>' + (d.soloLectura ? '' : '<div class="dv-ayuda">Toca un borde para poner o quitar canto</div>');
    el.innerHTML = s;

    el.onclick = e => {
      const z = e.target.closest('[data-lado]');
      if (z && !d.soloLectura && alTocar) alTocar(z.getAttribute('data-lado'));
    };
    el.onkeydown = e => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const z = e.target.closest('[data-lado]');
      if (z && !d.soloLectura && alTocar) { e.preventDefault(); alTocar(z.getAttribute('data-lado')); }
    };
    if (foco) { const z = el.querySelector('[data-lado="' + foco + '"]'); if (z) z.focus({ preventScroll: true }); }
  }

  /* =================== 2, 3 y 4) PLANO =================== */
  let activo = null;   // plano montado actualmente

  function svgHoja(h, op) {
    const L = h.largo, A = h.ancho, k = Math.max(L, A) / 2440, fs = 46 * k;
    const med = op.medida;
    let s = '<svg xmlns="' + NS + '" viewBox="' + (-4 * k) + ' ' + (-4 * k) + ' ' + (L + 8 * k) + ' ' + (A + 8 * k) + '" role="group" aria-label="Plano de la lámina ' + h.numero + '" font-family="DM Sans, Segoe UI, sans-serif">';
    s += '<rect width="' + L + '" height="' + A + '" fill="#d9d3c7" stroke="#4a3320" stroke-width="' + 5 * k + '"/>';
    h.sobrantes.filter(x => x.aprovechable).forEach(x => {
      s += '<rect x="' + x.x + '" y="' + x.y + '" width="' + x.w + '" height="' + x.h + '" fill="#f4f1e9" stroke="#8d877a" stroke-width="' + 2 * k + '" stroke-dasharray="' + 12 * k + ' ' + 8 * k + '"/>';
      const t = med(x.w) + ' × ' + med(x.h), f = Math.min(fs * .75, x.w / (t.length * .62), x.h * .5);
      if (f >= 16 * k) s += '<text x="' + (x.x + x.w / 2) + '" y="' + (x.y + x.h / 2) + '" font-size="' + f + '" fill="#6d685e" text-anchor="middle" dominant-baseline="middle">' + t + '</text>';
    });
    h.piezas.forEach((p, i) => {
      const n = '#' + op.numero(p.piezaId), t1 = n + ' ' + p.nombre, t2 = med(p.largoCorte) + ' × ' + med(p.anchoCorte) + (p.rotada ? ' ⟳' : '');
      s += '<g class="dv-p" data-pz="' + esc(p.piezaId) + '" data-i="' + i + '" tabindex="0" role="button" aria-label="' + esc(t1 + ', ' + t2) + '">';
      s += '<rect x="' + p.x + '" y="' + p.y + '" width="' + p.w + '" height="' + p.h + '" fill="' + color(op.numero(p.piezaId) - 1) + '" stroke="#4a3320" stroke-width="' + 3 * k + '"/>';
      const c = p.canto, lados = p.rotada ? { izq: c.l1, der: c.l2, arr: c.a1, aba: c.a2 } : { arr: c.l1, aba: c.l2, izq: c.a1, der: c.a2 }, g = 7 * k;
      const li = (x1, y1, x2, y2) => { s += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#b3261e" stroke-width="' + 7 * k + '"/>'; };
      if (lados.arr) li(p.x + g, p.y + g, p.x + p.w - g, p.y + g);
      if (lados.aba) li(p.x + g, p.y + p.h - g, p.x + p.w - g, p.y + p.h - g);
      if (lados.izq) li(p.x + g, p.y + g, p.x + g, p.y + p.h - g);
      if (lados.der) li(p.x + p.w - g, p.y + g, p.x + p.w - g, p.y + p.h - g);
      const cabe = (w, hh) => Math.min(fs, w * .86 / (Math.max(t1.length, t2.length) * .56), hh * .3);
      const hor = cabe(p.w, p.h), ver = cabe(p.h, p.w), gira = ver > hor * 1.15, f = Math.max(hor, ver * (gira ? 1 : 0)), cx = p.x + p.w / 2, cy = p.y + p.h / 2;
      const tx = (t, dy, sz, b) => '<text x="' + cx + '" y="' + (cy + dy) + '" font-size="' + sz + '"' + (b ? ' font-weight="700"' : '') + ' fill="#231a10" text-anchor="middle" dominant-baseline="middle">' + esc(t) + '</text>';
      if (f >= 20 * k) s += '<g' + (gira ? ' transform="rotate(-90 ' + cx + ' ' + cy + ')"' : '') + '>' + tx(t1, -f * .62, f, 1) + tx(t2, f * .62, f) + '</g>';
      else { const f2 = Math.min(30 * k, p.w * .8 / (n.length * .6), p.h * .7); if (f2 >= 8 * k) s += tx(n, 0, f2, 1); }
      s += '</g>';
    });
    // contorno de las piezas seleccionadas y cortes: no reciben toques
    s += '<g class="dv-sel" pointer-events="none"></g><g class="dv-cortes" pointer-events="none"></g></svg>';
    return s;
  }

  function svgCortes(h, paso) {
    const k = Math.max(h.largo, h.ancho) / 2440;
    let s = '';
    const linea = (c, col, ancho, op, raya) => '<line x1="' + c.x1 + '" y1="' + c.y1 + '" x2="' + c.x2 + '" y2="' + c.y2 + '" stroke="' + col + '" stroke-width="' + ancho * k + '" stroke-opacity="' + op + '"' + (raya ? ' stroke-dasharray="' + raya + '"' : '') + '/>';
    const marca = (c, col, r) => {
      const v = c.x1 === c.x2, largo = v ? c.y2 - c.y1 : c.x2 - c.x1, d = Math.min(24 * k, largo / 2);
      const x = v ? c.x1 : c.x1 + d, y = v ? c.y1 + d : c.y1;
      return '<circle cx="' + x + '" cy="' + y + '" r="' + r * k + '" fill="' + col + '"/><text x="' + x + '" y="' + y + '" font-size="' + r * 1.15 * k + '" font-weight="700" fill="#fff" text-anchor="middle" dominant-baseline="central">' + c.orden + '</text>';
    };
    const raya = c => c.tipo === 'refilado' ? (5 * k) + ' ' + (7 * k) : '';
    if (paso === null) {
      h.cortes.forEach(c => { s += linea(c, '#1d4f8c', 2, 1, raya(c)); });
      h.cortes.filter(c => c.tipo === 'corte').forEach(c => { s += marca(c, '#1d4f8c', 19); });
      return s;
    }
    h.cortes.slice(0, Math.max(0, paso - 1)).forEach(c => { s += linea(c, '#1d4f8c', 3, .45, raya(c)); });
    const act = h.cortes[paso - 1];
    if (act) s += linea(act, '#fff', 22, .9) + linea(act, '#e0620d', 13, 1) + marca(act, '#b34700', 34);
    return s;
  }

  function limpiar() {
    if (!activo) return;
    activo.parar();
    activo.cerrarFull();
    document.removeEventListener('keydown', activo.tecla);
    activo = null;
  }

  function plano(el, R, op) {
    estilos();
    limpiar();
    op = Object.assign({ numero: () => 1, medida: v => String(v), unidad: 'mm', soloLectura: false, alEditar: null }, op);
    let seleccion = null;   // { id, hoja }
    let reloj = null, completo = null;
    const hojas = [];

    el.innerHTML = '';
    R.laminas.forEach((h, n) => {
      const d = document.createElement('div');
      d.className = 'dv-hoja';
      const veta = h.veta === 'sin' ? 'sin veta' : 'veta ' + (h.veta === 'largo' ? 'a lo largo (↔)' : 'a lo ancho (↕)');
      d.innerHTML =
        '<div class="dv-tit"><div><b>Lámina ' + h.numero + ' de ' + R.laminas.length + '</b> <small>' + esc(h.nombre) + ' · ' + op.medida(h.largo) + ' × ' + op.medida(h.ancho) + ' ' + op.unidad + ' · ' + veta + ' · ' + String(Math.round(h.aprovechamiento * 10) / 10).replace('.', ',') + ' % aprovechado · rojo: canto</small></div>' +
        '<button type="button" class="dv-b" data-dv="full" aria-label="Pantalla completa">⛶ Ampliar</button></div>' +
        '<div class="dv-lienzo">' + svgHoja(h, op) + '</div>' +
        '<div class="dv-ctl dv-zoom"><button type="button" class="dv-b" data-dv="menos" aria-label="Alejar">−</button><button type="button" class="dv-b" data-dv="mas" aria-label="Acercar">+</button><button type="button" class="dv-b" data-dv="ajustar">Ajustar</button></div>' +
        '<div class="dv-ctl" role="group" aria-label="Corte paso a paso"><button type="button" class="dv-b" data-dv="ant" aria-label="Corte anterior">◀</button><button type="button" class="dv-b" data-dv="play">▶ Reproducir</button><button type="button" class="dv-b" data-dv="sig" aria-label="Corte siguiente">▶|</button><button type="button" class="dv-b" data-dv="todo">Ver todo</button></div>' +
        '<div class="dv-est" aria-live="polite"></div><div class="dv-ficha" hidden></div>';
      el.appendChild(d);
      const svg = d.querySelector('svg');
      const base = svg.getAttribute('viewBox').split(' ').map(Number);
      const o = { h, n, d, svg, base, vb: base.slice(), paso: null };
      hojas.push(o);
      gestos(o);
      pintaCortes(o);
    });

    /* ----- paso a paso ----- */
    function pintaCortes(o) {
      const h = o.h, N = h.cortes.length;
      o.svg.querySelector('.dv-cortes').innerHTML = svgCortes(h, o.paso);
      const c = o.paso ? h.cortes[o.paso - 1] : null;
      let t = N + ' cortes en esta lámina · azul: cortes en orden';
      if (c) {
        const v = c.x1 === c.x2;
        t = 'Corte ' + o.paso + ' de ' + N + ' · ' + (c.tipo === 'refilado' ? 'refilado ' : '') + (v ? 'vertical' : 'horizontal') + ' · recorrido ' + op.medida(v ? c.y2 - c.y1 : c.x2 - c.x1) + ' ' + op.unidad;
      }
      o.d.querySelector('.dv-est').textContent = t;
      const q = s => o.d.querySelector('[data-dv="' + s + '"]');
      q('todo').classList.toggle('on', o.paso === null);
      q('ant').disabled = o.paso === 1 || !N;
      q('sig').disabled = o.paso === N || !N;
      q('play').disabled = !N;
      const sonando = reloj && reloj.o === o;
      q('play').textContent = sonando ? '❚❚ Pausa' : '▶ Reproducir';
      q('play').classList.toggle('on', !!sonando);
    }
    function parar() {
      if (!reloj) return;
      const o = reloj.o;
      clearInterval(reloj.id); reloj = null;
      pintaCortes(o);
    }
    function reproducir(o) {
      if (reloj && reloj.o === o) return parar();
      parar();
      const N = o.h.cortes.length;
      if (o.paso === null || o.paso >= N) o.paso = 1;
      reloj = { o, id: null };
      reloj.id = setInterval(() => {
        if (!o.d.isConnected) return limpiar();
        if (o.paso < N) o.paso++;
        pintaCortes(o);
        if (o.paso >= N) parar();
      }, T_PASO);
      pintaCortes(o);
    }

    /* ----- selección y ficha ----- */
    function elegir(id, o, i) {
      seleccion = id === null ? null : { id, o, i };
      hojas.forEach(x => {
        let marco = '';
        const k = Math.max(x.h.largo, x.h.ancho) / 2440;
        x.svg.querySelectorAll('.dv-p').forEach(g => {
          const si = seleccion && g.getAttribute('data-pz') === seleccion.id;
          g.style.opacity = !seleccion || si ? '' : '.3';
          g.setAttribute('aria-pressed', si ? 'true' : 'false');
          if (si) {
            const p = x.h.piezas[+g.getAttribute('data-i')];
            const m = (col, w) => '<rect x="' + p.x + '" y="' + p.y + '" width="' + p.w + '" height="' + p.h + '" fill="none" stroke="' + col + '" stroke-width="' + w * k + '"/>';
            marco += m('#fff', 20) + m('#8a5a00', 12);
          }
        });
        x.svg.querySelector('.dv-sel').innerHTML = marco;
        const f = x.d.querySelector('.dv-ficha');
        f.hidden = !seleccion || x !== seleccion.o;
        if (f.hidden) { f.innerHTML = ''; return; }
        const p = x.h.piezas[seleccion.i];
        const copias = R.laminas.map(h => ({ n: h.numero, c: h.piezas.filter(q => q.piezaId === seleccion.id).length })).filter(q => q.c);
        const total = copias.reduce((s, q) => s + q.c, 0);
        const canto = LADOS.filter(l => p.canto[l]).map(l => l.toUpperCase()).join(', ') || 'sin canto';
        const igual = p.largo === p.largoCorte && p.ancho === p.anchoCorte;
        f.innerHTML = '<div class="dv-ficha-top"><span class="dv-muestra" style="background:' + color(op.numero(p.piezaId) - 1) + '"></span><b>#' + op.numero(p.piezaId) + ' ' + esc(p.nombre) + '</b><button type="button" class="dv-b" data-dv="cerrar-ficha" aria-label="Cerrar ficha">✕</button></div>' +
          '<p>Medida final: <b>' + op.medida(p.largo) + ' × ' + op.medida(p.ancho) + ' ' + op.unidad + '</b>' + (igual ? '' : ' · de corte: <b>' + op.medida(p.largoCorte) + ' × ' + op.medida(p.anchoCorte) + ' ' + op.unidad + '</b>') + '</p>' +
          '<p>Canto: ' + canto + ' · Veta: ' + (p.veta === 'libre' ? 'girar libre' : 'respetar') + (p.rotada ? ' · girada en esta posición' : '') + '</p>' +
          '<p>' + total + (total === 1 ? ' unidad' : ' unidades') + ': ' + copias.map(q => q.c + ' en lámina ' + q.n).join(', ') + '</p>' +
          (op.alEditar ? '<button type="button" class="dv-b" data-dv="editar">' + (op.soloLectura ? 'Ver pieza' : 'Editar pieza') + '</button>' : '');
      });
    }

    /* ----- zoom y pantalla completa ----- */
    function ponVista(o, vb) {
      const b = o.base;
      const w = Math.min(b[2], Math.max(b[2] / ZOOM_MAX, vb[2])), h = w * b[3] / b[2];
      // el centro nunca sale de la lámina
      const cx = Math.min(b[0] + b[2], Math.max(b[0], vb[0] + vb[2] / 2));
      const cy = Math.min(b[1] + b[3], Math.max(b[1], vb[1] + vb[3] / 2));
      o.vb = w >= b[2] - 1e-6 ? b.slice() : [cx - w / 2, cy - h / 2, w, h];
      o.svg.setAttribute('viewBox', o.vb.join(' '));
    }
    function punto(o, x, y) {
      const m = o.svg.getScreenCTM();
      const p = o.svg.createSVGPoint(); p.x = x; p.y = y;
      return p.matrixTransform(m.inverse());
    }
    // f > 1 acerca; (x, y) es el punto de pantalla que se mantiene quieto
    function zoom(o, f, x, y) {
      const r = o.svg.getBoundingClientRect();
      const p = punto(o, x === undefined ? r.left + r.width / 2 : x, y === undefined ? r.top + r.height / 2 : y);
      const v = o.vb, w = Math.min(o.base[2], Math.max(o.base[2] / ZOOM_MAX, v[2] / f)), k = w / v[2];
      ponVista(o, [p.x - (p.x - v[0]) * k, p.y - (p.y - v[1]) * k, w, v[3] * k]);
    }
    function mover(o, dx, dy) {
      const m = o.svg.getScreenCTM();
      ponVista(o, [o.vb[0] - dx / m.a, o.vb[1] - dy / m.d, o.vb[2], o.vb[3]]);
    }
    function gestos(o) {
      const dedos = new Map();
      let recorrido = 0, arrastro = false;
      const enFull = () => completo && completo.o === o;
      o.svg.addEventListener('pointerdown', e => {
        if (!enFull() || (e.pointerType === 'mouse' && e.button !== 0)) return;
        if (e.isPrimary) { dedos.clear(); recorrido = 0; arrastro = false; }
        dedos.set(e.pointerId, { x: e.clientX, y: e.clientY });
      });
      o.svg.addEventListener('pointermove', e => {
        const a = dedos.get(e.pointerId);
        if (!a || !enFull()) return;
        const antes = [...dedos.values()].map(p => ({ x: p.x, y: p.y }));
        const dx = e.clientX - a.x, dy = e.clientY - a.y;
        recorrido += Math.abs(dx) + Math.abs(dy);
        a.x = e.clientX; a.y = e.clientY;
        if (dedos.size === 1) {
          if (!arrastro) {
            if (recorrido < TOQUE) return;
            arrastro = true;
            try { o.svg.setPointerCapture(e.pointerId); } catch (er) { }
            return mover(o, dx, dy);
          }
          mover(o, dx, dy);
        } else {
          arrastro = true;
          const ahora = [...dedos.values()];
          const dist = l => Math.hypot(l[0].x - l[1].x, l[0].y - l[1].y);
          const medio = l => ({ x: (l[0].x + l[1].x) / 2, y: (l[0].y + l[1].y) / 2 });
          const m0 = medio(antes), m1 = medio(ahora), d0 = dist(antes), d1 = dist(ahora);
          mover(o, m1.x - m0.x, m1.y - m0.y);
          if (d0 > 0 && d1 > 0) zoom(o, d1 / d0, m1.x, m1.y);
        }
      });
      const suelta = e => { dedos.delete(e.pointerId); };
      o.svg.addEventListener('pointerup', suelta);
      o.svg.addEventListener('pointercancel', suelta);
      o.svg.addEventListener('wheel', e => {
        if (!enFull()) return;
        e.preventDefault();
        zoom(o, Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0018)), e.clientX, e.clientY);
      }, { passive: false });
      o.svg.addEventListener('click', e => {
        if (arrastro) { arrastro = false; return; }
        const g = e.target.closest('.dv-p');
        if (!g) return elegir(null);
        const id = g.getAttribute('data-pz'), i = +g.getAttribute('data-i');
        if (seleccion && seleccion.o === o && seleccion.i === i) elegir(null); else elegir(id, o, i);
      });
      o.svg.addEventListener('keydown', e => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        const g = e.target.closest('.dv-p');
        if (g) { e.preventDefault(); elegir(g.getAttribute('data-pz'), o, +g.getAttribute('data-i')); }
      });
    }
    function abrirFull(o) {
      cerrarFull();
      const capa = document.createElement('div');
      capa.className = 'dv-full';
      capa.setAttribute('role', 'dialog');
      capa.setAttribute('aria-label', 'Plano ampliado');
      const hueco = document.createElement('div');
      hueco.className = 'dv-hueco';
      hueco.style.height = o.d.offsetHeight + 'px';
      o.d.replaceWith(hueco);
      capa.appendChild(o.d);
      capa.addEventListener('click', clic);
      document.body.appendChild(capa);
      completo = { o, capa, hueco, desborde: document.body.style.overflow, y: window.scrollY };
      document.body.style.overflow = 'hidden';
      const b = o.d.querySelector('[data-dv="full"]');
      b.textContent = '✕ Cerrar'; b.setAttribute('aria-label', 'Cerrar pantalla completa'); b.focus();
    }
    function cerrarFull() {
      if (!completo) return;
      const { o, capa, hueco, desborde, y } = completo;
      completo = null;
      if (hueco.isConnected) hueco.replaceWith(o.d); else o.d.remove();
      capa.remove();
      document.body.style.overflow = desborde;
      o.vb = o.base.slice(); o.svg.setAttribute('viewBox', o.vb.join(' '));
      const b = o.d.querySelector('[data-dv="full"]');
      b.textContent = '⛶ Ampliar'; b.setAttribute('aria-label', 'Pantalla completa');
      window.scrollTo(0, y);
    }

    function clic(e) {
      const b = e.target.closest('[data-dv]');
      if (!b || b.disabled) return;
      const d = b.closest('.dv-hoja'), o = hojas.find(x => x.d === d);
      if (!o) return;
      const a = b.getAttribute('data-dv'), N = o.h.cortes.length;
      if (a === 'ant') { parar(); o.paso = o.paso === null ? N : Math.max(1, o.paso - 1); pintaCortes(o); }
      else if (a === 'sig') { parar(); o.paso = o.paso === null ? 1 : Math.min(N, o.paso + 1); pintaCortes(o); }
      else if (a === 'todo') { parar(); o.paso = null; pintaCortes(o); }
      else if (a === 'play') reproducir(o);
      else if (a === 'full') { if (completo && completo.o === o) cerrarFull(); else abrirFull(o); }
      else if (a === 'mas') zoom(o, 1.5);
      else if (a === 'menos') zoom(o, 1 / 1.5);
      else if (a === 'ajustar') ponVista(o, o.base);
      else if (a === 'cerrar-ficha') elegir(null);
      else if (a === 'editar' && seleccion) { const id = seleccion.id; limpiar(); op.alEditar(id); }
    }
    el.onclick = clic;
    const tecla = e => { if (e.key === 'Escape') { if (completo) cerrarFull(); else if (seleccion) elegir(null); } };
    document.addEventListener('keydown', tecla);
    activo = { parar, cerrarFull, tecla };
  }

  raiz.DespieceVisual = { VERSION, color, pieza, plano, limpiar };
})(typeof self !== 'undefined' ? self : this);
