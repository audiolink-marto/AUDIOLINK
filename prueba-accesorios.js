/* DESPIECE RH · prueba-accesorios.js · v0.2
   CHANGELOG
   v0.2: pruebas de despiece-accesorios.js v0.2 (salida nueva `ejes`, glosario de ejes). Los grupos 1 a 7 NO se tocaron; solo cambia la prueba de DA.VERSION ('0.1' pasa a '0.2'). Grupo 8 nuevo: (a) valores a mano (puerta embutida, puerta sobrepuesta con y negativa, dos hojas, cajón, frente); (b) ejes = lo viejo con y ↔ z y x,y,w,h → u,v,du,dv, conservando id y rol; (c) vacío cuando hay error de caja; (d) 300 combinaciones al azar con semilla fija; (e) lo viejo no se modifica por `ejes`.
   v0.1: pruebas de despiece-accesorios.js v0.1 (puertas y cajones pegados a un hueco). Se corre con: node prueba-accesorios.js  (en la misma carpeta que despiece-espacios.js y despiece-accesorios.js).
     Grupos: 1) puertas (embutida, sobrepuesta, semi, dos hojas, huecos con vecinos) · 2) cajones (embutido y sobrepuesto, corredera) · 3) errores y avisos · 4) cajas 3D dentro del hueco, cruce y geometría · 5) parámetros · 6) 300 combinaciones al azar (semilla fija) · 7) no modifica la entrada.
     Valores a mano: caja 450 × 550 × 400, grosor 15, tapa encima, base entre, fondo dentro (interior 420 × 520 × 385) y los valores de partida ESTIMADO del módulo.
*/
const ES = require('./despiece-espacios.js'), DA = require('./despiece-accesorios.js');
let ok = 0, mal = 0;
const MODOS_ = ['sobrepuesta', 'semi', 'embutida'];
const prueba = (n, c, extra) => { if (c) ok++; else { mal++; console.log('  FALLA: ' + n + (extra !== undefined ? '  → ' + extra : '')); } };
const base = (o) => Object.assign({ caja: { ancho: 450, alto: 550, fondo: 400 }, grosor: 15, tapa: 'encima', base: 'entre', fondo: 'dentro' }, o || {});
const run = (acc, o, op) => { const d = base(o), r = ES.calcular(d); return DA.calcular(d, r, acc, op); };
const pz = (r, rol) => r.piezas.find(q => q.rol === rol);
const cj = (r, id) => r.cajas.find(q => q.id === id);
const cortes = { cortes: [{ id: 'c1', tipo: 'division', pos: 150, en: 'raiz' }, { id: 'c2', tipo: 'entrepano', pos: 300, en: 'c1.derecha' }] };
const P = (id, modo, extra) => Object.assign({ id, tipo: 'puerta', en: 'raiz', modo }, extra || {});
const C = (id, modo, extra) => Object.assign({ id, tipo: 'cajon', en: 'raiz', modo }, extra || {});

