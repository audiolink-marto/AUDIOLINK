/* DESPIECE RH · prueba-espacios.js · v0.2
   CHANGELOG
   v0.2: se agregan los grupos 7 a 10 para el motor de espacios anidados (despiece-espacios.js v0.2): 7) formato v0.1 con valores tomados de la v0.1
     original, 8) lector A (árbol), 9) lector B (lista plana), 10) comparación v0.1 = A = B y formatos mezclados. Los grupos 1 a 6 (las 78
     pruebas de la v0.1) NO se tocaron. Cuando se descarte A o B: borrar su grupo (8 o 9) y los casos de ese formato en el grupo 10.
   v0.1: pruebas del motor de caja + entrepaños + divisiones.
   Pruebas en Node del motor de espacios. Poner junto a despiece-plantillas.js y despiece-espacios.js y correr:  node prueba-espacios.js
   Compara contra la tabla 2.2 del plan v1.7 (escrita a mano abajo) y contra DespiecePlantillas.generar(). Sale con código 1 si algo falla. */
'use strict';
const PL = require('./despiece-plantillas.js');
const ES = require('./despiece-espacios.js');
let ok = 0, mal = 0;
const prueba = (nombre, cond, detalle) => { if (cond) ok++; else { mal++; console.log('  FALLA: ' + nombre + (detalle ? '  → ' + detalle : '')); } };
const med = q => q.largo + ' × ' + q.ancho;
const caja = { ancho: 450, alto: 550, fondo: 400 };
const base = extra => Object.assign({ caja, grosor: 15 }, extra);
const pieza = (r, rol) => r.piezas.find(q => q.rol === rol);

// 1) las 8 combinaciones sin entrepaños = tabla 2.2 del plan = generar()
console.log('1) Caja sola: 8 combinaciones contra la tabla 2.2');
const TABLA = [
  ['encima', 'entre', 'dentro', '535 × 400', '450 × 400', '420 × 400', '420 × 520'],
  ['encima', 'entre', 'fuera',  '535 × 385', '450 × 385', '420 × 385', '450 × 550'],
  ['encima', 'fuera', 'dentro', '520 × 400', '450 × 400', '450 × 400', '420 × 520'],
  ['encima', 'fuera', 'fuera',  '520 × 385', '450 × 385', '450 × 385', '450 × 550'],
  ['entre',  'entre', 'dentro', '550 × 400', '420 × 400', '420 × 400', '420 × 520'],
  ['entre',  'entre', 'fuera',  '550 × 385', '420 × 385', '420 × 385', '450 × 550'],
  ['entre',  'fuera', 'dentro', '535 × 400', '420 × 400', '450 × 400', '420 × 520'],
  ['entre',  'fuera', 'fuera',  '535 × 385', '420 × 385', '450 × 385', '450 × 550']
];
TABLA.forEach(([tapa, bs, fondo, lat, tap, bas, fon]) => {
  const r = ES.calcular(base({ tapa, base: bs, fondo }));
  const g = PL.generar('mesa_noche', caja, { grosor: 15, descontar: true, tapa, base: bs, fondo });
  const id = tapa + '/' + bs + '/' + fondo;
  prueba(id + ' ok', r.ok && r.aplicable && r.piezas.length === 4, JSON.stringify(r.avisos));
  prueba(id + ' lateral', med(pieza(r, 'lateral')) === lat, med(pieza(r, 'lateral')));
  prueba(id + ' tapa', med(pieza(r, 'tapa')) === tap, med(pieza(r, 'tapa')));
  prueba(id + ' base', med(pieza(r, 'base')) === bas, med(pieza(r, 'base')));
  prueba(id + ' fondo', med(pieza(r, 'fondo')) === fon, med(pieza(r, 'fondo')));
  prueba(id + ' = generar()', JSON.stringify(r.piezas) === JSON.stringify(g.piezas));
});

// 2) entrepaño por defecto (280 mm, retiro 20)
console.log('2) Un entrepaño: 280 mm, retiro 20');
let r = ES.calcular(base({ entrepanos: [{ altura: 280, retiro: 20 }] }));
let e = pieza(r, 'entrepano');
prueba('entrepaño 420 × 365', e && med(e) === '420 × 365', e && med(e));
prueba('cantidad 1, canto frente, veta respetar', e && e.cantidad === 1 && e.canto.l1 && !e.canto.a1 && e.veta === 'respetar');
prueba('sin avisos', r.avisos.length === 0 && r.aplicable, JSON.stringify(r.avisos));
prueba('interior 420 × 520 × 385', r.interior.ancho === 420 && r.interior.alto === 520 && r.interior.fondo === 385);
prueba('huecos 265 (abajo) y 240 (arriba)', r.espacios.length === 2 && r.espacios.some(s => s.altoLibre === 265) && r.espacios.some(s => s.altoLibre === 240), JSON.stringify(r.espacios.map(s => s.altoLibre)));
const fe = r.geometria.frontal.find(q => q.rol === 'entrepano'), le = r.geometria.lateral.find(q => q.rol === 'entrepano');
prueba('frontal del entrepaño = boceto (15, 255, 420 × 15)', fe && fe.x === 15 && fe.y === 255 && fe.w === 420 && fe.h === 15, JSON.stringify(fe));
prueba('lateral del entrepaño = boceto (20, 255, 365 × 15)', le && le.x === 20 && le.y === 255 && le.w === 365 && le.h === 15, JSON.stringify(le));

