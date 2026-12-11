/* DESPIECE RH · despiece-accesorios.js · v0.2
   CHANGELOG
   v0.2 (aprobado: «ok», con el id conservado en ejes.geometria): GLOSARIO DE EJES. Se AGREGA la salida `ejes` con la convención de Marto (x ancho, y profundidad, z altura; 2D en u, v, du, dv); NADA de lo anterior cambia.
     - out.ejes = { cajas, geometria:{frontal} }:
         cajas            = las mismas de `cajas`, con y y z intercambiadas: y = profundidad (la z vieja), z = altura desde el piso (la y vieja). x, w, h, d, id, rol y espacioId no cambian.
                            Las puertas y frentes SOBREPUESTOS (z = −grosor en lo viejo) quedan con y = −grosor: delante de la caja, que empieza en y = 0. // POR VERIFICAR en el visor (igual que en la v0.1).
         geometria.frontal = los mismos rectángulos de `geometria.frontal`, con x → u, y → v, w → du, h → dv; rol e id se conservan (la página empareja con el id).
     - Se conservan SIN cambios `cajas`, `geometria`, `piezas`, `cruce`, `avisos`, `aplicable`, `ok` y todos los textos. El módulo sigue leyendo del motor lo de siempre (res.espacios, res.interior), así que funciona igual con despiece-espacios.js v0.8 o v0.9.
     - El cálculo NO se tocó: `ejes` se arma al final, copiando lo ya calculado. Con la misma entrada todo lo de la v0.1 sale idéntico (comparado v0.1 contra v0.2 y prueba-accesorios.js v0.2, grupo 8).
     - Formato de entrada y de lo guardado (diseno.accesorios, diseno.paramAccesorios): sin cambios. despiece.html NO cambia.
   v0.1 (aprobado: «APROBADO ASÍ»): módulo nuevo de PUERTAS y CAJONES que se pegan a un hueco (espacio libre) que ya calculó despiece-espacios.js. NO modifica el motor ni lee sus archivos: recibe lo que el motor entregó.
     - Un accesorio por hueco: { id, tipo:'puerta'|'cajon', en:<id del hueco>, modo:'sobrepuesta'|'semi'|'embutida', hojas:1|2 (solo puerta), largoCorredera? (solo cajón) }.
       'en' es el id del hueco como lo entrega el motor (c1.izquierda, c2.abajo...); el hueco único sin cortes es 'raiz'.
     - Puerta y frente de cajón usan la misma regla: sobrepuesta cubre el canto de los paneles vecinos; semi cubre la mitad de eso; embutida entra en el hueco con holgura.
       Lado exterior de la caja (lateral, tapa, base): solape = grosor − holgura perimetral. Lado interior (división o entrepaño compartido): solape = (grosor − holgura central) / 2, para que dos huecos vecinos nunca choquen.
     - Cajón: un cajón por hueco (para varios cajones se parten huecos con entrepaños). Medidas desde el hueco: ancho = hueco − 2 × holgura de corredera; alto = hueco − holgura de alto; largo = la corredera comercial más larga que quepa.
     - Todos los valores de partida son ESTIMADO y se pueden reemplazar con op.params (ver parametrosIniciales()); ninguno viene de una medida real del taller todavía.
     - NO incluye: conteo de herrajes (bisagras, correderas), orientación de la veta del cajón, ni la conexión con despiece.html (el módulo todavía no está conectado a la página).
     - Las cajas 3D de las puertas y frentes SOBREPUESTOS usan z negativo (delante de la caja, que empieza en z = 0). El visor no se ha probado con eso (ESTIMADO que lo soporta).
   API
     DespieceAccesorios.VERSION
     DespieceAccesorios.parametrosIniciales() -> [{ id, etiqueta, valor, nota }]   (copia; mm)
     DespieceAccesorios.calcular(datos, res, accesorios, op)
        datos: lo mismo que se le dio a DespieceEspacios.calcular (se leen caja, grosor, tapa, base, tapaBaja, baseSube)
        res: lo que devolvió DespieceEspacios.calcular(datos) (debe venir ok, con espacios[] e interior)
        op (opcional): { params: { id: valor }, largosCorredera: [mm...] }
        -> { ok, version, piezas, cruce, cajas, geometria:{frontal}, avisos, aplicable, ejes }
           piezas = [{ rol, matRol, nombre, largo, ancho, cantidad, veta, canto }] (las iguales se juntan)
           cruce  = [{ pieza (índice en piezas), cajas:[ids] }]
           cajas  = [{ id, rol, x, y, z, w, h, d, espacioId }]  mm; x desde el borde izquierdo de la caja, y desde el piso, z desde el frente hacia atrás
           geometria.frontal = [{ rol, x, y, w, h, id }]        mm; y desde arriba (igual que el motor)
           avisos = [{ nivel:'error'|'aviso', codigo, texto }]  aplicable = no hay errores
           ejes   = (v0.2) { cajas, geometria:{frontal} }: lo mismo de cajas y geometria.frontal con x ancho, y profundidad, z altura; 2D en u, v, du, dv (rol e id se conservan)
*/
(function (raiz) {
  'use strict';
  const VERSION = '0.2';
  const red = v => Math.round(v * 1000) / 1000;
  const num = v => (v === '' || v == null || !isFinite(+v)) ? NaN : +v;
  const EPS = 1e-6;
  const PARAMS = [
    { id: 'holguraPerimetral', etiqueta: 'Holgura perimetral', valor: 2, nota: 'puerta o frente embutido contra el hueco; y reserva al borde con sobrepuesta' },        // ESTIMADO
    { id: 'holguraCentral', etiqueta: 'Holgura central', valor: 3, nota: 'entre dos hojas o dos huecos vecinos' },                                                                 // ESTIMADO
    { id: 'holguraCorredera', etiqueta: 'Holgura de corredera por lado', valor: 13, nota: 'ancho del cajón = hueco − 2 × esto' },                                                 // ESTIMADO
    { id: 'holguraAlto', etiqueta: 'Holgura de alto del cajón', valor: 30, nota: 'alto de la caja del cajón = hueco − esto' },                                                   // ESTIMADO
    { id: 'holguraTrasera', etiqueta: 'Holgura trasera del cajón', valor: 20, nota: 'entre la corredera y el fondo de la caja' },                                                // ESTIMADO
    { id: 'ranura', etiqueta: 'Ranura del fondo del cajón', valor: 8, nota: 'el fondo entra esto en cada costado' },                                                              // ESTIMADO
    { id: 'grosorFondoCajon', etiqueta: 'Grosor del fondo del cajón', valor: 6, nota: 'lámina delgada' }                                                                         // ESTIMADO
  ];
  const LARGOS = [250, 300, 350, 400, 450, 500, 550, 600];   // ESTIMADO: largos comerciales de corredera (mm)
  const MODOS = ['sobrepuesta', 'semi', 'embutida'];
  const parametrosIniciales = () => PARAMS.map(x => Object.assign({}, x));
  const L4 = { l1: true, l2: true, a1: true, a2: true }, L1 = { l1: true, l2: false, a1: false, a2: false }, L0 = { l1: false, l2: false, a1: false, a2: false };

  function calcular(datos, res, accesorios, op) {
    const out = { ok: true, version: VERSION, piezas: [], cruce: [], cajas: [], geometria: { frontal: [] }, avisos: [], aplicable: true, ejes: { cajas: [], geometria: { frontal: [] } } };
    const av = (nivel, codigo, texto) => out.avisos.push({ nivel, codigo, texto });
    const fin = () => {
      out.aplicable = !out.avisos.some(a => a.nivel === 'error');
      // glosario de ejes (v0.2): copia de lo ya calculado. x ancho, y profundidad, z altura; 2D en u, v, du, dv.
      out.ejes.cajas = out.cajas.map(c => { const o = Object.assign({}, c); o.y = c.z; o.z = c.y; return o; });
      out.ejes.geometria.frontal = out.geometria.frontal.map(r => { const o = {}; Object.keys(r).forEach(k => { o[k === 'x' ? 'u' : k === 'y' ? 'v' : k === 'w' ? 'du' : k === 'h' ? 'dv' : k] = r[k]; }); return o; });
      return out;
    };
    const d = datos || {}, c = d.caja || {}, W = num(c.ancho), H = num(c.alto), t = num(d.grosor), o = op || {};
    if (!res || !res.ok || !Array.isArray(res.espacios) || !res.interior || !(W > 0) || !(H > 0) || !(t > 0)) {
      out.ok = false; av('error', 'sin_caja', 'No hay una caja calculada para pegarle puertas o cajones: corrige primero los avisos de la caja.'); return fin();
    }
    const P = {}; PARAMS.forEach(x => { P[x.id] = x.valor; });
    const ps = o.params || {};
    for (const k of Object.keys(ps)) {
      if (!(k in P)) { av('error', 'parametro', 'El parámetro «' + k + '» no existe.'); continue; }
      const v = num(ps[k]);
      if (!(v >= 0)) { av('error', 'parametro', 'El parámetro «' + k + '» debe ser un número mayor o igual que 0.'); continue; }
      P[k] = v;
    }
    const largos = Array.isArray(o.largosCorredera) && o.largosCorredera.length ? o.largosCorredera.map(Number).filter(x => x > 0).sort((a, b) => a - b) : LARGOS;
    if (out.avisos.length) { out.ok = false; return fin(); }
    const dT = d.tapa === 'entre' && num(d.tapaBaja) > 0 ? num(d.tapaBaja) : 0, dB = d.base !== 'fuera' && num(d.baseSube) > 0 ? num(d.baseSube) : 0;
    const huecos = {}; res.espacios.forEach(e => { huecos[e.id || 'raiz'] = e; });
    const idp = res.interior.fondo, usados = {}, vistos = {}, juntar = {};
    const suma = (q, ids) => {
      const k = q.rol + '|' + red(q.largo) + '|' + red(q.ancho);
      if (juntar[k]) { juntar[k].q.cantidad += q.cantidad; juntar[k].c.cajas.push(...ids); return; }
      const pieza = Object.assign({ matRol: 'principal', veta: 'respetar' }, q, { largo: red(q.largo), ancho: red(q.ancho) });
      out.piezas.push(pieza);
      const cr = { pieza: out.piezas.length - 1, cajas: ids.slice() }; out.cruce.push(cr); juntar[k] = { q: pieza, c: cr };
    };
    // rectángulo que cubre el hueco (y desde arriba): ancho/alto del frente o de la puerta
    const cubre = (e, modo) => {
      const ext = { izq: e.x <= t + EPS, der: e.x + e.w >= W - t - EPS, sup: e.y <= t + dT + EPS, inf: e.y + e.h >= H - t - dB - EPS };
      const ov = lado => modo === 'embutida' ? -P.holguraPerimetral : (modo === 'semi' ? 0.5 : 1) * Math.max(0, ext[lado] ? t - P.holguraPerimetral : (t - P.holguraCentral) / 2);
      const a = ov('izq'), b = ov('der'), s = ov('sup'), i = ov('inf');
      return { x: e.x - a, y: e.y - s, w: e.w + a + b, h: e.h + s + i };
    };
    (Array.isArray(accesorios) ? accesorios : []).forEach(a => {
      a = a || {};
      const id = String(a.id == null ? '' : a.id);
      if (!id || vistos[id]) { av('error', 'accesorio_dato', 'Cada puerta o cajón necesita un id distinto (falta o se repite «' + id + '»).'); return; }
      vistos[id] = true;
      const nom = (a.tipo === 'cajon' ? 'El cajón ' : 'La puerta ') + id;
      if (a.tipo !== 'puerta' && a.tipo !== 'cajon') { av('error', 'accesorio_dato', 'El accesorio ' + id + ' debe ser puerta o cajón.'); return; }
      if (MODOS.indexOf(a.modo) < 0) { av('error', 'accesorio_dato', nom + ': el modo debe ser sobrepuesta, semi o embutida.'); return; }
      const en = String(a.en == null ? '' : a.en), e = huecos[en];
      if (!e) { av('error', 'hueco_inexistente', nom + ' pide el hueco «' + en + '», que no existe.'); return; }
      if (usados[en]) { av('error', 'hueco_repetido', nom + ': el hueco «' + en + '» ya tiene ' + usados[en] + '. Un hueco lleva un solo accesorio.'); return; }
      if (!(e.w > 0) || !(e.h > 0)) { av('error', 'hueco_sin_medida', nom + ': el hueco «' + en + '» no tiene ancho o alto útil.'); return; }
      const R = cubre(e, a.modo), yP = H - (R.y + R.h), z = a.modo === 'embutida' ? 0 : -t;   // z del frente (delante de la caja si es sobrepuesto)
      if (!(R.w > 0) || !(R.h > 0)) { av('error', 'hueco_sin_medida', nom + ': las holguras dejan el frente sin tamaño.'); return; }
      usados[en] = (a.tipo === 'cajon' ? 'un cajón' : 'una puerta') + ' (' + id + ')';
      if (a.tipo === 'puerta') {
        const n = a.hojas === 2 ? 2 : 1, wl = (R.w - (n - 1) * P.holguraCentral) / n;
        if (!(wl > 0)) { av('error', 'hueco_sin_medida', nom + ': con dos hojas cada una queda sin ancho.'); return; }
        const ids = [];
        for (let k = 0; k < n; k++) {
          const bid = n > 1 ? id + '.' + (k + 1) : id, x = R.x + k * (wl + P.holguraCentral);
          out.cajas.push({ id: bid, rol: 'puerta', x: red(x), y: red(yP), z, w: red(wl), h: red(R.h), d: t, espacioId: en });
          out.geometria.frontal.push({ rol: 'puerta', x: red(x), y: red(R.y), w: red(wl), h: red(R.h), id: bid }); ids.push(bid);
        }
        suma({ rol: 'puerta', nombre: 'Puerta', largo: R.h, ancho: wl, cantidad: n, canto: Object.assign({}, L4) }, ids);
        return;
      }
      // cajón
      const Wc = e.w - 2 * P.holguraCorredera, Hc = e.h - P.holguraAlto, disp = idp - P.holguraTrasera - (a.modo === 'embutida' ? t : 0);
      if (!(Wc > 2 * t) || !(Hc > 0)) { av('error', 'cajon_sin_medida', nom + ': el hueco «' + en + '» es muy pequeño para un cajón con esas holguras.'); return; }
      const pedido = num(a.largoCorredera);
      let Lc = pedido > 0 ? pedido : largos.filter(x => x <= disp + EPS).pop();
      if (!(Lc > 0)) { av('error', 'sin_corredera', nom + ': no cabe ninguna corredera en el fondo disponible (' + red(disp) + ' mm).'); return; }
      if (Lc > disp + EPS) { av('error', 'corredera_larga', nom + ': la corredera de ' + red(Lc) + ' mm no cabe; el fondo disponible es ' + red(disp) + ' mm.'); return; }
      const xb = e.x + P.holguraCorredera, yb = H - (e.y + e.h) + (e.h - Hc) / 2, zb = a.modo === 'embutida' ? t : 0, T = (rol, x, y, zz, w, h, dd, sid) => out.cajas.push({ id: id + '.' + sid, rol, x: red(x), y: red(y), z: red(zz), w: red(w), h: red(h), d: red(dd), espacioId: en });
      T('cajon-costado', xb, yb, zb, t, Hc, Lc, 'costado-izq'); T('cajon-costado', xb + Wc - t, yb, zb, t, Hc, Lc, 'costado-der');
      T('cajon-delantero', xb + t, yb, zb, Wc - 2 * t, Hc, t, 'delantero'); T('cajon-trasero', xb + t, yb, zb + Lc - t, Wc - 2 * t, Hc, t, 'trasero');
      T('cajon-fondo', xb + t, yb + P.ranura, zb + t, Wc - 2 * t, P.grosorFondoCajon, Lc - 2 * t, 'fondo');
      out.cajas.push({ id: id + '.frente', rol: 'frente', x: red(R.x), y: red(yP), z, w: red(R.w), h: red(R.h), d: t, espacioId: en });
      out.geometria.frontal.push({ rol: 'frente', x: red(R.x), y: red(R.y), w: red(R.w), h: red(R.h), id: id + '.frente' });
      suma({ rol: 'frente', nombre: 'Frente de cajón', largo: R.h, ancho: R.w, cantidad: 1, canto: Object.assign({}, L4) }, [id + '.frente']);
      suma({ rol: 'cajon-costado', nombre: 'Costado de cajón', largo: Lc, ancho: Hc, cantidad: 2, canto: Object.assign({}, L1) }, [id + '.costado-izq', id + '.costado-der']);
      suma({ rol: 'cajon-delantero', nombre: 'Delantero de cajón', largo: Wc - 2 * t, ancho: Hc, cantidad: 1, canto: Object.assign({}, L1) }, [id + '.delantero']);
      suma({ rol: 'cajon-trasero', nombre: 'Trasero de cajón', largo: Wc - 2 * t, ancho: Hc, cantidad: 1, canto: Object.assign({}, L1) }, [id + '.trasero']);
      suma({ rol: 'cajon-fondo', matRol: 'fondo', veta: 'libre', nombre: 'Fondo de cajón', largo: Wc - 2 * t + 2 * P.ranura, ancho: Lc - 2 * t + 2 * P.ranura, cantidad: 1, canto: Object.assign({}, L0) }, [id + '.fondo']);
    });
    return fin();
  }

  const api = { VERSION, calcular, parametrosIniciales };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else raiz.DespieceAccesorios = api;
})(typeof self !== 'undefined' ? self : this);
