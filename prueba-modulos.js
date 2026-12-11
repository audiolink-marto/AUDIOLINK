/* DESPIECE RH · prueba-modulos.js · v0.2
   CHANGELOG
   v0.2: adaptada a despiece-modulos.js v0.2 (una caja por pieza con huecos; restar()). Los volúmenes y choques se miden sobre las cajas ya restadas (plano()).
   v0.1: pruebas de despiece-modulos.js v0.1 (Marco de puerta). Se corre con: node prueba-modulos.js (en la misma carpeta que despiece-modulos.js).
     Grupos: 1) valores a mano (vano 900 × 2100, listón 40 × 200, muesca 20 / 40) · 2) volumen de las cajas = volumen de la pieza − muesca y sin choques entre cajas · 3) opciones (sin muesca, lado trasero, dintel 'todo', escalón con lámina, sin lámina) · 4) errores · 5) la entrada no se modifica · 6) 300 marcos al azar (semilla fija).
     Lo que NO prueba: el dibujo en el visor ni la conexión con boceto-canvas (paso siguiente).
*/
const M = require('./despiece-modulos.js');
let ok = 0, mal = 0;
const prueba = (n, c, extra) => { if (c) ok++; else { mal++; console.log('  FALLA: ' + n + (extra !== undefined ? '  → ' + extra : '')); } };
const J = JSON.stringify, E = 1e-6;
const calc = p => M.calcular({ id: 'm1', tipo: 'marco-puerta', params: p || {} });
const vol = c => c.w * c.h * c.d;
const choca = (a, b) => a.x < b.x + b.w - E && b.x < a.x + a.w - E && a.y < b.y + b.d - E && b.y < a.y + a.d - E && a.z < b.z + b.h - E && b.z < a.z + a.h - E;
const sinChoques = cs => { for (let i = 0; i < cs.length; i++) for (let j = i + 1; j < cs.length; j++) if (choca(cs[i], cs[j])) return cs[i].id + ' × ' + cs[j].id; return null; };
const por = (r, rol) => r.piezas.find(p => p.rol === rol);
const plano = r => r.cajas.flatMap(c => M.restar(c, c.huecos || []).map((b, i) => Object.assign({}, b, { id: c.id + '#' + i, rol: c.rol })));
const volDe = (r, rol) => plano(r).filter(c => c.rol === rol).reduce((s, c) => s + vol(c), 0);