console.log('1) Puertas');
{
  prueba('1 VERSION 0.2', DA.VERSION === '0.2');
  let r = run([P('p1', 'embutida')]);
  prueba('1a embutida, una hoja: 516 × 416, sin avisos', r.ok && r.aplicable && r.avisos.length === 0 && pz(r, 'puerta').largo === 516 && pz(r, 'puerta').ancho === 416 && pz(r, 'puerta').cantidad === 1, JSON.stringify(r.piezas));
  prueba('1a embutida: caja 3D en x=17, y=17, z=0, 416 × 516 × 15', JSON.stringify(cj(r, 'p1')) === JSON.stringify({ id: 'p1', rol: 'puerta', x: 17, y: 17, z: 0, w: 416, h: 516, d: 15, espacioId: 'raiz' }), JSON.stringify(cj(r, 'p1')));
  r = run([P('p1', 'embutida', { hojas: 2 })]);
  prueba('1b embutida, dos hojas: 2 × 516 × 206.5 y 2 cajas', r.ok && pz(r, 'puerta').cantidad === 2 && pz(r, 'puerta').ancho === 206.5 && r.cajas.length === 2 && cj(r, 'p1.2').x === 17 + 206.5 + 3, JSON.stringify(r.piezas));
  r = run([P('p1', 'sobrepuesta')]);
  prueba('1c sobrepuesta: 546 × 446 (solape exterior 13 por lado)', r.ok && pz(r, 'puerta').largo === 546 && pz(r, 'puerta').ancho === 446, JSON.stringify(r.piezas));
  prueba('1c sobrepuesta: delante de la caja (z = −15) en x=2, y=2', cj(r, 'p1').z === -15 && cj(r, 'p1').x === 2 && cj(r, 'p1').y === 2, JSON.stringify(cj(r, 'p1')));
  r = run([P('p1', 'sobrepuesta', { hojas: 2 })]);
  prueba('1d sobrepuesta, dos hojas: (446 − 3) / 2 = 221.5', pz(r, 'puerta').ancho === 221.5 && pz(r, 'puerta').cantidad === 2, JSON.stringify(r.piezas));
  r = run([P('p1', 'semi')]);
  prueba('1e semi: 533 × 433 (la mitad del solape: 6.5)', pz(r, 'puerta').largo === 533 && pz(r, 'puerta').ancho === 433, JSON.stringify(r.piezas));
  r = run([P('p1', 'sobrepuesta', { en: 'c1.izquierda' }), P('p2', 'sobrepuesta', { en: 'c2.abajo' }), P('p3', 'embutida', { en: 'c2.arriba' })], cortes);
  const a = r.piezas.filter(q => q.rol === 'puerta');
  prueba('1f huecos con vecinos: izquierda 546 × 169 (13 exterior + 6 interior)', r.ok && cj(r, 'p1').w === 169 && cj(r, 'p1').h === 546, JSON.stringify(cj(r, 'p1')));
  prueba('1f entrepaño y división compartidos: abajo derecha 304 × 274 (6 interior + 13 exterior)', cj(r, 'p2').w === 274 && cj(r, 'p2').h === 304, JSON.stringify(cj(r, 'p2')));
  prueba('1f embutida arriba derecha: 216 × 251', cj(r, 'p3').w === 251 && cj(r, 'p3').h === 216, JSON.stringify(cj(r, 'p3')));
  prueba('1f las dos puertas sobrepuestas vecinas no se tocan (separación ≥ 3 mm)', cj(r, 'p2').x - (cj(r, 'p1').x + cj(r, 'p1').w) >= 3 - 1e-9, JSON.stringify([cj(r, 'p1'), cj(r, 'p2')]));
  prueba('1f piezas distintas no se juntan: 3 líneas de puerta', a.length === 3, JSON.stringify(a.map(q => q.largo + 'x' + q.ancho)));
  r = run([P('p1', 'sobrepuesta', { en: 'c1.izquierda' }), P('p2', 'sobrepuesta', { en: 'c1.izquierda' })], cortes);
  prueba('1g dos accesorios en el mismo hueco: error hueco_repetido', !r.aplicable && r.avisos.some(x => x.codigo === 'hueco_repetido'), JSON.stringify(r.avisos));
  r = run([P('p1', 'embutida', { en: 'c1.izquierda' }), P('p2', 'embutida', { en: 'c2.abajo' })], Object.assign({}, cortes, { tapa: 'entre', tapaBaja: 30, baseSube: 40 }));
  prueba('1h con tapa hundida 30 y base levantada 40: la puerta exterior sigue el hueco (altura 450 − 4 = 446)', r.ok && cj(r, 'p1').h === 446, JSON.stringify(cj(r, 'p1')));
  r = run([P('p1', 'sobrepuesta')], { tapa: 'entre', tapaBaja: 30 });
  prueba('1i sobrepuesta con tapa hundida 30: interior de 490 de alto + 26 de solape = 516', r.ok && pz(r, 'puerta').largo === 490 + 26, JSON.stringify(r.piezas));
}