// 3) avisos
console.log('3) Avisos');
r = ES.calcular(base({ entrepanos: [{ altura: 280, retiro: 20 }, { altura: 290, retiro: 20 }] }));
let a = r.avisos.find(x => x.codigo === 'cruce');
prueba('cruce de 5 mm', a && /entrepaño 2 queda sobre el entrepaño 1: se cruzan 5 mm/.test(a.texto), a && a.texto);
prueba('el cruce trae marca y no es aplicable', a && a.marca && a.marca.h === 25 && !r.aplicable, JSON.stringify(a && a.marca));
r = ES.calcular(base({ entrepanos: [{ altura: 10 }, { altura: 521 }] }));
prueba('fuera de la caja (10 y 521)', r.avisos.filter(x => x.codigo === 'entrepano_fuera').length === 2);
r = ES.calcular(base({ entrepanos: [{ altura: 520 }, { altura: 15 }] }));
prueba('límites 15 y 520 valen', r.avisos.filter(x => x.nivel === 'error').length === 0, JSON.stringify(r.avisos));
prueba('altura 15 → hueco de abajo en 0 (aviso)', r.avisos.some(x => x.codigo === 'sin_altura'));
r = ES.calcular(base({ entrepanos: [{ altura: 100, retiro: 385 }, { altura: 200, retiro: -1 }, { altura: '' }] }));
prueba('retiro inválido y dato vacío', r.avisos.filter(x => x.codigo === 'entrepano_retiro').length === 2 && r.avisos.some(x => x.codigo === 'entrepano_dato'));
r = ES.calcular(base({ entrepanos: [{ altura: 100, espacio: 3 }] }));
prueba('espacio inexistente', r.avisos.some(x => x.codigo === 'espacio_inexistente'));

// 4) divisiones
console.log('4) Divisiones');
r = ES.calcular(base({ divisiones: [{ pos: 200 }], entrepanos: [{ altura: 280, retiro: 20 }] }));
prueba('2 columnas de 200 y 205', r.columnas.length === 2 && r.columnas[0].w === 200 && r.columnas[1].w === 205, JSON.stringify(r.columnas));
e = r.piezas.filter(q => q.rol === 'entrepano').map(med).sort().join(' | ');
prueba('entrepaños 200 × 365 y 205 × 365', e === '200 × 365 | 205 × 365', e);
let dv = pieza(r, 'division');
prueba('división 520 × 385', dv && med(dv) === '520 × 385', dv && med(dv));
prueba('espacio 1 en x=15 y espacio 2 en x=230', r.columnas[0].x === 15 && r.columnas[1].x === 230);
r = ES.calcular(base({ divisiones: [{ pos: 200 }], entrepanos: [{ altura: 280, retiro: 20, espacio: 2 }] }));
prueba('entrepaño solo en el espacio 2', r.piezas.filter(q => q.rol === 'entrepano').length === 1 && med(pieza(r, 'entrepano')) === '205 × 365');
r = ES.calcular(base({ divisiones: [{ pos: 410 }] }));
prueba('división fuera del ancho útil (410 + 15 > 420)', r.avisos.some(x => x.codigo === 'division_fuera'));
r = ES.calcular(base({ divisiones: [{ pos: 200 }, { pos: 208 }] }));
prueba('divisiones cruzadas', r.avisos.some(x => x.codigo === 'division_cruce' && /7 mm/.test(x.texto)), JSON.stringify(r.avisos));
r = ES.calcular(base({ divisiones: [{ pos: 0 }] }));
prueba('división pegada al lateral → espacio sin ancho', r.avisos.some(x => x.codigo === 'sin_ancho'));
r = ES.calcular(base({ divisiones: [{ pos: 250 }, { pos: 50 }, { pos: 150 }] }));
prueba('3 divisiones iguales se juntan (cantidad 3) y salen 4 espacios', pieza(r, 'division') && pieza(r, 'division').cantidad === 3 && r.columnas.length === 4 && r.aplicable, JSON.stringify(r.columnas));
prueba('espacios de 50, 85, 85 y 155', r.columnas.map(q => q.w).join(',') === '50,85,85,155', r.columnas.map(q => q.w).join(','));

