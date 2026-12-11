/* DESPIECE RH · prueba-ejes.js · v0.1
   CHANGELOG
   v0.1: pruebas de la salida `ejes` de despiece-espacios.js v0.9 (glosario de ejes: x ancho, y profundidad, z altura; 2D en u, v, du, dv).
     Se corre con: node prueba-ejes.js  (en la misma carpeta que despiece-espacios.js; NO necesita despiece-plantillas.js).
     Grupos: 1) valores a mano (450 × 550 × 400, grosor 15) · 2) cajas = las viejas con y ↔ z intercambiadas · 3) geometría y espacios con x,y,w,h → u,v,du,dv · 4) marcaUV · 5) caja inválida · 6) 500 diseños al azar (semilla fija) · 7) la entrada no se modifica.
     Lo que NO prueba: que lo viejo salga idéntico a la v0.8 (eso se comparó aparte, con los dos archivos, y no es parte de esta prueba).
*/
const ES = require('./despiece-espacios.js');
let ok = 0, mal = 0;
const prueba = (n, c, extra) => { if (c) ok++; else { mal++; console.log('  FALLA: ' + n + (extra !== undefined ? '  → ' + extra : '')); } };
const J = JSON.stringify;
const base = o => Object.assign({ caja: { ancho: 450, alto: 550, fondo: 400 }, grosor: 15, tapa: 'encima', base: 'entre', fondo: 'dentro' }, o || {});
const caja = (r, id) => r.ejes.cajas.find(c => c.id === id);

// igualdad de lo nuevo con lo viejo cambiando nombres
const igualCajas = r => r.ejes.cajas.length === r.cajas.length && r.cajas.every((c, i) => {
  const e = r.ejes.cajas[i];
  return e.id === c.id && e.rol === c.rol && e.x === c.x && e.w === c.w && e.h === c.h && e.d === c.d && e.y === c.z && e.z === c.y && e.espacioId === c.espacioId && Object.keys(e).length === Object.keys(c).length;
});
const igualUV = (nuevo, viejo) => nuevo.length === viejo.length && viejo.every((q, i) => {
  const e = nuevo[i], ks = Object.keys(q);
  return e.u === q.x && e.v === q.y && e.du === q.w && e.dv === q.h && ks.every(k => ['x', 'y', 'w', 'h'].indexOf(k) >= 0 || e[k] === q[k]) && Object.keys(e).length === ks.length && !('x' in e) && !('y' in e) && !('w' in e) && !('h' in e);
});
const igualTodo = r => igualCajas(r) && igualUV(r.ejes.geometria.frontal, r.geometria.frontal) && igualUV(r.ejes.geometria.lateral, r.geometria.lateral) && igualUV(r.ejes.espacios, r.espacios)
  && r.avisos.every(a => a.marca ? (a.marcaUV && a.marcaUV.u === a.marca.x && a.marcaUV.v === a.marca.y && a.marcaUV.du === a.marca.w && a.marcaUV.dv === a.marca.h) : !('marcaUV' in a));

// 1) valores a mano
{
  const r = ES.calcular(base({ cortes: [{ id: 'c1', tipo: 'entrepano', pos: 300, retiro: 10, en: 'raiz' }] }));
  prueba('1a ok y versión', r.ok && ES.VERSION === '0.9' && r.ejes.version === 'xyz', ES.VERSION);
  const f = caja(r, 'fondo'), e = caja(r, 'c1'), li = caja(r, 'lat-izq'), ld = caja(r, 'lat-der');
  prueba('1b fondo: x15 y385 z15 w420 d15 h520', f && J([f.x, f.y, f.z, f.w, f.d, f.h]) === J([15, 385, 15, 420, 15, 520]), f && J(f));
  prueba('1c entrepaño: y = retiro 10, z = altura 300, d = 375', e && e.y === 10 && e.z === 300 && e.d === 375 && e.h === 15 && e.w === 420, e && J(e));
  prueba('1d laterales: x 0 y 435 en der, profundidad 0, altura desde el piso 0', li.x === 0 && li.y === 0 && li.z === 0 && ld.x === 435 && ld.y === 0 && ld.z === 0 && li.d === 400 && li.h === 535, J([li, ld]));
  prueba('1e conserva el rol y no trae espacioId en la caja', !('espacioId' in li));
  prueba('1f el entrepaño lleva espacioId', e.espacioId === 'raiz', e.espacioId);
  const hf = r.ejes.geometria.frontal.find(q => q.rol === 'entrepano');
  prueba('1g geometría frontal del entrepaño: u15 v235 du420 dv15', hf && J([hf.u, hf.v, hf.du, hf.dv]) === J([15, 235, 420, 15]), hf && J(hf));
  prueba('1h espacios hoja con u, v, du, dv', r.ejes.espacios.length === 2 && r.ejes.espacios.every(q => 'u' in q && 'v' in q && 'du' in q && 'dv' in q && 'altoLibre' in q && !('x' in q)), J(r.ejes.espacios));
}
// 2) y 3) combinaciones de caja con cortes de varias formas
const TAPAS = ['encima', 'entre'], BASES = ['entre', 'fuera'], FONDOS = ['dentro', 'fuera', 'sin'];
let n23 = 0;
TAPAS.forEach(ta => BASES.forEach(ba => FONDOS.forEach(fo => [[0, 0], [30, 0], [0, 40], [30, 40]].forEach(tb => {
  const d = base({ tapa: ta, base: ba, fondo: fo, tapaBaja: tb[0], baseSube: tb[1], cortes: [
    { id: 'c1', tipo: 'division', pos: 200, en: 'raiz' }, { id: 'c2', tipo: 'entrepano', pos: 250, retiro: 12, en: 'c1.izquierda' },
    { id: 'c3', tipo: 'entrepano', pos: 330, en: 'c1.derecha' }, { id: 'c4', tipo: 'division', pos: 60, en: 'c3.arriba' }] });
  const r = ES.calcular(d); n23++;
  prueba('2/3 ' + [ta, ba, fo, tb].join('|') + ' igual a lo viejo con nombres nuevos', r.ok && igualTodo(r));
}))));
prueba('2/3 se probaron 48 combinaciones', n23 === 48, n23);