console.log('2) Cajones');
{
  let r = run([C('k1', 'embutida')]);
  const fr = pz(r, 'frente'), co = pz(r, 'cajon-costado'), de = pz(r, 'cajon-delantero'), fo = pz(r, 'cajon-fondo');
  prueba('2a cajón embutido: ok y 6 líneas', r.ok && r.aplicable && r.avisos.length === 0 && r.piezas.length === 5, r.piezas.map(q => q.rol).join(','));
  prueba('2a frente embutido 516 × 416', fr.largo === 516 && fr.ancho === 416 && fr.cantidad === 1, JSON.stringify(fr));
  prueba('2a costados: 2 × 350 × 490 (fondo disponible 385 − 20 − 15 = 350)', co.cantidad === 2 && co.largo === 350 && co.ancho === 490, JSON.stringify(co));
  prueba('2a delantero y trasero 364 × 490 (394 − 30)', de.largo === 364 && de.ancho === 490 && pz(r, 'cajon-trasero').largo === 364, JSON.stringify(de));
  prueba('2a fondo 380 × 336 con ranura de 8', fo.largo === 380 && fo.ancho === 336 && fo.matRol === 'fondo' && fo.veta === 'libre', JSON.stringify(fo));
  r = run([C('k1', 'sobrepuesta')]);
  prueba('2b cajón sobrepuesto: frente 546 × 446; corredera 350 (365 disponibles)', pz(r, 'frente').largo === 546 && pz(r, 'frente').ancho === 446 && pz(r, 'cajon-costado').largo === 350, JSON.stringify(r.piezas.slice(0, 2)));
  r = run([C('k1', 'embutida', { largoCorredera: 300 })]);
  prueba('2c corredera pedida de 300: costados de 300', r.ok && pz(r, 'cajon-costado').largo === 300, JSON.stringify(r.avisos));
  r = run([C('k1', 'embutida', { largoCorredera: 400 })]);
  prueba('2d corredera pedida de 400 no cabe: error corredera_larga', !r.aplicable && r.avisos.some(x => x.codigo === 'corredera_larga'), JSON.stringify(r.avisos));
  r = run([C('k1', 'embutida', { en: 'c2.arriba' })], cortes);
  prueba('2e cajón en un hueco de 220 de alto y 255 de ancho: ok, alto 190, ancho útil 229 − 30', r.ok && pz(r, 'cajon-costado').ancho === 190 && pz(r, 'cajon-delantero').largo === 229 - 30, JSON.stringify(r.piezas));
  r = run([C('k1', 'embutida', { en: 'c1.izquierda' })], cortes);
  prueba('2f hueco de 150 de ancho: ancho de la caja 124 (150 − 26), delantero 94', r.ok && pz(r, 'cajon-delantero').largo === 94, JSON.stringify(r.piezas));
  r = run([C('k1', 'embutida')], { caja: { ancho: 450, alto: 550, fondo: 100 } });
  prueba('2g fondo de caja de 100: ninguna corredera cabe, error sin_corredera', !r.aplicable && r.avisos.some(x => x.codigo === 'sin_corredera'), JSON.stringify(r.avisos));
  r = run([C('k1', 'embutida', { en: 'c2.arriba' })], Object.assign({}, cortes, { caja: { ancho: 450, alto: 550, fondo: 400 } }), { params: { holguraAlto: 300 } });
  prueba('2h holgura de alto mayor que el hueco: error cajon_sin_medida', !r.aplicable && r.avisos.some(x => x.codigo === 'cajon_sin_medida'), JSON.stringify(r.avisos));
  r = run([C('k1', 'embutida'), C('k2', 'embutida', { en: 'c2.abajo' })], cortes);
  prueba('2i huecos que no existen (raíz con cortes) dan error y el otro cajón se calcula', r.avisos.some(x => x.codigo === 'hueco_inexistente') && r.piezas.some(q => q.rol === 'frente'), JSON.stringify(r.avisos));
  r = run([C('k1', 'embutida', { en: 'c1.izquierda' }), C('k2', 'embutida', { en: 'c2.abajo' }), C('k3', 'embutida', { en: 'c2.arriba' })], cortes);
  prueba('2j tres cajones: las piezas iguales se juntan y suman cantidad en los costados (6)', r.ok && r.piezas.filter(q => q.rol === 'cajon-costado').reduce((s, q) => s + q.cantidad, 0) === 6, JSON.stringify(r.piezas.filter(q => q.rol === 'cajon-costado')));
}