// 5) datos inválidos y no modificar la entrada
console.log('5) Datos inválidos');
r = ES.calcular(base({ caja: { ancho: 20, alto: 550, fondo: 400 } }));
prueba('ancho menor que 2 grosores → ok false', !r.ok && !r.aplicable && r.avisos.length > 0);
r = ES.calcular({ caja, grosor: 0 });
prueba('sin grosor → ok false', !r.ok);
r = ES.calcular();
prueba('sin datos → ok false', !r.ok);
const entrada = base({ divisiones: [{ pos: 300 }, { pos: 100 }], entrepanos: [{ altura: 280, retiro: 20 }] });
const copia = JSON.stringify(entrada);
ES.calcular(entrada);
prueba('no modifica los datos de entrada', JSON.stringify(entrada) === copia);
prueba('mismo dato → mismo resultado', JSON.stringify(ES.calcular(entrada)) === JSON.stringify(ES.calcular(entrada)));

// 6) velocidad (en este equipo, NO en teléfono: allá puede ser 3 a 6 veces más lento)
console.log('6) Velocidad');
const grande = base({ divisiones: [{ pos: 100 }, { pos: 200 }, { pos: 300 }], entrepanos: Array.from({ length: 40 }, (_, i) => ({ altura: 20 + i * 12, retiro: 20 })) });
const N = 1000, t0 = process.hrtime.bigint();
for (let i = 0; i < N; i++) ES.calcular(grande);
const ms = Number(process.hrtime.bigint() - t0) / 1e6 / N;
console.log('  40 entrepaños × 4 espacios: ' + ms.toFixed(3) + ' ms por cálculo (promedio de ' + N + ')');
prueba('menos de 5 ms por cálculo en Node', ms < 5, ms.toFixed(3));

// ====================== v0.2: ESPACIOS ANIDADOS ======================
// Los grupos 8 (lector A) y 9 (lector B) y el 10 (comparación) se pueden borrar completos junto con el lector que se descarte.
const txt = r => r.piezas.slice(4).map(q => q.rol + ' ' + q.largo + ' × ' + q.ancho + ' ×' + q.cantidad).join(' | ');   // sin las 4 piezas de la caja
const huecos = r => r.espacios.map(s => [s.x, s.y, s.w, s.h].join(',')).join(' ; ');
const cods = r => r.avisos.map(x => x.codigo).join(',');
const sinN = lista => JSON.stringify(lista.map(q => [q.rol, q.x, q.y, q.w, q.h]));   // dibujo sin el número de cada panel (v0.1 numera 1, 2; A y B usan c1, c2)

// Diseños compartidos. La cajonera NO se puede escribir en v0.1 (allí la división siempre va de piso a tapa).
const CAJONERA_A = base({ arbol: { corte: { tipo: 'entrepano', pos: 300, retiro: 20 }, abajo: {}, arriba: { corte: { tipo: 'division', pos: 225 }, izquierda: {}, derecha: {} } } });
const CAJONERA_B = base({ cortes: [{ id: 'c2', tipo: 'division', pos: 225, en: 'c1.arriba' }, { id: 'c1', tipo: 'entrepano', pos: 300, retiro: 20, en: 'raiz' }] });
const DOS_V01 = base({ divisiones: [{ pos: 200 }], entrepanos: [{ altura: 280, retiro: 20, espacio: 2 }] });
const DOS_A = base({ arbol: { corte: { tipo: 'division', pos: 200 }, izquierda: {}, derecha: { corte: { tipo: 'entrepano', pos: 280, retiro: 20 }, abajo: {}, arriba: {} } } });
const DOS_B = base({ cortes: [{ id: 'c1', tipo: 'division', pos: 200, en: 'raiz' }, { id: 'c2', tipo: 'entrepano', pos: 280, retiro: 20, en: 'c1.derecha' }] });
// 3 niveles: entrepaño 300 → abajo: división 100; arriba: división 225 → derecha: entrepaño 400 retiro 30
const TRES_A = base({ arbol: { corte: { tipo: 'entrepano', pos: 300, retiro: 20 },
  abajo: { corte: { tipo: 'division', pos: 100 } },
  arriba: { corte: { tipo: 'division', pos: 225 }, derecha: { corte: { tipo: 'entrepano', pos: 400, retiro: 30 } } } } });
const TRES_B = base({ cortes: [{ id: 'c4', tipo: 'entrepano', pos: 400, retiro: 30, en: 'c3.derecha' }, { id: 'c3', tipo: 'division', pos: 225, en: 'c1.arriba' },
  { id: 'c2', tipo: 'division', pos: 100, en: 'c1.abajo' }, { id: 'c1', tipo: 'entrepano', pos: 300, retiro: 20, en: 'raiz' }] });
const TRES_PIEZAS = 'entrepano 420 × 365 ×1 | entrepano 180 × 355 ×1 | division 285 × 385 ×1 | division 220 × 385 ×1';
const TRES_HUECOS = '15,250,100,285 ; 130,250,305,285 ; 15,15,225,220 ; 255,150,180,85 ; 255,15,180,120';

