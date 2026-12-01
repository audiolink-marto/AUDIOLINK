/* DESPIECE RH · despiece-motor.js · v1.0
   v1.0 (archivo nuevo): motor de corte de lado a lado (seccionadora). Solo cálculo: sin
   Firebase, sin DOM, sin precios. Reutilizable.

   USO (navegador): <script src="despiece-motor.js"></script>
     const r = DespieceMotor.calcular({ laminas, piezas, parametros });
   USO (node): const M = require('./despiece-motor.js');

   UNIDADES: todo en milímetros y mm². La pantalla convierte cm <-> mm.

   ENTRADA
     laminas:  [{ id, nombre, largo, ancho, espesor, veta }]   veta: 'sin' | 'largo' | 'ancho'
     piezas:   [{ id, nombre, materialId, largo, ancho, cantidad, veta, canto }]
               veta: 'respetar' (por defecto) | 'libre'
               canto: { l1, l2, a1, a2 } (true/false). l1 y l2 = los dos lados que miden
               "largo"; a1 y a2 = los dos lados que miden "ancho".
               largo y ancho son las medidas FINALES (con canto puesto).
     parametros: ver DEFECTOS.

   CONVENCIONES
     - En el plano, x va sobre el largo de la lámina e y sobre el ancho.
     - Lámina con veta y pieza "respetar": el largo de la pieza sigue la veta.
       Lámina "sin" veta: todas las piezas pueden girar.
     - El refilado de cada lado ya incluye el paso de la sierra.
     - El kerf separa las partes de cada corte interior.
     - Cada corte atraviesa de lado a lado el pedazo que se está cortando.
     - El conteo de cortes incluye los 4 de refilado por lámina (si refilado > 0).
     - Descuento de canto (opcional): medida de corte = final - grosor por cada lado canteado.
     - Canto a comprar = suma de (medida final del lado + sobranteCanto) por lado canteado.

   LÍMITE: es una búsqueda por heurísticas; busca un buen acomodo, no garantiza el óptimo
   ni coincidir con el software del almacén. La misma entrada da siempre el mismo resultado. */