console.log('3) Errores y avisos');
{
  const d = base(), res = ES.calcular(d);
  prueba('3a sin lista de accesorios: ok y vacío', DA.calcular(d, res, undefined).ok && DA.calcular(d, res, []).piezas.length === 0);
  prueba('3b sin resultado del motor: error sin_caja', DA.calcular(d, null, [P('p', 'embutida')]).avisos[0].codigo === 'sin_caja');
  const mala = ES.calcular(base({ caja: { ancho: 450, alto: 20, fondo: 400 } }));
  prueba('3c caja con error del motor: error sin_caja, no calcula', !DA.calcular(base({ caja: { ancho: 450, alto: 20, fondo: 400 } }), mala, [P('p', 'embutida')]).aplicable);
  let r = run([{ id: 'x', tipo: 'banco', en: 'raiz', modo: 'embutida' }]);
  prueba('3d tipo desconocido: error accesorio_dato', r.avisos.some(x => x.codigo === 'accesorio_dato'), JSON.stringify(r.avisos));
  r = run([P('x', 'volada')]);
  prueba('3e modo desconocido: error accesorio_dato', r.avisos.some(x => x.codigo === 'accesorio_dato'));
  r = run([P('x', 'embutida'), P('x', 'embutida', { en: 'otro' })]);
  prueba('3f id repetido: error accesorio_dato', r.avisos.some(x => x.codigo === 'accesorio_dato'));
  r = run([{ tipo: 'puerta', en: 'raiz', modo: 'embutida' }]);
  prueba('3g sin id: error accesorio_dato', r.avisos.some(x => x.codigo === 'accesorio_dato'));
  r = run([P('x', 'embutida', { en: 'fantasma' })]);
  prueba('3h hueco inexistente: error hueco_inexistente', r.avisos.some(x => x.codigo === 'hueco_inexistente'));
  r = run([P('x', 'embutida')], null, { params: { holguraPerimetral: 'abc' } });
  prueba('3i parámetro inválido: error parametro y no calcula', !r.aplicable && !r.ok && r.avisos.some(x => x.codigo === 'parametro') && r.piezas.length === 0, JSON.stringify(r.avisos));
  r = run([P('x', 'embutida')], null, { params: { inventado: 1 } });
  prueba('3j parámetro que no existe: error parametro', r.avisos.some(x => x.codigo === 'parametro'));
  r = run([P('x', 'embutida', { hojas: 2 })], null, { params: { holguraCentral: 500 } });
  prueba('3k dos hojas con holgura central enorme: error hueco_sin_medida', r.avisos.some(x => x.codigo === 'hueco_sin_medida'), JSON.stringify(r.avisos));
}

console.log('4) Cajas 3D, cruce y geometría');
{
  const r = run([P('a', 'sobrepuesta', { en: 'c1.izquierda' }), C('b', 'embutida', { en: 'c2.abajo' }), C('c', 'sobrepuesta', { en: 'c2.arriba' })], cortes);
  const ids = r.cajas.map(x => x.id), vistos = {};
  r.cruce.forEach(l => l.cajas.forEach(id => { vistos[id] = (vistos[id] || 0) + 1; }));
  prueba('4a cada caja 3D está en exactamente una línea del cruce y cada línea apunta a cajas que existen', ids.every(id => vistos[id] === 1) && Object.keys(vistos).every(id => ids.indexOf(id) >= 0), JSON.stringify(vistos));
  prueba('4a las líneas del cruce apuntan a piezas que existen', r.cruce.every(l => r.piezas[l.pieza]));
  prueba('4a ids de caja únicos', new Set(ids).size === ids.length);
  prueba('4b el cajón embutido entra entero en su hueco (x, y y z)', (() => {
    const e = ES.calcular(base(cortes)).espacios.find(q => q.id === 'c2.abajo');
    return r.cajas.filter(x => x.id.indexOf('b.') === 0 && x.rol !== 'frente').every(x => x.x >= e.x - 1e-9 && x.x + x.w <= e.x + e.w + 1e-9 && x.y >= 550 - (e.y + e.h) - 1e-9 && x.y + x.h <= 550 - e.y + 1e-9 && x.z >= -1e-9 && x.z + x.d <= 385 + 1e-9);
  })());
  prueba('4c geometría frontal: y desde arriba + alto + y desde el piso = 550 en cada puerta y frente', r.geometria.frontal.every(g => { const k = r.cajas.find(x => x.id === g.id); return g.y + g.h + k.y === 550 && g.x === k.x && g.w === k.w; }), JSON.stringify(r.geometria.frontal));
  prueba('4d frente sobrepuesto z = −15; frente embutido z = 0; el cajón arranca en z = 0 (sobrepuesto) y z = 15 (embutido)', cj(r, 'c.frente').z === -15 && cj(r, 'b.frente').z === 0 && cj(r, 'c.costado-izq').z === 0 && cj(r, 'b.costado-izq').z === 15, JSON.stringify([cj(r, 'c.costado-izq'), cj(r, 'b.costado-izq')]));
  prueba('4e piezas con canto: puerta y frente en los 4 lados; costados solo arriba', Object.values(r.piezas.find(q => q.rol === 'puerta').canto).every(Boolean) && r.piezas.find(q => q.rol === 'cajon-costado').canto.l1 === true && r.piezas.find(q => q.rol === 'cajon-costado').canto.l2 === false);
}