// 7) v0.1 dentro del motor v0.2 (permanente). Los valores salieron de la v0.1 original.
console.log('7) Formato v0.1 en el motor v0.2 (valores de la v0.1 original)');
{
  const g1 = ES.calcular(base({ divisiones: [{ pos: 100 }, { pos: 250 }], entrepanos: [{ altura: 150, retiro: 20 }, { altura: 300, retiro: 0, espacio: 3 }] }));
  prueba('g1 piezas', txt(g1) === 'entrepano 100 × 365 ×1 | entrepano 135 × 365 ×1 | entrepano 155 × 365 ×1 | entrepano 155 × 385 ×1 | division 520 × 385 ×2', txt(g1));
  prueba('g1 huecos', huecos(g1) === '15,400,100,135 ; 15,15,100,370 ; 130,400,135,135 ; 130,15,135,370 ; 280,400,155,135 ; 280,250,155,135 ; 280,15,155,220', huecos(g1));
  prueba('g1 sin avisos, 3 columnas', cods(g1) === '' && g1.aplicable && g1.columnas.map(q => q.x + '/' + q.w).join(',') === '15/100,130/135,280/155', JSON.stringify(g1.columnas));
  const g2 = ES.calcular(base({ tapa: 'entre', base: 'fuera', fondo: 'fuera', divisiones: [{ pos: 200 }], entrepanos: [{ altura: 200, retiro: 20 }, { altura: 350, retiro: 30, espacio: 1 }, { altura: 350, retiro: 30, espacio: 2 }] }));
  prueba('g2 piezas', txt(g2) === 'entrepano 200 × 365 ×1 | entrepano 205 × 365 ×1 | entrepano 200 × 355 ×1 | entrepano 205 × 355 ×1 | division 520 × 385 ×1', txt(g2));
  prueba('g2 huecos', huecos(g2) === '15,350,200,185 ; 15,200,200,135 ; 15,15,200,170 ; 230,350,205,185 ; 230,200,205,135 ; 230,15,205,170', huecos(g2));
  const g3 = ES.calcular(base({ entrepanos: [{ altura: 280, retiro: 20 }, { altura: 290, retiro: 20 }] }));
  prueba('g3 (cruce) igual que la v0.1: ambas piezas, un aviso, no aplicable', txt(g3) === 'entrepano 420 × 365 ×2' && cods(g3) === 'cruce' && !g3.aplicable && huecos(g3) === '15,270,420,265 ; 15,15,420,230', txt(g3) + ' ' + cods(g3));
  const v = ES.calcular(DOS_V01);
  prueba('dos niveles v0.1: piezas', txt(v) === 'entrepano 205 × 365 ×1 | division 520 × 385 ×1', txt(v));
  prueba('dos niveles v0.1: huecos', huecos(v) === '15,15,200,520 ; 230,270,205,265 ; 230,15,205,240', huecos(v));
  prueba('v0.1 no agrega id a los espacios', v.espacios.every(s => !('id' in s)));
  prueba('arreglos vacíos no cuentan como formato', ES.calcular(base({ entrepanos: [], divisiones: [], cortes: [], arbol: {} })).aplicable);
}

