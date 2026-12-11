/* DESPIECE RH · despiece-modulos.js · v0.2
   CHANGELOG
   v0.2 (aprobado: «DALE» al plan de huecos): la muesca pasa de «cajas en L» a HUECO dentro de la caja. Cambia la salida `cajas`: ahora hay UNA caja por pieza (2 laterales + dintel) y la muesca va en `huecos` (relativos a la caja: x, y, z, w, d, h). Piezas, cruce, cantos, notas de muesca y avisos salen IDÉNTICOS a la v0.1.
     - Función nueva DespieceModulos.restar(caja, huecos) -> [{x,y,z,w,d,h}] (absolutas): resta los huecos de la caja y devuelve las cajas que quedan (hasta 6 por hueco). Sirve para el 3D del boceto.
     - Ids de caja: <id>.lat-izq, <id>.lat-der, <id>.dintel (antes había .cuerpo/.ala/.sup/.inf/.tope-*).
   v0.1 (aprobado: «OK» al resumen del Marco de puerta; escalón optativo con tapacanto de 2" o lámina): módulo nuevo con UN solo tipo, «marco-puerta». NO modifica el motor ni lee sus archivos; recibe los parámetros del módulo y entrega piezas y cajas.
     - Marco = dos laterales + un dintel ENCIMA de los laterales (atornillado). Ejes de Marto: x ancho, y profundidad, z altura (w = x, d = y, h = z).
       De frente cada listón se ve de `grosor` (40) y `ancho` (200) es la profundidad. Dintel: largo = vano + 2 × grosor.
     - Muesca (optativa, se corta en el taller): baja `muescaBaja` (20) del grosor; el escalón negativo mide `escalon` (40) de la profundidad. Va en el borde interior de los laterales y sigue por debajo del dintel (por defecto solo entre laterales).
       Sale en la lista de corte como UNA pieza con nota `muesca`; las cajas la llevan como hueco (ver v0.2).
     - Cantos: canto trasero (cinta de 2" = 50.8 mm, se refila) en la cara trasera de cada listón; los de la muesca (dos paredes y el frente del escalón = 3) van anotados en `muesca.cantos`.
     - Acabado del escalón (optativo): 'ninguno' | 'tapacanto' (cinta de 2", por defecto) | 'lamina' (sale como pieza aparte).
     - Lámina de acabado con veta (optativa): una por listón, del tamaño del frente grande (largo × ancho). Sale en la lista de corte con matRol 'acabado'; NO se dibuja en cajas (grosor sin definir).
     - Campos nuevos y OPTATIVOS en la pieza: `grosor` y `muesca:{ancho,baja,largo,cantos,acabado,cinta,lado}`. Las piezas que no los traen quedan como siempre.
     - Todos los valores que no dio Marto son ESTIMADO (vano, lado de la muesca, qué cara lleva la lámina, cuál canto del listón es el «trasero»).
     - NO incluye: conteo de tornillos, inglete, dibujo de la lámina, precio de la lámina (pendiente v1.6 de segundo material), conexión con despiece.html ni con boceto-canvas (paso siguiente).
   API
     DespieceModulos.VERSION
     DespieceModulos.tipos() -> ['marco-puerta']
     DespieceModulos.parametrosIniciales(tipo) -> [{ id, etiqueta, valor, nota }]   (copia; mm, o texto / true-false)
     DespieceModulos.calcular(modulo, op)
        modulo: { id?, tipo:'marco-puerta', params:{ id: valor } }   (los params que falten salen de parametrosIniciales)
        -> { ok, version, piezas, cruce, cajas, avisos, aplicable }
           piezas = [{ rol, matRol, nombre, largo, ancho, grosor, cantidad, veta, canto, muesca? }]
           cruce  = [{ pieza (índice en piezas), cajas:[ids] }]
           cajas  = [{ id, rol, x, y, z, w, h, d, huecos? }]   mm; x ancho, y profundidad, z altura desde el piso; huecos = [{x,y,z,w,d,h}] relativos a la caja (la muesca)
           DespieceModulos.restar(caja, huecos) -> cajas absolutas que quedan
           avisos = [{ nivel:'error'|'aviso', codigo, texto }]   aplicable = no hay errores
*/
(function (raiz) {
  'use strict';
  const VERSION = '0.2';
  const EPS = 1e-6;
  const red = v => Math.round(v * 1000) / 1000;
  const num = v => (v === '' || v == null || typeof v === 'boolean' || !isFinite(+v)) ? NaN : +v;
  const PUL = 50.8;   // 2 pulgadas en mm (dato de Marto)
  const PARAMS = {
    'marco-puerta': [
      { id: 'anchoVano', etiqueta: 'Ancho del vano', valor: 900, nota: 'luz libre entre laterales' },                                  // ESTIMADO
      { id: 'altoVano', etiqueta: 'Alto del vano', valor: 2100, nota: 'alto de los laterales; el dintel va encima' },                   // ESTIMADO
      { id: 'grosor', etiqueta: 'Grosor del listón', valor: 40, nota: 'lo que se ve de frente (lámina de 40 mm)' },
      { id: 'ancho', etiqueta: 'Ancho del listón', valor: 200, nota: 'frente grande de la foto = profundidad; optativo por diseño' },
      { id: 'cantoTrasero', etiqueta: 'Canto trasero', valor: true, nota: 'cinta de 2" en la cara trasera' },
      { id: 'anchoCinta', etiqueta: 'Ancho de la cinta', valor: PUL, nota: '2 pulgadas; se refila' },
      { id: 'muesca', etiqueta: 'Muesca', valor: true, nota: 'optativa; se corta en el taller' },
      { id: 'muescaBaja', etiqueta: 'La muesca baja', valor: 20, nota: 'según el grosor de la puerta' },
      { id: 'escalon', etiqueta: 'Escalón negativo', valor: 40, nota: 'ancho del escalón' },
      { id: 'escalonAcabado', etiqueta: 'Acabado del escalón', valor: 'tapacanto', nota: 'ninguno | tapacanto | lamina' },
      { id: 'muescaLado', etiqueta: 'Lado de la muesca', valor: 'frente', nota: 'frente | trasero' },                                  // ESTIMADO
      { id: 'muescaDintel', etiqueta: 'Muesca en el dintel', valor: 'entre', nota: 'entre (solo entre laterales) | todo (todo el largo)' }, // ESTIMADO
      { id: 'lamina', etiqueta: 'Lámina de acabado con veta', valor: true, nota: 'cubre el frente grande de cada listón' }
    ]
  };
  const TEXTO = { escalonAcabado: ['ninguno', 'tapacanto', 'lamina'], muescaLado: ['frente', 'trasero'], muescaDintel: ['entre', 'todo'] };
  const LOG = ['cantoTrasero', 'muesca', 'lamina'];
  // resta los huecos (relativos a la caja) y devuelve las cajas que quedan (absolutas)
  function restar(c, hs) {
    let L = [{ x: c.x, y: c.y, z: c.z, w: c.w, d: c.d, h: c.h }];
    (hs || []).forEach(q => {
      const Q = { x0: c.x + q.x, x1: c.x + q.x + q.w, y0: c.y + q.y, y1: c.y + q.y + q.d, z0: c.z + q.z, z1: c.z + q.z + q.h }, N = [];
      L.forEach(b => {
        const B = { x0: b.x, x1: b.x + b.w, y0: b.y, y1: b.y + b.d, z0: b.z, z1: b.z + b.h };
        if (Q.x0 >= B.x1 - EPS || Q.x1 <= B.x0 + EPS || Q.y0 >= B.y1 - EPS || Q.y1 <= B.y0 + EPS || Q.z0 >= B.z1 - EPS || Q.z1 <= B.z0 + EPS) { N.push(b); return; }
        const K = { x0: Math.max(B.x0, Q.x0), x1: Math.min(B.x1, Q.x1), y0: Math.max(B.y0, Q.y0), y1: Math.min(B.y1, Q.y1), z0: Math.max(B.z0, Q.z0), z1: Math.min(B.z1, Q.z1) };
        const add = (x0, x1, y0, y1, z0, z1) => { if (x1 - x0 > EPS && y1 - y0 > EPS && z1 - z0 > EPS) N.push({ x: red(x0), y: red(y0), z: red(z0), w: red(x1 - x0), d: red(y1 - y0), h: red(z1 - z0) }); };
        add(B.x0, K.x0, B.y0, B.y1, B.z0, B.z1); add(K.x1, B.x1, B.y0, B.y1, B.z0, B.z1);
        add(K.x0, K.x1, B.y0, K.y0, B.z0, B.z1); add(K.x0, K.x1, K.y1, B.y1, B.z0, B.z1);
        add(K.x0, K.x1, K.y0, K.y1, B.z0, K.z0); add(K.x0, K.x1, K.y0, K.y1, K.z1, B.z1);
      });
      L = N;
    });
    return L;
  }
  const tipos = () => Object.keys(PARAMS);
  const parametrosIniciales = tipo => (PARAMS[tipo] || []).map(x => Object.assign({}, x));
  const C0 = { l1: false, l2: false, a1: false, a2: false };

  function calcular(modulo, op) {
    const out = { ok: true, version: VERSION, piezas: [], cruce: [], cajas: [], avisos: [], aplicable: true };
    const av = (nivel, codigo, texto) => out.avisos.push({ nivel, codigo, texto });
    const fin = () => { out.aplicable = !out.avisos.some(a => a.nivel === 'error'); if (!out.aplicable) out.ok = false; return out; };
    const m = modulo || {}, tipo = m.tipo, pid = String(m.id == null || m.id === '' ? 'm' : m.id);
    if (!PARAMS[tipo]) { av('error', 'tipo', 'El tipo de módulo «' + tipo + '» no existe.'); return fin(); }
    const P = {}; PARAMS[tipo].forEach(x => { P[x.id] = x.valor; });
    const ps = m.params || {};
    Object.keys(ps).forEach(k => {
      if (!(k in P)) { av('error', 'parametro', 'El parámetro «' + k + '» no existe.'); return; }
      if (LOG.indexOf(k) >= 0) { if (typeof ps[k] !== 'boolean') av('error', 'parametro', 'El parámetro «' + k + '» debe ser sí o no.'); else P[k] = ps[k]; return; }
      if (TEXTO[k]) { if (TEXTO[k].indexOf(ps[k]) < 0) av('error', 'parametro', 'El parámetro «' + k + '» debe ser uno de: ' + TEXTO[k].join(', ') + '.'); else P[k] = ps[k]; return; }
      const v = num(ps[k]); if (!(v > 0)) av('error', 'parametro', 'El parámetro «' + k + '» debe ser un número mayor que 0.'); else P[k] = v;
    });
    if (out.avisos.length) return fin();
    const g = P.grosor, A = P.ancho, V = P.anchoVano, H = P.altoVano, mu = P.muesca, baja = P.muescaBaja, esc = P.escalon;
    if (mu && !(baja < g)) av('error', 'muesca_baja', 'La muesca baja ' + red(baja) + ' mm y el listón tiene ' + red(g) + ' mm de grosor: tiene que bajar menos que el grosor.');
    if (mu && !(esc < A)) av('error', 'muesca_escalon', 'El escalón mide ' + red(esc) + ' mm y el listón tiene ' + red(A) + ' mm de ancho: tiene que ser menor que el ancho.');
    if (out.avisos.length) return fin();

    const juntar = {};
    const suma = (q, ids) => {
      const k = q.rol + '|' + red(q.largo) + '|' + red(q.ancho) + '|' + red(q.grosor);
      if (juntar[k]) { juntar[k].q.cantidad += q.cantidad; juntar[k].c.cajas.push(...ids); return; }
      const pieza = Object.assign({ matRol: 'principal', veta: 'respetar' }, q, { largo: red(q.largo), ancho: red(q.ancho), grosor: red(q.grosor) });
      if (pieza.muesca === undefined) delete pieza.muesca;
      out.piezas.push(pieza); const cr = { pieza: out.piezas.length - 1, cajas: ids.slice() }; out.cruce.push(cr); juntar[k] = { q: pieza, c: cr };
    };
    const caja = (sid, rol, x, y, z, w, d, h, hs) => { const id = pid + '.' + sid, c = { id, rol, x: red(x), y: red(y), z: red(z), w: red(w), h: red(h), d: red(d) }; if (hs && hs.length) c.huecos = hs; out.cajas.push(c); return id; };
    const nota = largo => mu ? { ancho: esc, baja, largo, cantos: 3, acabado: P.escalonAcabado, cinta: P.escalonAcabado === 'tapacanto' ? P.anchoCinta : 0, lado: P.muescaLado } : null;
    const canto = () => Object.assign({}, C0, { l2: !!P.cantoTrasero });
    const y0 = P.muescaLado === 'frente' ? 0 : A - esc;   // franja de la muesca: desde y0, esc de ancho

    // una caja por pieza; la muesca va como hueco relativo a la caja (lado interior: +x en el izquierdo, −x en el derecho)
    const hu = (x, w, z, h) => mu ? [{ x: red(x), y: red(y0), z: red(z), w: red(w), d: red(esc), h: red(h) }] : [];
    [['izq', 0, g - baja], ['der', V + g, 0]].forEach(([n, x0, hx]) => {
      suma({ rol: 'marco-lateral', nombre: 'Lateral del marco', largo: H, ancho: A, grosor: g, cantidad: 1, canto: canto(), muesca: nota(H) || undefined }, [caja('lat-' + n, 'marco-lateral', x0, 0, 0, g, A, H, hu(hx, baja, 0, H))]);
    });
    // dintel encima de los laterales; con 'todo' la muesca corre todo el largo, con 'entre' solo entre laterales
    const Ld = V + 2 * g, todo = P.muescaDintel === 'todo';
    suma({ rol: 'marco-dintel', nombre: 'Dintel del marco', largo: Ld, ancho: A, grosor: g, cantidad: 1, canto: canto(), muesca: nota(todo ? Ld : V) || undefined }, [caja('dintel', 'marco-dintel', 0, 0, H, Ld, A, g, hu(todo ? 0 : g, todo ? Ld : V, 0, baja))]);

    // láminas de acabado (solo lista de corte)
    if (P.lamina) {
      suma({ rol: 'lamina-acabado', matRol: 'acabado', nombre: 'Lámina de acabado (laterales)', largo: H, ancho: A, grosor: 0, cantidad: 2, canto: Object.assign({}, C0) }, []);
      suma({ rol: 'lamina-acabado', matRol: 'acabado', nombre: 'Lámina de acabado (dintel)', largo: Ld, ancho: A, grosor: 0, cantidad: 1, canto: Object.assign({}, C0) }, []);
    }
    if (mu && P.escalonAcabado === 'lamina') {
      suma({ rol: 'lamina-escalon', matRol: 'acabado', nombre: 'Lámina del escalón (laterales)', largo: H, ancho: esc, grosor: 0, cantidad: 2, canto: Object.assign({}, C0) }, []);
      suma({ rol: 'lamina-escalon', matRol: 'acabado', nombre: 'Lámina del escalón (dintel)', largo: todo ? Ld : V, ancho: esc, grosor: 0, cantidad: 1, canto: Object.assign({}, C0) }, []);
    }
    if (P.lamina) av('aviso', 'lamina_sin_dibujo', 'Las láminas de acabado salen en la lista de corte pero no se dibujan (su grosor no está definido).');
    return fin();
  }

  const api = { VERSION, tipos, parametrosIniciales, calcular, restar };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else raiz.DespieceModulos = api;
})(typeof self !== 'undefined' ? self : this);