console.log('5) Parámetros');
{
  const p = DA.parametrosIniciales();
  prueba('5a parametrosIniciales: 7 parámetros con id, etiqueta, valor y nota', p.length === 7 && p.every(x => x.id && x.etiqueta && x.valor >= 0 && x.nota));
  p[0].valor = 999;
  prueba('5b parametrosIniciales devuelve copia', DA.parametrosIniciales()[0].valor === 2);
  let r = run([P('p', 'embutida')], null, { params: { holguraPerimetral: 5 } });
  prueba('5c holgura perimetral 5: puerta embutida 510 × 410', pz(r, 'puerta').largo === 510 && pz(r, 'puerta').ancho === 410, JSON.stringify(r.piezas));
  r = run([C('k', 'embutida')], null, { params: { holguraCorredera: 12.5, holguraAlto: 40, holguraTrasera: 50, ranura: 10 } });
  prueba('5d corredera 12.5, alto 40, trasera 50, ranura 10: costados 300 × 480 y delantero 365 × 480 (395 − 30)', pz(r, 'cajon-costado').largo === 300 && pz(r, 'cajon-costado').ancho === 480 && pz(r, 'cajon-delantero').largo === 365, JSON.stringify(r.piezas));
  r = run([C('k', 'embutida')], null, { largosCorredera: [270, 330, 450] });
  prueba('5e largos de corredera propios: 330 (el mayor ≤ 350)', pz(r, 'cajon-costado').largo === 330);
  r = run([P('p', 'sobrepuesta')], null, { params: { holguraPerimetral: 20 } });
  prueba('5f holgura perimetral mayor que el grosor: el solape no pasa de 0 (puerta = hueco)', pz(r, 'puerta').largo === 520 && pz(r, 'puerta').ancho === 420, JSON.stringify(r.piezas));
}