// 8) LECTOR A (árbol anidado) - descartable
console.log('8) Lector A (árbol anidado)');
{
  const r = ES.calcular(CAJONERA_A);
  prueba('cajonera A: piezas (entrepaño 420 × 365, división de 220 de alto)', txt(r) === 'entrepano 420 × 365 ×1 | division 220 × 385 ×1', txt(r));
  prueba('cajonera A: 3 espacios con medida y id', huecos(r) === '15,250,420,285 ; 15,15,225,220 ; 255,15,180,220' && r.espacios.map(s => s.id).join(',') === 'c1.abajo,c2.izquierda,c2.derecha', huecos(r) + ' ' + r.espacios.map(s => s.id));
  prueba('cajonera A: sin avisos y aplicable', r.ok && r.aplicable && r.avisos.length === 0, JSON.stringify(r.avisos));
  prueba('cajonera A: interior 420 × 520 × 385', r.interior.ancho === 420 && r.interior.alto === 520 && r.interior.fondo === 385);
  const dv = r.geometria.frontal.find(q => q.rol === 'division');
  prueba('cajonera A: la división se dibuja solo arriba (x 240, y 15, 15 × 220)', dv && dv.x === 240 && dv.y === 15 && dv.w === 15 && dv.h === 220, JSON.stringify(dv));
  prueba('cajonera A: columnas = proyección de la división', r.columnas.length === 2 && r.columnas[0].w === 225 && r.columnas[1].x === 255 && r.columnas[1].w === 180, JSON.stringify(r.columnas));
  const g = PL.generar('mesa_noche', caja, { grosor: 15, descontar: true, tapa: 'encima', base: 'entre', fondo: 'dentro' });
  prueba('cajonera A: las 4 piezas de la caja = generar()', JSON.stringify(r.piezas.slice(0, 4)) === JSON.stringify(g.piezas));

  const t3 = ES.calcular(TRES_A);
  prueba('3 niveles A: piezas', txt(t3) === TRES_PIEZAS, txt(t3));
  prueba('3 niveles A: huecos', huecos(t3) === TRES_HUECOS, huecos(t3));
  prueba('3 niveles A: aplicable y 5 espacios', t3.aplicable && t3.espacios.length === 5, cods(t3));
  const t2 = ES.calcular(DOS_A);
  prueba('2 niveles A: piezas y huecos', txt(t2) === 'entrepano 205 × 365 ×1 | division 520 × 385 ×1' && huecos(t2) === '15,15,200,520 ; 230,270,205,265 ; 230,15,205,240', txt(t2) + ' | ' + huecos(t2));

  // cruce dentro de un espacio anidado
  let x = ES.calcular(base({ arbol: { corte: { tipo: 'division', pos: 200 }, derecha: { corte: { tipo: 'entrepano', pos: 280, retiro: 20 }, arriba: { corte: { tipo: 'entrepano', pos: 285, retiro: 20 } } } } }));
  let a = x.avisos.find(q => q.codigo === 'cruce');
  prueba('cruce anidado: texto con espacio', a && /El entrepaño c3 queda sobre el entrepaño c2: se cruzan 10 mm \(espacio c2\.arriba\)/.test(a.texto), a && a.texto);
  prueba('cruce anidado: marca (230, 250, 205 × 20) y no aplicable', a && a.marca && a.marca.x === 230 && a.marca.y === 250 && a.marca.w === 205 && a.marca.h === 20 && !x.aplicable, JSON.stringify(a && a.marca));
  prueba('cruce anidado: las dos piezas se calculan', txt(x) === 'entrepano 205 × 365 ×2 | division 520 × 385 ×1', txt(x));
  x = ES.calcular(base({ arbol: { corte: { tipo: 'entrepano', pos: 300, retiro: 20 }, arriba: { corte: { tipo: 'entrepano', pos: 295, retiro: 20 } } } }));
  a = x.avisos.find(q => q.codigo === 'cruce');
  prueba('entrepaño en el espacio de arriba que se mete bajo el que lo limita: "queda bajo"', a && /El entrepaño c2 queda bajo el entrepaño c1: se cruzan 10 mm \(espacio c1\.arriba\)/.test(a.texto), a && a.texto);
  x = ES.calcular(base({ arbol: { corte: { tipo: 'entrepano', pos: 300, retiro: 20 }, abajo: { corte: { tipo: 'entrepano', pos: 295, retiro: 20 } } } }));
  a = x.avisos.find(q => q.codigo === 'cruce');
  prueba('entrepaño en el espacio de abajo que choca con el de arriba: "queda bajo"', a && /El entrepaño c2 queda bajo el entrepaño c1: se cruzan 10 mm \(espacio c1\.abajo\)\. Baja el entrepaño c2 o sube el c1\./.test(a.texto), a && a.texto);

  // posición fuera del espacio donde está el panel
  x = ES.calcular(base({ arbol: { corte: { tipo: 'entrepano', pos: 300, retiro: 20 }, abajo: { corte: { tipo: 'entrepano', pos: 500 } } } }));
  prueba('entrepaño fuera de su espacio (500 dentro de un espacio que llega a 300)', cods(x) === 'entrepano_fuera' && /fuera del espacio c1\.abajo.*entre 15 y 285 mm/.test(x.avisos[0].texto) && !x.aplicable, x.avisos.map(q => q.texto).join(' / '));
  prueba('el entrepaño fuera no genera pieza', txt(x) === 'entrepano 420 × 365 ×1', txt(x));
  x = ES.calcular(base({ arbol: { corte: { tipo: 'division', pos: 200 }, derecha: { corte: { tipo: 'division', pos: 100 } } } }));
  prueba('división fuera de su espacio (100 dentro del espacio que empieza en 215)', cods(x) === 'division_fuera' && /fuera del espacio c1\.derecha.*entre 215 y 405 mm/.test(x.avisos[0].texto), x.avisos.map(q => q.texto).join(' / '));
  x = ES.calcular(base({ arbol: { corte: { tipo: 'division', pos: 200 }, derecha: { corte: { tipo: 'division', pos: 205 } } } }));
  prueba('división que se cruza con su vecina (10 mm)', cods(x) === 'division_cruce' && /división c2 se cruza con la división c1 \(10 mm\)/.test(x.avisos[0].texto) && txt(x) === 'division 520 × 385 ×2', x.avisos.map(q => q.texto).join(' / ') + ' ' + txt(x));
  x = ES.calcular(base({ arbol: { corte: { tipo: 'entrepano', pos: 600 } } }));
  prueba('entrepaño fuera de la caja en la raíz conserva el texto de la v0.1', /queda fuera de la caja: su altura debe estar entre 15 y 520 mm/.test(x.avisos[0].texto), x.avisos[0].texto);
  x = ES.calcular(base({ arbol: { corte: { tipo: 'entrepano', pos: 100, retiro: 400 } } }));
  prueba('retiro inválido en A', cods(x) === 'entrepano_retiro');
  x = ES.calcular(base({ arbol: { corte: { tipo: 'entrepano', pos: '' } } }));
  prueba('altura vacía en A', cods(x) === 'entrepano_dato');

  // espacios sin medida
  x = ES.calcular(base({ arbol: { corte: { tipo: 'entrepano', pos: 15 } } }));
  prueba('hueco sin altura (entrepaño sobre la base): aviso y espacio con alto 0', cods(x) === 'sin_altura' && x.aplicable && x.espacios.some(s => s.h === 0), cods(x));
  x = ES.calcular(base({ arbol: { corte: { tipo: 'entrepano', pos: 520 } } }));
  prueba('hueco de arriba sin altura (entrepaño pegado a la tapa)', cods(x) === 'sin_altura' && x.aplicable && /sobre el último entrepaño/.test(x.avisos[0].texto), cods(x));
  x = ES.calcular(base({ arbol: { corte: { tipo: 'division', pos: 0 } } }));
  prueba('espacio sin ancho (división pegada al lateral): aviso y sin espacio', cods(x) === 'sin_ancho' && x.aplicable && x.espacios.length === 1 && /c1\.izquierda/.test(x.avisos[0].texto), cods(x));
  x = ES.calcular(base({ arbol: { corte: { tipo: 'entrepano', pos: 15 }, abajo: { corte: { tipo: 'division', pos: 100 } } } }));
  prueba('corte dentro de un espacio sin alto: error sin_medida', cods(x) === 'sin_medida' && !x.aplicable && txt(x) === 'entrepano 420 × 385 ×1', cods(x) + ' ' + txt(x));
  x = ES.calcular(base({ arbol: { corte: { tipo: 'division', pos: 0 }, izquierda: { corte: { tipo: 'entrepano', pos: 100 } } } }));
  prueba('entrepaño dentro de un espacio sin ancho: error sin_medida', cods(x) === 'sin_medida' && !x.aplicable, cods(x));

  // forma del árbol
  x = ES.calcular(base({ arbol: { corte: { tipo: 'entrepano', pos: 300 }, izquierda: { corte: { tipo: 'division', pos: 100 } } } }));
  prueba('lado que no corresponde al tipo de corte', x.avisos.some(q => q.codigo === 'arbol_forma' && /entrepaño: sus lados son abajo y arriba/.test(q.texto)) && !x.aplicable);
  x = ES.calcular(base({ arbol: { abajo: { corte: { tipo: 'entrepano', pos: 100 } } } }));
  prueba('espacios adentro sin corte', cods(x) === 'arbol_forma');
  x = ES.calcular(base({ arbol: { corte: { tipo: 'cajon', pos: 100 } } }));
  prueba('tipo de corte desconocido', cods(x) === 'corte_dato' && !x.aplicable);
  x = ES.calcular(base({ arbol: { corte: { tipo: 'entrepano', pos: 600 }, abajo: { corte: { tipo: 'division', pos: 100 } } } }));
  prueba('corte con error: lo de adentro se ignora y se avisa', x.avisos.some(q => q.codigo === 'entrepano_fuera') && x.avisos.some(q => q.codigo === 'corte_ignorado') && txt(x) === '' && x.espacios.length === 1, cods(x) + ' | ' + txt(x));
  const ent = JSON.stringify(TRES_A);
  ES.calcular(TRES_A);
  prueba('A no modifica los datos de entrada', JSON.stringify(TRES_A) === ent);
  prueba('A: mismo dato → mismo resultado', JSON.stringify(ES.calcular(TRES_A)) === JSON.stringify(ES.calcular(TRES_A)));
  let prof = {};
  for (let i = 39; i >= 0; i--) prof = { corte: { tipo: 'entrepano', pos: 20 + i * 12, retiro: 20 }, abajo: {}, arriba: prof };
  const profundo = base({ arbol: prof }), t1 = process.hrtime.bigint();
  for (let i = 0; i < 1000; i++) ES.calcular(profundo);
  const msA = Number(process.hrtime.bigint() - t1) / 1e6 / 1000;
  console.log('  40 cortes anidados (A): ' + msA.toFixed(3) + ' ms por cálculo');
  prueba('A: menos de 5 ms por cálculo con 40 cortes anidados', msA < 5, msA.toFixed(3));
}