(function (raiz) {
  'use strict';

  const VERSION = '1.0';
  const EPS = 1e-6;

  const DEFECTOS = {
    kerf: 4,                // ESTIMADO
    refilado: 10,           // ESTIMADO, por lado
    descontarCanto: false,
    grosorCanto: 1,         // ESTIMADO
    sobranteCanto: 50,      // ESTIMADO, por lado canteado
    sobranteMin: 100,       // ESTIMADO: lado menor para considerar un sobrante aprovechable
    intentos: 400,          // ESTIMADO: pruebas aleatorias adicionales por material
    maxPiezas: 1000         // ESTIMADO: tope de unidades por cálculo
  };

  const LAMINA_DEFECTO = { id: 'm1', nombre: 'RH', largo: 2440, ancho: 1830, espesor: 15, veta: 'sin' };

  const red = v => Math.round(v * 1000) / 1000;
  const num = (v, d) => (v === '' || v === null || v === undefined || !isFinite(+v)) ? d : +v;

  /* ---------- aleatorio con semilla (resultado repetible) ---------- */
  function azar(semilla) {
    let s = semilla >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ---------- órdenes, criterios de ubicación y de división ---------- */
  const ORDENES = [
    (a, b) => b.area - a.area || b.mayor - a.mayor,
    (a, b) => b.mayor - a.mayor || b.menor - a.menor,
    (a, b) => b.menor - a.menor || b.mayor - a.mayor,
    (a, b) => b.largoC - a.largoC || b.anchoC - a.anchoC,
    (a, b) => b.anchoC - a.anchoC || b.largoC - a.largoC,
    (a, b) => (b.largoC + b.anchoC) - (a.largoC + a.anchoC)
  ];

  // menor puntaje = mejor hueco
  const AJUSTES = [
    (r, w, h) => r.w * r.h - w * h,
    (r, w, h) => Math.min(r.w - w, r.h - h),
    (r, w, h) => Math.max(r.w - w, r.h - h),
    (r) => r.y * 1e6 + r.x,
    (r) => r.x * 1e6 + r.y
  ];

  // true = primer corte vertical (x constante); false = primero horizontal
  const DIVISIONES = [
    (r, w, h) => (r.w - w) <= (r.h - h),
    (r, w, h) => (r.w - w) > (r.h - h),
    (r, w, h, k) => {
      const rw = Math.max(0, r.w - w - k), rh = Math.max(0, r.h - h - k);
      return Math.max(rw * r.h, w * rh) >= Math.max(r.w * rh, rw * h);
    },
    () => true,
    () => false
  ];

  /* ---------- una pasada de acomodo ---------- */
  function acomodar(unidades, util, k, ajuste, division, rnd) {
    const hojas = [];
    for (const u of unidades) {
      let mejor = null;
      for (let i = 0; i < hojas.length; i++) {
        const libres = hojas[i].libres;
        for (let j = 0; j < libres.length; j++) {
          const r = libres[j];
          for (const o of u.orient) {
            if (o.w > r.w + EPS || o.h > r.h + EPS) continue;
            let p = ajuste(r, o.w, o.h);
            if (rnd) p += rnd() * 1e-3;
            if (!mejor || p < mejor.p) mejor = { p, i, j, o };
          }
        }
      }
      if (!mejor) {
        const hoja = { libres: [{ x: util.x, y: util.y, w: util.w, h: util.h }], piezas: [], cortes: [] };
        hojas.push(hoja);
        let sel = null;
        for (const o of u.orient) {
          if (o.w > util.w + EPS || o.h > util.h + EPS) continue;
          let p = ajuste(hoja.libres[0], o.w, o.h);
          if (rnd) p += rnd() * 1e-3;
          if (!sel || p < sel.p) sel = { p, o };
        }
        mejor = { i: hojas.length - 1, j: 0, o: sel.o };
      }
      const hoja = hojas[mejor.i];
      const r = hoja.libres.splice(mejor.j, 1)[0];
      const w = mejor.o.w, h = mejor.o.h;
      hoja.piezas.push({ u, x: r.x, y: r.y, w, h, rotada: mejor.o.rotada });

      const sobraX = r.w - w > EPS, sobraY = r.h - h > EPS;
      const vertical = rnd && rnd() < 0.15 ? rnd() < 0.5 : division(r, w, h, k);
      const libre = (x, y, lw, lh) => { if (lw > EPS && lh > EPS) hoja.libres.push({ x, y, w: lw, h: lh }); };
      const corteV = alto => hoja.cortes.push({ x1: r.x + w, y1: r.y, x2: r.x + w, y2: r.y + alto });
      const corteH = ancho => hoja.cortes.push({ x1: r.x, y1: r.y + h, x2: r.x + ancho, y2: r.y + h });
      if (vertical) {
        if (sobraX) { corteV(r.h); libre(r.x + w + k, r.y, r.w - w - k, r.h); }
        if (sobraY) { corteH(w); libre(r.x, r.y + h + k, w, r.h - h - k); }
      } else {
        if (sobraY) { corteH(r.w); libre(r.x, r.y + h + k, r.w, r.h - h - k); }
        if (sobraX) { corteV(h); libre(r.x + w + k, r.y, r.w - w - k, h); }
      }
    }
    return hojas;
  }

  /* menos láminas > lámina menos llena lo más vacía > sobrante más grande > menos cortes */
  function calificar(hojas) {
    let minUsada = Infinity, mayorLibre = 0, cortes = 0;
    for (const h of hojas) {
      let usada = 0;
      for (const p of h.piezas) usada += p.w * p.h;
      minUsada = Math.min(minUsada, usada);
      for (const r of h.libres) mayorLibre = Math.max(mayorLibre, r.w * r.h);
      cortes += h.cortes.length;
    }
    return [hojas.length, Math.round(minUsada), -Math.round(mayorLibre), cortes];
  }

  function esMejor(a, b) {
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] < b[i];
    return false;
  }

  function optimizar(unidades, util, k, intentos) {
    let mejor = null, nota = null;
    const probar = hojas => {
      const n = calificar(hojas);
      if (!mejor || esMejor(n, nota)) { mejor = hojas; nota = n; }
    };
    for (const ord of ORDENES) {
      const lista = unidades.slice().sort(ord);
      for (const aj of AJUSTES) for (const dv of DIVISIONES) probar(acomodar(lista, util, k, aj, dv, null));
    }
    const rnd = azar(20261128);
    // con muchas piezas se reducen las pruebas para no bloquear el celular
    const n = Math.round(intentos * Math.min(1, 100 / Math.max(1, unidades.length)));
    for (let t = 0; t < n; t++) {
      const lista = unidades.slice().sort(ORDENES[t % ORDENES.length]);
      const saltos = 1 + Math.floor(rnd() * Math.max(1, lista.length / 3));
      for (let s = 0; s < saltos; s++) {
        const a = Math.floor(rnd() * lista.length);
        const b = Math.min(lista.length - 1, a + 1 + Math.floor(rnd() * 3));
        const tmp = lista[a]; lista[a] = lista[b]; lista[b] = tmp;
      }
      probar(acomodar(lista, util, k, AJUSTES[Math.floor(rnd() * AJUSTES.length)],
        DIVISIONES[Math.floor(rnd() * DIVISIONES.length)], rnd));
    }
    return mejor || [];
  }

  /* ---------- cálculo principal ---------- */
  function calcular(entrada) {
    entrada = entrada || {};
    const e = entrada.parametros || {};
    const P = {
      kerf: num(e.kerf, DEFECTOS.kerf),
      refilado: num(e.refilado, DEFECTOS.refilado),
      descontarCanto: !!e.descontarCanto,
      grosorCanto: num(e.grosorCanto, DEFECTOS.grosorCanto),
      sobranteCanto: num(e.sobranteCanto, DEFECTOS.sobranteCanto),
      sobranteMin: num(e.sobranteMin, DEFECTOS.sobranteMin),
      intentos: num(e.intentos, DEFECTOS.intentos),
      maxPiezas: num(e.maxPiezas, DEFECTOS.maxPiezas)
    };
    const errores = [], noCaben = [], hojasSalida = [], porMaterial = [];
    const canto = { lados: 0, netoMm: 0, conSobranteMm: 0, metros: 0 };
    const salida = () => ({ version: VERSION, parametros: P, laminas: hojasSalida, porMaterial, noCaben, errores, canto, totales: totales(hojasSalida) });

    for (const c of ['kerf', 'refilado', 'grosorCanto', 'sobranteCanto', 'sobranteMin'])
      if (P[c] < 0) errores.push({ piezaId: null, mensaje: 'El parámetro "' + c + '" no puede ser negativo.' });
    if (errores.length) return salida();

    const materiales = (entrada.laminas && entrada.laminas.length ? entrada.laminas : [LAMINA_DEFECTO])
      .map((m, i) => ({
        id: m.id || 'm' + (i + 1), nombre: m.nombre || '', largo: num(m.largo, 0), ancho: num(m.ancho, 0),
        espesor: num(m.espesor, 0), veta: (m.veta === 'largo' || m.veta === 'ancho') ? m.veta : 'sin'
      }));

    const grupos = new Map(materiales.map(m => [m.id, []]));
    let total = 0;
    (entrada.piezas || []).forEach((p, i) => {
      const id = p.id || 'p' + (i + 1), nombre = p.nombre || ('Pieza ' + (i + 1));
      const mal = mensaje => errores.push({ piezaId: id, mensaje: nombre + ': ' + mensaje });
      const matId = p.materialId || materiales[0].id;
      const mat = materiales.find(m => m.id === matId);
      if (!mat) return mal('el material no existe.');
      const largo = num(p.largo, 0), ancho = num(p.ancho, 0), cantidad = num(p.cantidad, 1);
      if (!(largo > 0 && ancho > 0)) return mal('largo y ancho deben ser mayores que cero.');
      if (!(cantidad >= 1 && Number.isInteger(cantidad))) return mal('la cantidad debe ser un número entero desde 1.');
      const c = p.canto || {};
      const g = P.descontarCanto ? P.grosorCanto : 0;
      const largoC = red(largo - g * (!!c.a1 + !!c.a2));
      const anchoC = red(ancho - g * (!!c.l1 + !!c.l2));
      if (!(largoC > 0 && anchoC > 0)) return mal('con el descuento de canto la medida de corte queda en cero o menos.');
      total += cantidad;
      if (total > P.maxPiezas) return mal('se supera el tope de ' + P.maxPiezas + ' unidades.');

      const util = { w: mat.largo - 2 * P.refilado, h: mat.ancho - 2 * P.refilado };
      const veta = p.veta === 'libre' ? 'libre' : 'respetar';
      const normal = { w: largoC, h: anchoC, rotada: false };
      const girada = { w: anchoC, h: largoC, rotada: true };
      let orient;
      if (mat.veta !== 'sin' && veta === 'respetar') orient = [mat.veta === 'largo' ? normal : girada];
      else orient = Math.abs(largoC - anchoC) < EPS ? [normal] : [normal, girada];
      orient = orient.filter(o => o.w <= util.w + EPS && o.h <= util.h + EPS);
      if (!orient.length) {
        const motivo = (mat.veta !== 'sin' && veta === 'respetar') ? 'No cabe respetando la veta.' : 'Es más grande que el área útil de la lámina.';
        return noCaben.push({ piezaId: id, nombre, materialId: mat.id, largoCorte: largoC, anchoCorte: anchoC, cantidad, motivo });
      }
      // el canto solo se suma para piezas que sí se pueden cortar
      [[c.l1, largo], [c.l2, largo], [c.a1, ancho], [c.a2, ancho]].forEach(([si, mm]) => {
        if (!si) return;
        canto.lados += cantidad;
        canto.netoMm += mm * cantidad;
        canto.conSobranteMm += (mm + P.sobranteCanto) * cantidad;
      });
      for (let n = 1; n <= cantidad; n++) {
        grupos.get(mat.id).push({
          piezaId: id, nombre, copia: n, largo, ancho, largoC, anchoC, veta, orient,
          canto: { l1: !!c.l1, l2: !!c.l2, a1: !!c.a1, a2: !!c.a2 },
          area: largoC * anchoC, mayor: Math.max(largoC, anchoC), menor: Math.min(largoC, anchoC)
        });
      }
    });
    canto.netoMm = red(canto.netoMm);
    canto.conSobranteMm = red(canto.conSobranteMm);
    canto.metros = red(canto.conSobranteMm / 1000);
    if (total > P.maxPiezas) return salida();

    for (const mat of materiales) {
      const unidades = grupos.get(mat.id);
      if (!unidades.length) continue;
      const util = { x: P.refilado, y: P.refilado, w: mat.largo - 2 * P.refilado, h: mat.ancho - 2 * P.refilado };
      const hojas = optimizar(unidades, util, P.kerf, P.intentos);
      // primero las láminas más llenas
      hojas.sort((a, b) => areaDe(b.piezas) - areaDe(a.piezas));
      const propias = hojas.map(h => armarHoja(h, mat, util, P));
      propias.forEach(h => { h.numero = hojasSalida.length + 1; hojasSalida.push(h); });
      porMaterial.push(Object.assign({ materialId: mat.id, nombre: mat.nombre }, totales(propias)));
    }
    return salida();
  }

  const areaDe = lista => lista.reduce((s, p) => s + p.w * p.h, 0);

  function armarHoja(h, mat, util, P) {
    const cortes = [];
    if (P.refilado > 0) {
      const r = P.refilado, L = mat.largo, A = mat.ancho;
      cortes.push({ tipo: 'refilado', x1: 0, y1: r, x2: L, y2: r });
      cortes.push({ tipo: 'refilado', x1: 0, y1: A - r, x2: L, y2: A - r });
      cortes.push({ tipo: 'refilado', x1: r, y1: r, x2: r, y2: A - r });
      cortes.push({ tipo: 'refilado', x1: L - r, y1: r, x2: L - r, y2: A - r });
    }
    h.cortes.forEach(c => cortes.push({ tipo: 'corte', x1: red(c.x1), y1: red(c.y1), x2: red(c.x2), y2: red(c.y2) }));
    cortes.forEach((c, i) => { c.orden = i + 1; });

    const piezas = h.piezas.map(p => ({
      piezaId: p.u.piezaId, nombre: p.u.nombre, copia: p.u.copia,
      x: red(p.x), y: red(p.y), w: red(p.w), h: red(p.h), rotada: p.rotada,
      largo: p.u.largo, ancho: p.u.ancho, largoCorte: p.u.largoC, anchoCorte: p.u.anchoC,
      veta: p.u.veta, canto: p.u.canto
    }));
    const sobrantes = h.libres.map(r => ({
      x: red(r.x), y: red(r.y), w: red(r.w), h: red(r.h),
      aprovechable: Math.min(r.w, r.h) >= P.sobranteMin - EPS
    })).sort((a, b) => b.w * b.h - a.w * a.h);

    const area = mat.largo * mat.ancho;
    const areaPiezas = areaDe(piezas);
    const areaSobrantes = areaDe(sobrantes.filter(s => s.aprovechable));
    return {
      materialId: mat.id, nombre: mat.nombre, largo: mat.largo, ancho: mat.ancho, espesor: mat.espesor, veta: mat.veta,
      util: { x: util.x, y: util.y, w: util.w, h: util.h },
      piezas, cortes, sobrantes, numCortes: cortes.length,
      area, areaPiezas: red(areaPiezas), areaSobrantes: red(areaSobrantes),
      areaPerdida: red(area - areaPiezas - areaSobrantes),
      aprovechamiento: area ? red(areaPiezas / area * 100) : 0
    };
  }

  function totales(hojas) {
    const t = { numLaminas: hojas.length, numPiezas: 0, numCortes: 0, area: 0, areaPiezas: 0, areaSobrantes: 0, areaPerdida: 0, aprovechamiento: 0 };
    for (const h of hojas) {
      t.numPiezas += h.piezas.length;
      t.numCortes += h.numCortes;
      t.area += h.area;
      t.areaPiezas += h.areaPiezas;
      t.areaSobrantes += h.areaSobrantes;
      t.areaPerdida += h.areaPerdida;
    }
    ['area', 'areaPiezas', 'areaSobrantes', 'areaPerdida'].forEach(c => { t[c] = red(t[c]); });
    t.aprovechamiento = t.area ? red(t.areaPiezas / t.area * 100) : 0;
    return t;
  }

  const api = { VERSION, DEFECTOS, LAMINA_DEFECTO, calcular };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else raiz.DespieceMotor = api;
})(typeof self !== 'undefined' ? self : this);