console.log('6) Combinaciones al azar');
{
  let sd = 20261209; const rnd = () => (sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296, ri = (a, z) => a + Math.floor(rnd() * (z - a + 1));
  let lanza = 0, malos = [], total = 0, conErr = 0;
  for (let i = 0; i < 300; i++) {
    const o = Object.assign({ tapa: ['encima', 'entre'][i % 2], base: ['entre', 'fuera'][(i >> 1) % 2], fondo: ['dentro', 'fuera', 'sin'][i % 3], tapaBaja: ri(0, 6) * 5, baseSube: ri(0, 6) * 5 }, { cortes: [{ id: 'c1', tipo: 'division', pos: ri(5, 80) * 5, en: 'raiz' }, { id: 'c2', tipo: 'entrepano', pos: ri(4, 90) * 5, en: 'c1.' + ['izquierda', 'derecha'][ri(0, 1)] }] });
    const d = base(o), res = ES.calcular(d);
    if (!res.ok) continue;
    const acc = res.espacios.map((e, k) => (ri(0, 2) ? { id: 'a' + k, tipo: ri(0, 1) ? 'puerta' : 'cajon', en: e.id || 'raiz', modo: MODOS_[ri(0, 2)], hojas: ri(1, 2) } : null)).filter(Boolean);
    let r; try { r = DA.calcular(d, res, acc); } catch (e) { lanza++; continue; }
    total++;
    if (r.avisos.some(a => a.nivel === 'error')) { conErr++; }
    r.piezas.forEach(q => { if (!(q.largo > 0) || !(q.ancho > 0) || !(q.cantidad >= 1)) malos.push(i + ' ' + q.rol + ' medida'); });
    const ids = r.cajas.map(x => x.id); if (new Set(ids).size !== ids.length) malos.push(i + ' ids repetidos');
    r.cruce.forEach(l => l.cajas.forEach(id => { if (ids.indexOf(id) < 0) malos.push(i + ' cruce ' + id); }));
    r.cajas.forEach(k => { if (!(k.w > 0 && k.h > 0 && k.d > 0)) malos.push(i + ' ' + k.id + ' caja sin tamaño'); if (k.y < -1e-9 || k.y + k.h > 550 + 1e-9) malos.push(i + ' ' + k.id + ' fuera de la altura de la caja'); if (k.rol !== 'puerta' && k.rol !== 'frente' && k.rol.indexOf('cajon') === 0 && (k.z < -1e-9 || k.z + k.d > res.interior.fondo + 1e-9)) malos.push(i + ' ' + k.id + ' cajón fuera de la profundidad'); });
  }
  prueba('6a 300 combinaciones: sin excepciones, medidas positivas, ids únicos, cruce válido, todo dentro de la altura (' + total + ' calculadas, ' + conErr + ' con avisos de error por hueco chico)', lanza === 0 && malos.length === 0 && total > 200, lanza + ' ' + malos.slice(0, 3).join(' | '));
}

console.log('7) Entrada intacta');
{
  const d = base(cortes), res = ES.calcular(d), acc = [P('a', 'sobrepuesta', { en: 'c1.izquierda' }), C('b', 'embutida', { en: 'c2.abajo' })], op = { params: { ranura: 9 } };
  const antes = JSON.stringify([d, res, acc, op]), r1 = DA.calcular(d, res, acc, op), r2 = DA.calcular(d, res, acc, op);
  prueba('7a datos, resultado del motor, accesorios y op no se modifican; el resultado es repetible', JSON.stringify([d, res, acc, op]) === antes && JSON.stringify(r1) === JSON.stringify(r2));
}

console.log('8) Glosario de ejes (ejes)');
{
  const ec = (r, id) => r.ejes.cajas.find(q => q.id === id), eg = (r, id) => r.ejes.geometria.frontal.find(q => q.id === id);
  // (a) a mano: caja 450 × 550 × 400, grosor 15, tapa encima, base entre, fondo dentro
  let r = run([P('p1', 'embutida')]);
  prueba('8a puerta embutida: x17, y (profundidad) 0, z (altura) 17, 416 × 15 × 516', JSON.stringify(ec(r, 'p1')) === JSON.stringify({ id: 'p1', rol: 'puerta', x: 17, y: 0, z: 17, w: 416, h: 516, d: 15, espacioId: 'raiz' }), JSON.stringify(ec(r, 'p1')));
  r = run([P('p2', 'sobrepuesta')]);
  const v = cj(r, 'p2'), e = ec(r, 'p2');
  prueba('8b puerta sobrepuesta: y = −grosor (delante de la caja), z = la altura de antes', v.z === -15 && e.y === -15 && e.z === v.y && e.x === v.x && e.w === v.w && e.h === v.h && e.d === v.d, JSON.stringify([v, e]));
  r = run([P('p3', 'embutida', { hojas: 2 })]);
  prueba('8c dos hojas: p3.1 y p3.2 en ejes.cajas y en ejes.geometria.frontal con id', !!ec(r, 'p3.1') && !!ec(r, 'p3.2') && !!eg(r, 'p3.1') && !!eg(r, 'p3.2') && eg(r, 'p3.1').rol === 'puerta', JSON.stringify(r.ejes.geometria.frontal));
  r = run([C('k1', 'embutida')]);
  prueba('8d cajón: costados, delantero, trasero, fondo y frente en ejes', ['costado-izq', 'costado-der', 'delantero', 'trasero', 'fondo', 'frente'].every(s => !!ec(r, 'k1.' + s)) && r.ejes.cajas.length === 6, r.ejes.cajas.map(q => q.id).join());
  const fr = eg(r, 'k1.frente'), gv = r.geometria.frontal.find(q => q.id === 'k1.frente');
  prueba('8e frente del cajón en geometría: u,v,du,dv iguales a x,y,w,h, rol frente e id conservados, sin x,y,w,h', fr && fr.u === gv.x && fr.v === gv.y && fr.du === gv.w && fr.dv === gv.h && fr.rol === 'frente' && fr.id === 'k1.frente' && !('x' in fr) && !('y' in fr) && !('w' in fr) && !('h' in fr), JSON.stringify(fr));
  // (c) sin caja
  const mala = DA.calcular({ caja: { ancho: -1, alto: 550, fondo: 400 }, grosor: 15 }, ES.calcular({ caja: { ancho: -1, alto: 550, fondo: 400 }, grosor: 15 }), [P('x', 'embutida')]);
  prueba('8f con error de caja: ejes vacío, sin romper', !mala.ok && mala.ejes && mala.ejes.cajas.length === 0 && mala.ejes.geometria.frontal.length === 0);
  const sinRes = DA.calcular({}, null, []);
  prueba('8g sin resultado del motor: ejes vacío', !sinRes.ok && sinRes.ejes.cajas.length === 0);
  // (d) azar
  let sd = 20261210; const rnd = () => (sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296, ri = (a, z) => a + Math.floor(rnd() * (z - a + 1));
  const malos = []; let total = 0;
  for (let i = 0; i < 300; i++) {
    const o = Object.assign({ tapa: ['encima', 'entre'][i % 2], base: ['entre', 'fuera'][(i >> 1) % 2], fondo: ['dentro', 'fuera', 'sin'][i % 3], tapaBaja: ri(0, 6) * 5, baseSube: ri(0, 6) * 5 }, { cortes: [{ id: 'c1', tipo: 'division', pos: ri(5, 80) * 5, en: 'raiz' }, { id: 'c2', tipo: 'entrepano', pos: ri(4, 90) * 5, en: 'c1.' + ['izquierda', 'derecha'][ri(0, 1)] }] });
    const d = base(o), res = ES.calcular(d);
    if (!res.ok) continue;
    const acc = res.espacios.map((q, k) => (ri(0, 2) ? { id: 'a' + k, tipo: ri(0, 1) ? 'puerta' : 'cajon', en: q.id || 'raiz', modo: MODOS_[ri(0, 2)], hojas: ri(1, 2) } : null)).filter(Boolean);
    const r2 = DA.calcular(d, res, acc); total++;
    if (r2.ejes.cajas.length !== r2.cajas.length) malos.push(i + ' cantidad de cajas');
    r2.cajas.forEach((c, k) => { const q = r2.ejes.cajas[k]; if (!q || q.id !== c.id || q.rol !== c.rol || q.x !== c.x || q.w !== c.w || q.h !== c.h || q.d !== c.d || q.y !== c.z || q.z !== c.y || q.espacioId !== c.espacioId) malos.push(i + ' caja ' + c.id); });
    if (r2.ejes.geometria.frontal.length !== r2.geometria.frontal.length) malos.push(i + ' cantidad de geometria');
    r2.geometria.frontal.forEach((g, k) => { const q = r2.ejes.geometria.frontal[k]; if (!q || q.u !== g.x || q.v !== g.y || q.du !== g.w || q.dv !== g.h || q.rol !== g.rol || q.id !== g.id || ('x' in q) || ('y' in q) || ('w' in q) || ('h' in q)) malos.push(i + ' geometria ' + g.id); });
  }
  prueba('8h 300 combinaciones al azar (' + total + ' calculadas): ejes = lo viejo con los nombres nuevos', total > 100 && malos.length === 0, malos.slice(0, 5).join(' | ') + ' / ' + total);
  // (e) lo viejo no cambia por ejes: repetible y la entrada intacta
  const d0 = base(cortes), res0 = ES.calcular(d0), acc0 = [P('a', 'sobrepuesta', { en: 'c1.izquierda' }), C('b', 'embutida', { en: 'c2.abajo' })], antes0 = JSON.stringify([d0, res0, acc0]);
  const ra = DA.calcular(d0, res0, acc0), rb = DA.calcular(d0, res0, acc0);
  prueba('8i la entrada no se modifica y el resultado es repetible (con ejes)', JSON.stringify([d0, res0, acc0]) === antes0 && JSON.stringify(ra) === JSON.stringify(rb));
}

console.log('\n' + ok + ' pruebas bien, ' + mal + ' con falla.');
process.exitCode = mal ? 1 : 0;