// 9) LECTOR B (lista plana de cortes) - descartable
console.log('9) Lector B (lista plana de cortes)');
{
  const r = ES.calcular(CAJONERA_B);
  prueba('cajonera B (lista desordenada): piezas', txt(r) === 'entrepano 420 × 365 ×1 | division 220 × 385 ×1', txt(r));
  prueba('cajonera B: huecos e ids', huecos(r) === '15,250,420,285 ; 15,15,225,220 ; 255,15,180,220' && r.espacios.map(s => s.id).join(',') === 'c1.abajo,c2.izquierda,c2.derecha', huecos(r));
  prueba('cajonera B: sin avisos y aplicable', r.aplicable && r.avisos.length === 0, JSON.stringify(r.avisos));
  const t3 = ES.calcular(TRES_B);
  prueba('3 niveles B (lista al revés): piezas y huecos', txt(t3) === TRES_PIEZAS && huecos(t3) === TRES_HUECOS, txt(t3) + ' | ' + huecos(t3));
  prueba('2 niveles B', txt(ES.calcular(DOS_B)) === 'entrepano 205 × 365 ×1 | division 520 × 385 ×1');

  let x = ES.calcular(base({ cortes: [{ id: 'c1', tipo: 'entrepano', pos: 300, en: 'raiz' }, { id: 'c1', tipo: 'division', pos: 100, en: 'raiz' }] }));
  prueba('identificador repetido: avisa y usa el primero', cods(x) === 'id_repetido' && !x.aplicable && txt(x) === 'entrepano 420 × 385 ×1', cods(x) + ' ' + txt(x));
  x = ES.calcular(base({ cortes: [{ id: 'c1', tipo: 'entrepano', pos: 300, en: 'raiz' }, { id: 'c2', tipo: 'division', pos: 100, en: 'c9.arriba' }] }));
  prueba('"en" que apunta a un corte que no existe', cods(x) === 'en_inexistente' && /c2.*"c9\.arriba"/.test(x.avisos[0].texto) && !x.aplicable, x.avisos.map(q => q.texto).join(' / '));
  x = ES.calcular(base({ cortes: [{ id: 'c1', tipo: 'entrepano', pos: 300, en: 'raiz' }, { id: 'c2', tipo: 'division', pos: 100, en: 'c1.izquierda' }] }));
  prueba('"en" con un lado que ese corte no tiene (entrepaño con izquierda)', cods(x) === 'en_inexistente');
  x = ES.calcular(base({ cortes: [{ id: 'c1', tipo: 'entrepano', pos: 300, en: 'raiz' }, { id: 'c2', tipo: 'division', pos: 100 }] }));
  prueba('corte sin "en"', cods(x) === 'en_inexistente');
  x = ES.calcular(base({ cortes: [{ id: 'c1', tipo: 'entrepano', pos: 300, en: 'raiz' }, { id: 'c2', tipo: 'division', pos: 100, en: 'c1.arriba' }, { id: 'c3', tipo: 'division', pos: 150, en: 'c1.arriba' }] }));
  prueba('dos cortes en el mismo espacio', cods(x) === 'espacio_ocupado' && /ya tiene el corte c2/.test(x.avisos[0].texto) && !x.aplicable, cods(x));
  x = ES.calcular(base({ cortes: [{ id: 'c1', tipo: 'entrepano', pos: 300, en: 'c2.abajo' }, { id: 'c2', tipo: 'entrepano', pos: 200, en: 'c1.abajo' }] }));
  prueba('dos cortes que se apuntan entre sí (no cuelgan de la raíz)', x.avisos.filter(q => q.codigo === 'corte_suelto').length === 2 && !x.aplicable && txt(x) === '', cods(x));
  x = ES.calcular(base({ cortes: [{ id: 'c1', tipo: 'entrepano', pos: 300, en: 'raiz' }, { id: 'c2', tipo: 'cajon', pos: 100, en: 'c1.arriba' }] }));
  prueba('tipo desconocido', cods(x) === 'corte_dato' && !x.aplicable, cods(x));
  x = ES.calcular(base({ cortes: [{ id: 'c.1', tipo: 'entrepano', pos: 300, en: 'raiz' }, { tipo: 'entrepano', pos: 300, en: 'raiz' }] }));
  prueba('identificador con punto o sin identificador', x.avisos.filter(q => q.codigo === 'corte_dato').length === 2 && txt(x) === '');
  x = ES.calcular(base({ cortes: [{ id: 'c1', tipo: 'division', pos: 200, en: 'raiz' }, { id: 'c2', tipo: 'entrepano', pos: 280, retiro: 20, en: 'c1.derecha' }, { id: 'c3', tipo: 'entrepano', pos: 285, retiro: 20, en: 'c2.arriba' }] }));
  prueba('cruce en B nombra los cortes por su id', x.avisos.some(q => q.codigo === 'cruce' && /entrepaño c3 queda sobre el entrepaño c2.*\(espacio c2\.arriba\)/.test(q.texto)), x.avisos.map(q => q.texto).join(' / '));
  x = ES.calcular(base({ cortes: [{ id: 'c1', tipo: 'entrepano', pos: 300, en: 'raiz' }, { id: 'c2', tipo: 'entrepano', pos: 500, en: 'c1.abajo' }] }));
  prueba('fuera de su espacio en B', cods(x) === 'entrepano_fuera' && /entrepaño c2 queda fuera del espacio c1\.abajo/.test(x.avisos[0].texto));
  const ent = JSON.stringify(TRES_B);
  ES.calcular(TRES_B);
  prueba('B no modifica los datos de entrada', JSON.stringify(TRES_B) === ent);
  prueba('B: mismo dato → mismo resultado', JSON.stringify(ES.calcular(TRES_B)) === JSON.stringify(ES.calcular(TRES_B)));
}