// 4) marcaUV en un cruce
{
  const r = ES.calcular(base({ cortes: [{ id: 'c1', tipo: 'entrepano', pos: 300, en: 'raiz' }, { id: 'c2', tipo: 'entrepano', pos: 305, en: 'c1.abajo' }] }));
  const con = r.avisos.filter(a => a.marca);
  prueba('4a hay un aviso con marca y con marcaUV', con.length >= 1 && con.every(a => a.marcaUV && a.marcaUV.u === a.marca.x && a.marcaUV.dv === a.marca.h), J(r.avisos));
  prueba('4b los avisos sin marca no llevan marcaUV', r.avisos.every(a => a.marca || !('marcaUV' in a)));
}
// 5) caja inválida: ejes vacío y sin error
{
  const r = ES.calcular(base({ caja: { ancho: -1, alto: 550, fondo: 400 } }));
  prueba('5a ok false y ejes vacío', !r.ok && r.ejes && r.ejes.version === 'xyz' && r.ejes.cajas.length === 0 && r.ejes.espacios.length === 0 && r.ejes.geometria.frontal.length === 0 && r.ejes.geometria.lateral.length === 0, J(r.ejes));
  const r2 = ES.calcular({});
  prueba('5b sin datos tampoco rompe', r2 && !r2.ok && r2.ejes && r2.ejes.cajas.length === 0);
}
// 6) al azar con semilla fija
{
  let s = 12345; const rnd = () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff, pick = a => a[Math.floor(rnd() * a.length)], ent = (a, b) => Math.round(a + rnd() * (b - a));
  let conMarca = 0, buenos = 0;
  for (let i = 0; i < 500; i++) {
    const cortes = [], ids = ['raiz'], tipos = ['division', 'entrepano'], lados = { division: ['izquierda', 'derecha'], entrepano: ['abajo', 'arriba'] };
    const nc = ent(0, 6);
    for (let k = 1; k <= nc; k++) {
      const tipo = pick(tipos), c = { id: 'c' + k, tipo, pos: tipo === 'division' ? ent(20, 420) : ent(20, 540), en: pick(ids) };
      if (tipo === 'entrepano' && rnd() < 0.4) c.retiro = ent(0, 60);
      cortes.push(c); lados[tipo].forEach(l => ids.push('c' + k + '.' + l));
    }
    const d = base({ caja: { ancho: ent(300, 900), alto: ent(300, 900), fondo: ent(250, 600) }, tapa: pick(TAPAS), base: pick(BASES), fondo: pick(FONDOS), tapaBaja: rnd() < 0.3 ? ent(0, 60) : 0, baseSube: rnd() < 0.3 ? ent(0, 60) : 0, cortes });
    const antes = J(d), r = ES.calcular(d);
    if (!r.ok) { prueba('6 caso ' + i + ' inválido: ejes vacío', r.ejes && r.ejes.cajas.length === 0); continue; }
    buenos++;
    prueba('6 caso ' + i + ' igual a lo viejo con nombres nuevos', igualTodo(r));
    prueba('6 caso ' + i + ' la entrada no se modificó', J(d) === antes);
    if (r.avisos.some(a => a.marca)) conMarca++;
  }
  prueba('6 hubo casos válidos y con marca', buenos > 100 && conMarca > 0, buenos + ' / ' + conMarca);
}
// 7) entrada intacta (caso a mano)
{
  const d = base({ cortes: [{ id: 'c1', tipo: 'division', pos: 200, en: 'raiz' }] }), a = J(d); ES.calcular(d);
  prueba('7 la entrada no se modifica', J(d) === a);
}
console.log(mal ? mal + ' con falla, ' + ok + ' bien.' : ok + ' pruebas bien, 0 con falla.');
if (mal) process.exitCode = 1;