// 1) valores a mano
{
  const r = calc();
  prueba('1a ok, versión y sin errores', r.ok && r.aplicable && M.VERSION === '0.2' && r.version === '0.2' && M.tipos().join() === 'marco-puerta', J(r.avisos));
  const la = por(r, 'marco-lateral'), di = por(r, 'marco-dintel');
  prueba('1b lateral: 2 de 2100 × 200 × 40', la && la.cantidad === 2 && la.largo === 2100 && la.ancho === 200 && la.grosor === 40, J(la));
  prueba('1c dintel: 1 de 980 × 200 × 40 (vano + 2 × 40)', di && di.cantidad === 1 && di.largo === 980 && di.ancho === 200 && di.grosor === 40, J(di));
  prueba('1d nota de muesca en el lateral', la.muesca && la.muesca.ancho === 40 && la.muesca.baja === 20 && la.muesca.largo === 2100 && la.muesca.cantos === 3 && la.muesca.acabado === 'tapacanto' && la.muesca.cinta === 50.8 && la.muesca.lado === 'frente', J(la.muesca));
  prueba('1e nota de muesca en el dintel (solo entre laterales = 900)', di.muesca && di.muesca.largo === 900, J(di.muesca));
  prueba('1f canto trasero (l2) en listones', la.canto.l2 && !la.canto.l1 && di.canto.l2, J(la.canto));
  prueba('1g láminas: 2 de 2100 × 200 y 1 de 980 × 200, matRol acabado', r.piezas.filter(p => p.rol === 'lamina-acabado').length === 2 && r.piezas.filter(p => p.rol === 'lamina-acabado').every(p => p.matRol === 'acabado' && p.ancho === 200), J(r.piezas.filter(p => p.rol === 'lamina-acabado')));
  prueba('1h 3 cajas: lat-izq, lat-der y dintel', r.cajas.length === 3 && r.cajas.map(c => c.id).join() === 'm1.lat-izq,m1.lat-der,m1.dintel', r.cajas.map(c => c.id).join());
  const li = r.cajas[0], ld = r.cajas[1], dt = r.cajas[2];
  prueba('1i lateral izq: caja x0 y0 w40 d200 h2100 y hueco x20 y0 z0 w20 d40 h2100', J([li.x, li.y, li.z, li.w, li.d, li.h]) === J([0, 0, 0, 40, 200, 2100]) && J(li.huecos) === J([{ x: 20, y: 0, z: 0, w: 20, d: 40, h: 2100 }]), J(li));
  prueba('1j lateral der: caja en x940 y hueco por el lado interior (x0, w20)', ld.x === 940 && J(ld.huecos) === J([{ x: 0, y: 0, z: 0, w: 20, d: 40, h: 2100 }]), J(ld));
  prueba('1k dintel encima: z2100 h40 w980 d200; hueco x40 w900 d40 h20', J([dt.x, dt.y, dt.z, dt.w, dt.d, dt.h]) === J([0, 0, 2100, 980, 200, 40]) && J(dt.huecos) === J([{ x: 40, y: 0, z: 0, w: 900, d: 40, h: 20 }]), J(dt));
  prueba('1o restar del lateral: 2 cajas y volumen = pieza − muesca', M.restar(li, li.huecos).length === 2 && Math.abs(M.restar(li, li.huecos).reduce((a, b) => a + vol(b), 0) - (40 * 200 * 2100 - 20 * 40 * 2100)) < 1e-3);
  prueba('1l sin choques entre cajas', sinChoques(plano(r)) === null, sinChoques(plano(r)));
  prueba('1m cruce: cada caja en una sola pieza', (() => { const v = {}; r.cruce.forEach(c => c.cajas.forEach(i => { v[i] = (v[i] || 0) + 1; })); return r.cajas.every(c => v[c.id] === 1); })());
  prueba('1n aviso de láminas sin dibujo (no es error)', r.avisos.length === 1 && r.avisos[0].nivel === 'aviso' && r.aplicable, J(r.avisos));
}
// 2) volumen: cajas = pieza − muesca
{
  const r = calc({ anchoVano: 800, altoVano: 2000 });
  const lat = 2 * (2000 * 40 * 200 - 2000 * 20 * 40);
  prueba('2a volumen de las cajas de los laterales', Math.abs(volDe(r, 'marco-lateral') - lat) < 1e-3, volDe(r, 'marco-lateral') + ' vs ' + lat);
  const dint = 880 * 40 * 200 - 800 * 20 * 40;
  prueba('2b volumen de las cajas del dintel (muesca solo entre laterales)', Math.abs(volDe(r, 'marco-dintel') - dint) < 1e-3, volDe(r, 'marco-dintel') + ' vs ' + dint);
  prueba('2c sin choques', sinChoques(plano(r)) === null);
}
// 3) opciones
{
  const s = calc({ muesca: false });
  prueba('3a sin muesca: 1 caja por lateral y 1 por dintel, sin nota', s.cajas.length === 3 && s.cajas.every(c => !c.huecos) && s.piezas.every(p => !('muesca' in p)) && Math.abs(s.cajas.reduce((a, c) => a + vol(c), 0) - (2 * 2100 * 8000 + 980 * 8000)) < 1e-3, s.cajas.length);
  const t = calc({ muescaLado: 'trasero' });
  prueba('3b lado trasero: hueco en y160 y sin choques', J(t.cajas[0].huecos) === J([{ x: 20, y: 160, z: 0, w: 20, d: 40, h: 2100 }]) && sinChoques(plano(t)) === null, J(t.cajas[0].huecos));
  const d = calc({ muescaDintel: 'todo' }), di = por(d, 'marco-dintel');
  prueba('3c dintel «todo»: hueco x0 w980, nota de 980 y volumen correcto', J(d.cajas[2].huecos[0]) === J({ x: 0, y: 0, z: 0, w: 980, d: 40, h: 20 }) && di.muesca.largo === 980 && Math.abs(volDe(d, 'marco-dintel') - (980 * 8000 - 980 * 20 * 40)) < 1e-3, J(di.muesca));
  prueba('3i restar: hueco afuera no cambia; hueco de lado a lado parte en 2; huecos varios conservan el volumen', (() => { const c = { x: 0, y: 0, z: 0, w: 100, d: 50, h: 30 }; const a = M.restar(c, [{ x: 200, y: 0, z: 0, w: 5, d: 5, h: 5 }]), b = M.restar(c, [{ x: 40, y: -1, z: -1, w: 20, d: 60, h: 40 }]), m = M.restar(c, [{ x: 10, y: 10, z: 5, w: 10, d: 10, h: 10 }, { x: 15, y: 15, z: 8, w: 10, d: 10, h: 10 }]); return a.length === 1 && b.length === 2 && Math.abs(m.reduce((q, z) => q + vol(z), 0) - (100 * 50 * 30 - (1000 + 1000 - 5 * 5 * 7))) < 1e-6; })());
  const l = calc({ escalonAcabado: 'lamina' });
  prueba('3d escalón con lámina: piezas aparte y sin cinta', l.piezas.filter(p => p.rol === 'lamina-escalon').length === 2 && l.piezas.find(p => p.rol === 'marco-lateral').muesca.cinta === 0 && l.piezas.find(p => p.rol === 'marco-lateral').muesca.acabado === 'lamina', J(l.piezas.map(p => p.rol)));
  const n = calc({ escalonAcabado: 'ninguno' });
  prueba('3e escalón sin acabado: sin lámina de escalón y sin cinta', !n.piezas.some(p => p.rol === 'lamina-escalon') && n.piezas.find(p => p.rol === 'marco-lateral').muesca.cinta === 0);
  const sl = calc({ lamina: false });
  prueba('3f sin lámina: sin piezas de acabado y sin aviso', !sl.piezas.some(p => p.matRol === 'acabado') && sl.avisos.length === 0, J(sl.avisos));
  const sc = calc({ cantoTrasero: false });
  prueba('3g sin canto trasero', sc.piezas.filter(p => p.rol.indexOf('marco') === 0).every(p => !p.canto.l2));
  const p2 = calc({ ancho: 100, grosor: 30, muescaBaja: 10, escalon: 25 });
  prueba('3h otras medidas del listón', por(p2, 'marco-lateral').ancho === 100 && por(p2, 'marco-dintel').largo === 960 && sinChoques(plano(p2)) === null);
}
// 4) errores
{
  const e = p => calc(p);
  prueba('4a muesca baja ≥ grosor', (r => !r.ok && !r.aplicable && r.avisos[0].codigo === 'muesca_baja')(e({ muescaBaja: 40 })));
  prueba('4b escalón ≥ ancho', (r => !r.ok && r.avisos[0].codigo === 'muesca_escalon')(e({ escalon: 200 })));
  prueba('4c con la muesca apagada esas medidas no estorban', e({ muesca: false, muescaBaja: 40, escalon: 200 }).ok);
  prueba('4d parámetro que no existe', (r => !r.ok && r.avisos[0].codigo === 'parametro')(e({ tornillos: 4 })));
  prueba('4e valor no numérico o negativo', !e({ anchoVano: -5 }).ok && !e({ altoVano: 'x' }).ok && !e({ grosor: 0 }).ok);
  prueba('4f opción de texto inválida', !e({ muescaLado: 'arriba' }).ok && !e({ escalonAcabado: 'pintura' }).ok && !e({ muescaDintel: 'nada' }).ok);
  prueba('4g sí/no con otro tipo de dato', !e({ muesca: 'si' }).ok && !e({ lamina: 1 }).ok);
  prueba('4h tipo inexistente y módulo vacío', !M.calcular({ tipo: 'ventana' }).ok && !M.calcular().ok && !M.calcular({}).ok);
  prueba('4i el error no deja piezas ni cajas', (r => r.piezas.length === 0 && r.cajas.length === 0)(e({ muescaBaja: 99 })));
}
// 5) la entrada no se modifica y parametrosIniciales es copia
{
  const m = { id: 'x', tipo: 'marco-puerta', params: { anchoVano: 1000, muescaLado: 'trasero' } }, a = J(m);
  M.calcular(m); prueba('5a la entrada no se modifica', J(m) === a);
  const p = M.parametrosIniciales('marco-puerta'); p[0].valor = 1;
  prueba('5b parametrosIniciales devuelve copia', M.parametrosIniciales('marco-puerta')[0].valor === 900 && M.parametrosIniciales('nada').length === 0);
  prueba('5c ids de caja llevan el id del módulo', M.calcular(m).cajas.every(c => c.id.indexOf('x.') === 0));
}
// 6) al azar con semilla fija
{
  let s = 777; const rnd = () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff, ent = (a, b) => Math.round(a + rnd() * (b - a)), pick = a => a[Math.floor(rnd() * a.length)];
  let buenos = 0;
  for (let i = 0; i < 300; i++) {
    const g = ent(15, 60), A = ent(60, 300), p = { anchoVano: ent(500, 1500), altoVano: ent(1800, 2400), grosor: g, ancho: A, muesca: rnd() < 0.8, muescaBaja: ent(5, 70), escalon: ent(10, 320), muescaLado: pick(['frente', 'trasero']), muescaDintel: pick(['entre', 'todo']), escalonAcabado: pick(['ninguno', 'tapacto', 'tapacanto', 'lamina'].filter(x => x !== 'tapacto')), lamina: rnd() < 0.5, cantoTrasero: rnd() < 0.5 };
    const r = calc(p), debe = !p.muesca || (p.muescaBaja < g && p.escalon < A);
    prueba('6 caso ' + i + ' ok = ' + debe, r.ok === debe, J(p));
    if (!r.ok) continue;
    buenos++;
    const ve = p.muesca ? p.muescaBaja * p.escalon : 0, vlat = 2 * (p.altoVano * g * A - p.altoVano * ve), Ld = p.anchoVano + 2 * g, vdi = Ld * g * A - (p.muesca ? (p.muescaDintel === 'todo' ? Ld : p.anchoVano) * ve : 0);
    prueba('6 caso ' + i + ' volumen laterales', Math.abs(volDe(r, 'marco-lateral') - vlat) < 1e-2, volDe(r, 'marco-lateral') + ' vs ' + vlat);
    prueba('6 caso ' + i + ' volumen dintel', Math.abs(volDe(r, 'marco-dintel') - vdi) < 1e-2, volDe(r, 'marco-dintel') + ' vs ' + vdi);
    prueba('6 caso ' + i + ' sin choques', sinChoques(plano(r)) === null, sinChoques(plano(r)));
  }
  prueba('6 hubo casos válidos', buenos > 100, buenos);
}
console.log(mal ? mal + ' con falla, ' + ok + ' bien.' : ok + ' pruebas bien, 0 con falla.');
if (mal) process.exitCode = 1;