// 10) Comparación v0.1 = A = B, y formatos mezclados (los casos de un formato descartado se borran con él)
console.log('10) Comparación entre formatos y formatos mezclados');
{
  const v = ES.calcular(DOS_V01), a = ES.calcular(DOS_A), b = ES.calcular(DOS_B);
  prueba('2 niveles: piezas idénticas en v0.1, A y B', JSON.stringify(v.piezas) === JSON.stringify(a.piezas) && JSON.stringify(v.piezas) === JSON.stringify(b.piezas));
  prueba('2 niveles: huecos, columnas, interior y aplicable idénticos', [a, b].every(q => huecos(q) === huecos(v) && JSON.stringify(q.columnas) === JSON.stringify(v.columnas) && JSON.stringify(q.interior) === JSON.stringify(v.interior) && q.aplicable === v.aplicable));
  prueba('2 niveles: dibujo frontal y lateral idénticos (sin los números de panel)', [a, b].every(q => sinN(q.geometria.frontal) === sinN(v.geometria.frontal) && sinN(q.geometria.lateral) === sinN(v.geometria.lateral)));
  const ca = ES.calcular(CAJONERA_A), cb = ES.calcular(CAJONERA_B);
  prueba('cajonera: A y B dan exactamente el mismo resultado', JSON.stringify(ca) === JSON.stringify(cb));
  const ta = ES.calcular(TRES_A), tb = ES.calcular(TRES_B);
  prueba('3 niveles: A y B dan exactamente el mismo resultado', JSON.stringify(ta) === JSON.stringify(tb));
  // el mismo mueble de 3 niveles con otra distribución de lados también cuadra entre A y B
  const A4 = base({ arbol: { corte: { tipo: 'division', pos: 200 }, izquierda: { corte: { tipo: 'entrepano', pos: 150, retiro: 20 } }, derecha: { corte: { tipo: 'entrepano', pos: 280, retiro: 20 }, arriba: { corte: { tipo: 'division', pos: 300 } } } } });
  const B4 = base({ cortes: [{ id: 'c1', tipo: 'division', pos: 200, en: 'raiz' }, { id: 'c2', tipo: 'entrepano', pos: 150, retiro: 20, en: 'c1.izquierda' }, { id: 'c3', tipo: 'entrepano', pos: 280, retiro: 20, en: 'c1.derecha' }, { id: 'c4', tipo: 'division', pos: 300, en: 'c3.arriba' }] });
  prueba('otro 3 niveles: A y B idénticos y aplicable', JSON.stringify(ES.calcular(A4)) === JSON.stringify(ES.calcular(B4)) && ES.calcular(A4).aplicable);

  // formatos mezclados: avisa y no calcula
  const mezcla = (nombre, d, esperado) => {
    const r = ES.calcular(d);
    prueba('mezcla ' + nombre + ': ok false, un aviso formato_mezclado y sin piezas', !r.ok && !r.aplicable && r.piezas.length === 0 && cods(r) === 'formato_mezclado' && r.avisos[0].texto.indexOf(esperado) >= 0, JSON.stringify(r.avisos));
  };
  mezcla('cortes + entrepanos', base({ cortes: [{ id: 'c1', tipo: 'entrepano', pos: 300, en: 'raiz' }], entrepanos: [{ altura: 100 }] }), 'v0.1 y B');
  mezcla('arbol + divisiones', base({ arbol: { corte: { tipo: 'entrepano', pos: 300 } }, divisiones: [{ pos: 100 }] }), 'v0.1 y A');
  mezcla('arbol + cortes', base({ arbol: { corte: { tipo: 'entrepano', pos: 300 } }, cortes: [{ id: 'c1', tipo: 'entrepano', pos: 300, en: 'raiz' }] }), 'A y B');
  const r = ES.calcular(base({ entrepanos: [], divisiones: [], cortes: TRES_B.cortes }));
  prueba('arreglos vacíos de otro formato no cuentan: calcula', r.ok && txt(r) === TRES_PIEZAS);
  // la caja inválida sigue avisando igual en A y B
  prueba('caja inválida con A: ok false', !ES.calcular(base({ caja: { ancho: 20, alto: 550, fondo: 400 }, arbol: { corte: { tipo: 'entrepano', pos: 100 } } })).ok);
  prueba('caja inválida con B: ok false', !ES.calcular(base({ caja: { ancho: 20, alto: 550, fondo: 400 }, cortes: TRES_B.cortes })).ok);
}

console.log('\n' + ok + ' pruebas bien, ' + mal + ' con falla.');
process.exit(mal ? 1 : 0);
