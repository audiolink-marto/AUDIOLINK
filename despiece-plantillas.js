/* DESPIECE RH · despiece-plantillas.js · v1.2
   v1.2: dos opciones nuevas en el descuento de grosor, junto a la de la tapa: op.base = 'entre' (por defecto: la base queda entre
   los laterales) o 'fuera' (los laterales apoyan sobre la base: la base conserva el ancho completo y el lateral pierde 1 grosor
   de alto); op.fondo = 'dentro' (por defecto: el fondo trasero va embutido entre los laterales, entre la base y la tapa) o
   'fuera' (el fondo va pegado atras, cubriendo: mide ancho x alto completos y lateral, tapa y base pierden 1 grosor de fondo).
   CORRECCION: con el fondo embutido la base llega hasta atras y mide el fondo COMPLETO (en la v1.1 medía fondo - grosor);
   con el fondo pegado atras la base mide fondo - grosor. Es la unica medida que cambia con los valores iniciales.
   Funcion nueva esquemaLateral(): dibujo en corte lateral para ver donde queda el fondo trasero. Sin op.base ni op.fondo
   todo sale como la v1.1, salvo la profundidad de la base ya explicada. Reglas todavia ESTIMADO (por confirmar con el almacen).
   v1.1: opcion de TAPA en el descuento de grosor: op.tapa = 'encima' (por defecto, igual que la v1.0: la tapa cubre todo y el
   lateral pierde el grosor de alto) o 'entre' (la tapa queda entre los laterales: la tapa pierde 2 grosores de ancho y el
   lateral conserva el alto completo). Solo aplica cuando descontar = true. Base y fondo trasero: SIN CAMBIOS (base entre los
   laterales, fondo embutido). El esquema dibuja la opcion elegida. Sin op.tapa todo sale exactamente como en la v1.0.
   v1.0 (archivo nuevo): plantillas paramétricas de mueble. Solo cálculo y dibujo SVG: sin Firebase,
   sin DOM, sin librerías y sin precios. Reutilizable. Primera plantilla: mesa de noche simple.

   USO (navegador): <script src="despiece-plantillas.js"></script>
   USO (node): const PL = require('./despiece-plantillas.js');

   UNIDADES: todo en milímetros. La pantalla convierte cm <-> mm.

   API
     DespiecePlantillas.lista()
        -> [{ id, nombre, descripcion, medidas:[{ id, etiqueta, valor }] }]   (valor = medida inicial, ESTIMADO)
     DespiecePlantillas.generar(id, medidas, op)
        medidas: { ancho, alto, fondo } en mm
        op: { grosor (mm, espesor de la lámina), descontar (true/false), tapa ('encima' | 'entre'), base ('entre' | 'fuera'),
              fondo ('dentro' | 'fuera'), cantos: { rol: {l1,l2,a1,a2} } }
            cantos (opcional) reemplaza los cantos propuestos de ese rol. tapa, base y fondo solo aplican con descontar = true.
        -> { ok, avisos:[texto], piezas:[{ rol, matRol, nombre, largo, ancho, cantidad, veta, canto }] }
           Las piezas salen con el mismo formato que la lista de piezas de despiece.html.
           rol: papel de la pieza en el mueble (lateral, tapa, base, fondo). matRol: 'principal' o 'fondo'
           (en la v1.5 de la app ambos se cortan del mismo material; el campo queda para el segundo material).
     DespiecePlantillas.comparar(id, medidas, op)
        -> [{ rol, nombre, cantidad, sin:{largo,ancho}, con:{largo,ancho} }]   mismas piezas sin y con descuento
     DespiecePlantillas.esquema(id, medidas, op)
        op además: { fmt(mm) -> texto }
        -> texto SVG (corte frontal). Con descuento muestra las medidas rebajadas; sin descuento marca en rojo
           punteado lo que se cruzaría si se cortara con las medidas totales.
     DespiecePlantillas.esquemaLateral(id, medidas, op)
        -> texto SVG (corte lateral: tapa, base y fondo trasero). Solo con descontar = true; si no, devuelve ''.

   MESA DE NOCHE (ESTIMADO: reglas de construcción por confirmar con el almacén)
     Medidas: ancho total W, alto total H, fondo (profundidad) D. t = grosor de la lámina.
     La tapa cubre todo el mueble (o queda entre los laterales); los laterales van debajo de la tapa; la base queda entre
     los laterales al ras del piso (o bajo ellos); el fondo trasero va entre los laterales, entre la base y la tapa, al ras de
     atrás (o pegado atrás, cubriendo).
     SIN descuento (medidas totales):  lateral H × D · tapa W × D · base W × D · fondo W × H
     CON descuento (cada pieza pierde segun sus vecinas):
       Lateral  alto = H − t (tapa encima) − t (base fuera)           fondo = D − t (fondo pegado atras)
       Tapa     ancho = W (encima) o W − 2t (entre)                    fondo = D − t (fondo pegado atras)
       Base     ancho = W − 2t (entre) o W (fuera)                     fondo = D (fondo embutido) o D − t (pegado atras)
       Fondo    embutido (W − 2t) × (H − 2t) · pegado atras W × H
     Canto propuesto (editable): lateral, frente · tapa, frente y los dos lados · base, frente · fondo trasero, ninguno.
     Veta propuesta: laterales y tapa respetan la veta; base y fondo trasero giran libre (no se ven).
     Sin cajón, puerta ni entrepaño en esta versión. */
(function (raiz) {
  'use strict';

  const VERSION = '1.2';
  const red = v => Math.round(v * 1000) / 1000;
  const num = v => (isFinite(+v) && +v > 0) ? +v : 0;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const SIN = { l1: false, l2: false, a1: false, a2: false };
  const cant = o => Object.assign({}, SIN, o);

  /* ---------- mesa de noche ---------- */
  const MESA = {
    id: 'mesa_noche',
    nombre: 'Mesa de noche simple',
    descripcion: 'Caja con tapa, dos laterales, base y fondo trasero. Sin cajón ni puerta.',
    medidas: [
      { id: 'ancho', etiqueta: 'Ancho total', valor: 450 },   // ESTIMADO
      { id: 'alto', etiqueta: 'Alto total', valor: 550 },     // ESTIMADO
      { id: 'fondo', etiqueta: 'Fondo (profundidad)', valor: 400 } // ESTIMADO
    ],
    piezas(m, t, d, tapa, base, fondo) {
      const W = m.ancho, H = m.alto, D = m.fondo;
      const entre = d && tapa === 'entre';      // tapa entre los laterales
      const bajo = d && base === 'fuera';       // laterales apoyados sobre la base
      const pega = d && fondo === 'fuera';      // fondo trasero pegado atras, cubriendo
      return [
        { rol: 'lateral', matRol: 'principal', nombre: 'Lateral', cantidad: 2, veta: 'respetar',
          largo: H - ((d && !entre) ? t : 0) - (bajo ? t : 0), ancho: D - (pega ? t : 0), canto: cant({ l1: true }) },
        { rol: 'tapa', matRol: 'principal', nombre: 'Tapa', cantidad: 1, veta: 'respetar',
          largo: entre ? W - 2 * t : W, ancho: D - (pega ? t : 0), canto: cant({ l1: true, a1: true, a2: true }) },
        { rol: 'base', matRol: 'principal', nombre: 'Base', cantidad: 1, veta: 'libre',
          largo: (d && !bajo) ? W - 2 * t : W, ancho: pega ? D - t : D, canto: cant({ l1: true }) },
        { rol: 'fondo', matRol: 'fondo', nombre: 'Fondo trasero', cantidad: 1, veta: 'libre',
          largo: (d && !pega) ? W - 2 * t : W, ancho: (d && !pega) ? H - 2 * t : H, canto: cant({}) }
      ];
    },
    validar(m, t, d) {
      const a = [];
      if (!num(m.ancho) || !num(m.alto) || !num(m.fondo)) { a.push('Escribe el ancho, el alto y el fondo.'); return a; }
      if (d) {
        if (m.ancho <= 2 * t) a.push('El ancho debe ser mayor que dos veces el grosor de la lámina (' + red(2 * t) + ' mm).');
        if (m.alto <= 2 * t) a.push('El alto debe ser mayor que dos veces el grosor de la lámina (' + red(2 * t) + ' mm).');
        if (m.fondo <= t) a.push('El fondo debe ser mayor que el grosor de la lámina (' + red(t) + ' mm).');
      }
      return a;
    }
  };
  const PLANTILLAS = { [MESA.id]: MESA };

  function lista() {
    return Object.keys(PLANTILLAS).map(k => {
      const p = PLANTILLAS[k];
      return { id: p.id, nombre: p.nombre, descripcion: p.descripcion, medidas: p.medidas.map(x => Object.assign({}, x)) };
    });
  }

  function generar(id, medidas, op) {
    op = op || {};
    const p = PLANTILLAS[id];
    if (!p) return { ok: false, avisos: ['Plantilla desconocida.'], piezas: [] };
    const t = num(op.grosor) || 15, d = !!op.descontar, tapa = op.tapa === 'entre' ? 'entre' : 'encima';
    const base = op.base === 'fuera' ? 'fuera' : 'entre', fondo = op.fondo === 'fuera' ? 'fuera' : 'dentro';
    const m = { ancho: num(medidas && medidas.ancho), alto: num(medidas && medidas.alto), fondo: num(medidas && medidas.fondo) };
    const avisos = p.validar(m, t, d);
    if (avisos.length) return { ok: false, avisos, piezas: [] };
    const piezas = p.piezas(m, t, d, tapa, base, fondo).map(q => {
      const r = Object.assign({}, q, { largo: red(q.largo), ancho: red(q.ancho) });
      if (op.cantos && op.cantos[q.rol]) r.canto = cant(op.cantos[q.rol]);
      return r;
    });
    const mal = piezas.filter(q => !(q.largo > 0 && q.ancho > 0));
    if (mal.length) return { ok: false, avisos: ['Las medidas dejan piezas sin tamaño: ' + mal.map(q => q.nombre).join(', ') + '.'], piezas: [] };
    return { ok: true, avisos: [], piezas };
  }

  function comparar(id, medidas, op) {
    op = op || {};
    const a = generar(id, medidas, Object.assign({}, op, { descontar: false }));
    const b = generar(id, medidas, Object.assign({}, op, { descontar: true }));
    if (!a.ok || !b.ok) return [];
    return a.piezas.map((q, i) => ({
      rol: q.rol, nombre: q.nombre, cantidad: q.cantidad,
      sin: { largo: q.largo, ancho: q.ancho }, con: { largo: b.piezas[i].largo, ancho: b.piezas[i].ancho }
    }));
  }

  /* ---------- estilo comun de los esquemas ---------- */
  const MAD = '#ecd3a8', TRAZO = '#4a3320', ORO = '#c9a24b', ROJO = '#d4574a';
  const FUENTE = 'DM Sans, Segoe UI, sans-serif';
  const r = (x, y, w, h, extra) => '<rect x="' + red(x) + '" y="' + red(y) + '" width="' + red(w) + '" height="' + red(h) + '" ' + extra + '/>';
  const tx = (x, y, t2, anc, col, sz) => '<text x="' + red(x) + '" y="' + red(y) + '" font-size="' + (sz || 11) + '" fill="' + col +
    '" text-anchor="' + (anc || 'middle') + '" font-family="' + FUENTE + '">' + esc(t2) + '</text>';
  const ln = (x1, y1, x2, y2, col, sw) => '<line x1="' + red(x1) + '" y1="' + red(y1) + '" x2="' + red(x2) + '" y2="' + red(y2) +
    '" stroke="' + col + '" stroke-width="' + (sw || 1.2) + '"/>';
  const vert = (x, yc, t2) => '<text transform="rotate(-90 ' + red(x) + ' ' + red(yc) + ')" x="' + red(x) + '" y="' + red(yc) +
    '" font-size="11" fill="var(--txt,#2a2620)" text-anchor="middle" font-family="' + FUENTE + '">' + esc(t2) + '</text>';
  const PIEZA = 'fill="' + MAD + '" stroke="' + TRAZO + '" stroke-width="1.2"';
  const unir = a => { const s = a.map((x, i) => i ? x.toLowerCase() : x); return s.length > 1 ? s.slice(0, -1).join(', ') + ' y ' + s[s.length - 1] : s[0] || ''; };

  /* ---------- esquema en corte frontal ---------- */
  function esquema(id, medidas, op) {
    op = op || {};
    if (id !== 'mesa_noche') return '';
    const t = num(op.grosor) || 15, d = !!op.descontar, entre = d && op.tapa === 'entre',
      bajo = d && op.base === 'fuera', pega = d && op.fondo === 'fuera';
    const W = num(medidas && medidas.ancho), H = num(medidas && medidas.alto);
    if (!W || !H || W <= 2 * t || H <= 2 * t) return '';
    const fmt = typeof op.fmt === 'function' ? op.fmt : (v => String(red(v)));
    const VW = 400, VH = 300, s = Math.min(250 / W, 200 / H);
    const pw = W * s, ph = H * s, ts = Math.max(t * s, 5);          // grosor dibujado, mínimo 5 px
    const ox = (VW - pw) / 2, oy = 34;
    let g = '';
    // ensamble real: tapa arriba, laterales debajo de la tapa, base entre laterales al ras del piso
    const yl0 = entre ? oy : oy + ts, yl1 = bajo ? oy + ph - ts : oy + ph;   // tramo del lateral
    if (entre) g += r(ox + ts, oy, pw - 2 * ts, ts, PIEZA);                // tapa entre los laterales
    else g += r(ox, oy, pw, ts, PIEZA);                                    // tapa encima
    g += r(ox, yl0, ts, yl1 - yl0, PIEZA) + r(ox + pw - ts, yl0, ts, yl1 - yl0, PIEZA);
    g += bajo ? r(ox, oy + ph - ts, pw, ts, PIEZA)                         // base bajo los laterales
      : r(ox + ts, oy + ph - ts, pw - 2 * ts, ts, PIEZA);                  // base entre los laterales
    // medidas totales
    g += ln(ox, oy - 10, ox + pw, oy - 10, '#8a8478') + tx(ox + pw / 2, oy - 15, 'Ancho ' + fmt(W), 'middle', 'var(--txt,#2a2620)');
    g += ln(ox + pw + 12, oy, ox + pw + 12, oy + ph, '#8a8478') + tx(ox + pw + 18, oy + ph / 2, 'Alto ' + fmt(H), 'start', 'var(--txt,#2a2620)');
    if (d) {
      // medidas rebajadas, en dorado
      const ancs = []; if (entre) ancs.push('Tapa'); if (!bajo) ancs.push('Base'); if (!pega) ancs.push('Fondo');
      if (ancs.length) g += ln(ox + ts, oy + ph + 12, ox + pw - ts, oy + ph + 12, ORO, 2) +
        tx(ox + pw / 2, oy + ph + 27, unir(ancs) + ': ancho − 2 × grosor = ' + fmt(W - 2 * t), 'middle', 'var(--txt,#2a2620)');
      const k = (entre ? 0 : 1) + (bajo ? 1 : 0);                          // grosores que pierde el alto del lateral
      g += ln(ox - 12, yl0, ox - 12, yl1, ORO, 2) +
        vert(ox - 18, yl0 + (yl1 - yl0) / 2, k === 0 ? 'Lateral: alto completo = ' + fmt(H)
          : k === 1 ? 'Lateral: alto − grosor = ' + fmt(H - t) : 'Lateral: alto − 2 × grosor = ' + fmt(H - 2 * t));
    } else {
      // sin descuento: el lateral y la base completos se cruzarían con otras piezas
      const sobra = 'fill="' + ROJO + '" fill-opacity=".28" stroke="' + ROJO + '" stroke-width="1.5" stroke-dasharray="4 3"';
      g += r(ox, oy, ts, ts, sobra) + r(ox + pw - ts, oy, ts, ts, sobra);                         // lateral completo cruza la tapa
      g += r(ox, oy + ph - ts, ts, ts, sobra) + r(ox + pw - ts, oy + ph - ts, ts, ts, sobra);     // base completa cruza los laterales
      [[ox + ts / 2, oy + ts / 2], [ox + pw - ts / 2, oy + ts / 2], [ox + ts / 2, oy + ph - ts / 2], [ox + pw - ts / 2, oy + ph - ts / 2]]
        .forEach(c => { g += '<circle cx="' + red(c[0]) + '" cy="' + red(c[1]) + '" r="' + red(ts * 1.9) + '" fill="none" stroke="' + ROJO + '" stroke-width="1.5"/>'; });  // aro para que se vea
      g += tx(ox + pw / 2, oy + ph + 27, 'En rojo: lo que se cruza si se corta con las medidas totales', 'middle', ROJO);
    }
    return '<svg viewBox="0 0 ' + VW + ' ' + VH + '" role="img" aria-label="Esquema en corte frontal de la mesa de noche, ' +
      (d ? 'con descuento del grosor de la lámina, tapa ' + (entre ? 'entre los laterales' : 'encima de los laterales') +
        ', base ' + (bajo ? 'bajo los laterales' : 'entre los laterales') : 'sin descuento del grosor de la lámina') + '">' + g + '</svg>';
  }

  /* ---------- esquema en corte lateral (donde queda el fondo trasero) ---------- */
  function esquemaLateral(id, medidas, op) {
    op = op || {};
    if (id !== 'mesa_noche' || !op.descontar) return '';
    const t = num(op.grosor) || 15, pega = op.fondo === 'fuera';
    const D = num(medidas && medidas.fondo), H = num(medidas && medidas.alto);
    if (!D || !H || D <= t || H <= 2 * t) return '';
    const fmt = typeof op.fmt === 'function' ? op.fmt : (v => String(red(v)));
    const VW = 400, VH = 300, s = Math.min(250 / D, 200 / H);
    const pd = D * s, ph = H * s, ts = Math.max(t * s, 5);
    const ox = (VW - pd) / 2, oy = 34, dpx = pega ? pd - ts : pd;     // fondo dibujado de la tapa y la base
    let g = '';
    g += r(ox, oy, dpx, ts, PIEZA);                                    // tapa
    g += r(ox, oy + ph - ts, dpx, ts, PIEZA);                          // base
    g += pega ? r(ox + pd - ts, oy, ts, ph, PIEZA)                     // fondo trasero cubriendo, de arriba a abajo
      : r(ox + pd - ts, oy + ts, ts, ph - 2 * ts, PIEZA);              // fondo trasero embutido, entre la base y la tapa
    // medidas totales
    g += ln(ox, oy - 10, ox + pd, oy - 10, '#8a8478') + tx(ox + pd / 2, oy - 15, 'Fondo ' + fmt(D), 'middle', 'var(--txt,#2a2620)');
    g += ln(ox - 12, oy, ox - 12, oy + ph, '#8a8478') + vert(ox - 18, oy + ph / 2, 'Alto ' + fmt(H));
    g += tx(ox, oy + ph + 14, 'Frente', 'start', '#8a8478', 10) + tx(ox + pd, oy + ph + 14, 'Atrás', 'end', '#8a8478', 10);
    // medidas rebajadas, en dorado
    g += ln(ox, oy + ph + 22, ox + dpx, oy + ph + 22, ORO, 2) +
      tx(ox + pd / 2, oy + ph + 37, 'Tapa y base: fondo = ' + fmt(pega ? D - t : D), 'middle', 'var(--txt,#2a2620)');
    const y0 = pega ? oy : oy + ts, y1 = pega ? oy + ph : oy + ph - ts;
    g += ln(ox + pd + 12, y0, ox + pd + 12, y1, ORO, 2) +
      vert(ox + pd + 18, y0 + (y1 - y0) / 2, 'Fondo trasero: alto = ' + fmt(pega ? H : H - 2 * t));
    return '<svg viewBox="0 0 ' + VW + ' ' + VH + '" role="img" aria-label="Esquema en corte lateral de la mesa de noche, con el fondo trasero ' +
      (pega ? 'pegado atrás, cubriendo' : 'embutido entre los laterales') + '">' + g + '</svg>';
  }

  const api = { VERSION, lista, generar, comparar, esquema, esquemaLateral };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else raiz.DespiecePlantillas = api;
})(typeof self !== 'undefined' ? self : this);
