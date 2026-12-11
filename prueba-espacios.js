/* DESPIECE RH · prueba-espacios.js · v0.9
   CHANGELOG
   v0.9: pruebas del motor despiece-espacios.js v0.9 (salida nueva `ejes`, glosario de ejes). Los grupos 1 a 15 NO se tocaron; solo cambia la prueba de ES.VERSION ('0.8' pasa a '0.9'). Las pruebas de `ejes` están aparte, en prueba-ejes.js. // POR VERIFICAR: esta versión no se pudo correr al preparar el cambio porque falta despiece-plantillas.js; el resto de la prueba compara dos resultados del mismo motor, así que agregar `ejes` no cambia esas igualdades.
   v0.8: pruebas del motor despiece-espacios.js v0.8 (fondo 'sin' = sin fondo trasero). Los grupos 1 a 14 NO se tocaron; solo cambia la prueba de ES.VERSION ('0.7' pasa a '0.8').
     Grupo 15 nuevo: (a) valores calculados a mano (450 × 550 × 400, grosor 15) sin fondo trasero; (b) entrepaños y divisiones con el fondo útil completo; (c) grosorFondo se ignora (también inválido);
     (d) con tapaBaja / baseSube; (e) cajas, dibujo y cruce sin la pieza de fondo en 8 combinaciones; (f) 'dentro', 'fuera', sin dato y valores raros siguen igual; (g) 300 diseños al azar (semilla fija); (h) entrada intacta.
   v0.7: pruebas del motor despiece-espacios.js v0.7 (tapaBaja y baseSube). Los grupos 1 a 13 NO se tocaron (mismos casos y valores esperados); solo cambia la prueba de ES.VERSION ('0.6' pasa a '0.7').
     Grupo 14 nuevo: (a) sin los campos, en 0, vacíos o null = resultado idéntico (8 combinaciones); (b) valores calculados a mano (450 × 550 × 400, grosor 15) con tapa hundida 30, base levantada 40 y las dos;
     (c) se ignoran con tapa 'encima' / base 'fuera'; (d) entrepaños y divisiones se miden desde el nuevo piso y techo del interior; (e) valores inválidos y suma que deja el interior sin altura (borde 519 / 520);
     (f) geometría frontal = cajas 3D en 8 combinaciones × 4 valores; (g) 300 diseños al azar (semilla fija): todo queda dentro de la caja y del interior, sin errores; (h) la entrada no se modifica.
   v0.6: pruebas del motor despiece-espacios.js v0.6 (aFormatoB). Grupo 13 nuevo: conversión v0.1 → B (diseños a mano, forma exacta, datos a medio escribir, columna sin ancho, 400 diseños al azar con semilla fija). Grupos 1 a 12 NO se tocaron; solo cambia la prueba de ES.VERSION ('0.5' pasa a '0.6').
   v0.5: pruebas del motor despiece-espacios.js v0.5 (grosorFondo). Los grupos 1 a 11 NO se tocaron (mismos casos y valores esperados); solo cambia la prueba de ES.VERSION ('0.4' pasa a '0.5').
     Grupo 12 nuevo: (a) sin grosorFondo, null, vacío o igual al grosor = resultado idéntico al de antes (8 combinaciones × 5 valores, con un diseño de divisiones y entrepaños);
     (b) valores calculados a mano con grosorFondo 6 y fondo dentro / fuera (450 × 550 × 400, grosor 15); (c) grosorFondo 18 (mayor que la lámina); (d) cajas = geometría y cruce = piezas
     en 8 combinaciones × 3 fondos × 3 diseños; (e) valores inválidos y el aviso del fondo; (f) la entrada no se modifica y el resultado es repetible.
   v0.4: pruebas del motor despiece-espacios.js v0.4 (la caja ya no se pide a despiece-plantillas.js; el motor trae sus propias reglas). Los grupos 1 a 10
     NO se tocaron (mismos casos y mismos valores esperados; el valor esperado del grupo 1 sigue saliendo de la tabla escrita a mano y de generar()).
     Grupo 11 nuevo: (a) ES.VERSION y medidasIniciales() (formato igual a DespiecePlantillas.lista()[0].medidas y devuelve copia); (b) la caja propia = generar()
     en las 8 combinaciones tapa/base/fondo × 6 medidas × 5 grosores, con las 4 piezas idénticas campo por campo; (c) cantos reemplazados = generar(); (d) medidas
     y grosores inválidos: mismos textos de aviso que generar() y código 'caja'; (e) ya no existe el aviso sin_plantillas y op.plantillas se ignora;
     (f) el archivo del motor no tiene require ni referencia al módulo de plantillas (fuera de sus comentarios).
     DespiecePlantillas (PL) se sigue cargando aquí SOLO como referencia de comparación; es temporal hasta que se retire la pantalla «Desde plantilla» (paso 3):
     entonces se decide si se congelan los valores esperados o se quita el grupo 11 (b)-(d).
   v0.3: se elige el formato B y se descarta A (motor despiece-espacios.js v0.3). Se borran el grupo 8 (lector A), los casos de A del grupo 10 y el
     cronómetro de A; el grupo 9 (B) pasa a ser el 8 y la comparación pasa a ser el 9 (v0.1 = B y formatos mezclados). Grupo 10 nuevo: salida
     `cajas` y `cruce` (contrato del visor). Los grupos 1 a 7 y todos los casos de v0.1 y B se conservan sin modificar su valor esperado
     (excepto: "arbol: {}" sale de la prueba de arreglos vacíos, y se agrega la prueba del id reservado en B).
   v0.2: se agregan los grupos 7 a 10 para el motor de espacios anidados (despiece-espacios.js v0.2): 7) formato v0.1 con valores tomados de la v0.1
     original, 8) lector A (árbol), 9) lector B (lista plana), 10) comparación v0.1 = A = B y formatos mezclados. Los grupos 1 a 6 (las 78
     pruebas de la v0.1) NO se tocaron. Cuando se descarte A o B: borrar su grupo (8 o 9) y los casos de ese formato en el grupo 10.
   v0.1: pruebas del motor de caja + entrepaños + divisiones.
   Pruebas en Node del motor de espacios. Poner junto a despiece-plantillas.js (solo como referencia) y despiece-espacios.js y correr:  node prueba-espacios.js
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
const txt = r => r.piezas.slice(4).map(q => q.rol + ' ' + q.largo + ' × ' + q.ancho + ' ×' + q.cantidad).join(' | ');   // sin las 4 piezas de la caja
const huecos = r => r.espacios.map(s => [s.x, s.y, s.w, s.h].join(',')).join(' ; ');
const cods = r => r.avisos.map(x => x.codigo).join(',');
const sinN = lista => JSON.stringify(lista.map(q => [q.rol, q.x, q.y, q.w, q.h]));   // dibujo sin el número de cada panel (v0.1 numera 1, 2; B usa c1, c2)

// Diseños compartidos. La cajonera NO se puede escribir en v0.1 (allí la división siempre va de piso a tapa).
const CAJONERA_B = base({ cortes: [{ id: 'c2', tipo: 'division', pos: 225, en: 'c1.arriba' }, { id: 'c1', tipo: 'entrepano', pos: 300, retiro: 20, en: 'raiz' }] });
const DOS_V01 = base({ divisiones: [{ pos: 200 }], entrepanos: [{ altura: 280, retiro: 20, espacio: 2 }] });
const DOS_B = base({ cortes: [{ id: 'c1', tipo: 'division', pos: 200, en: 'raiz' }, { id: 'c2', tipo: 'entrepano', pos: 280, retiro: 20, en: 'c1.derecha' }] });
// 3 niveles: entrepaño 300 → abajo: división 100; arriba: división 225 → derecha: entrepaño 400 retiro 30 (en B: TRES_B)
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
  prueba('arreglos vacíos no cuentan como formato', ES.calcular(base({ entrepanos: [], divisiones: [], cortes: [] })).aplicable);
}

// 8) LECTOR B (lista plana de cortes)
console.log('8) Lector B (lista plana de cortes)');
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
  x = ES.calcular(base({ cortes: [{ id: 'base', tipo: 'entrepano', pos: 300, en: 'raiz' }, { id: 'lat-izq', tipo: 'division', pos: 100, en: 'raiz' }, { id: 'c1', tipo: 'entrepano', pos: 200, en: 'raiz' }] }));
  prueba('ids reservados (base, lat-izq) en B: corte_dato y no se calculan', x.avisos.filter(q => q.codigo === 'corte_dato').length === 2 && txt(x) === 'entrepano 420 × 385 ×1' && !x.aplicable, cods(x) + ' ' + txt(x));
  const ent = JSON.stringify(TRES_B);
  ES.calcular(TRES_B);
  prueba('B no modifica los datos de entrada', JSON.stringify(TRES_B) === ent);
  prueba('B: mismo dato → mismo resultado', JSON.stringify(ES.calcular(TRES_B)) === JSON.stringify(ES.calcular(TRES_B)));
}

// 9) Comparación v0.1 = B, y formatos mezclados
console.log('9) Comparación entre formatos y formatos mezclados');
{
  const v = ES.calcular(DOS_V01), b = ES.calcular(DOS_B);
  prueba('2 niveles: piezas idénticas en v0.1 y B', JSON.stringify(v.piezas) === JSON.stringify(b.piezas));
  prueba('2 niveles: huecos, columnas, interior y aplicable idénticos', [b].every(q => huecos(q) === huecos(v) && JSON.stringify(q.columnas) === JSON.stringify(v.columnas) && JSON.stringify(q.interior) === JSON.stringify(v.interior) && q.aplicable === v.aplicable));
  prueba('2 niveles: dibujo frontal y lateral idénticos (sin los números de panel)', [b].every(q => sinN(q.geometria.frontal) === sinN(v.geometria.frontal) && sinN(q.geometria.lateral) === sinN(v.geometria.lateral)));
  // otra distribución de lados en 3 niveles
  const B4 = base({ cortes: [{ id: 'c1', tipo: 'division', pos: 200, en: 'raiz' }, { id: 'c2', tipo: 'entrepano', pos: 150, retiro: 20, en: 'c1.izquierda' }, { id: 'c3', tipo: 'entrepano', pos: 280, retiro: 20, en: 'c1.derecha' }, { id: 'c4', tipo: 'division', pos: 300, en: 'c3.arriba' }] });
  prueba('otro 3 niveles en B: aplicable, 5 espacios y 8 líneas de piezas (200 y 205 de entrepaño, divisiones 520 y 240)', ES.calcular(B4).aplicable && ES.calcular(B4).espacios.length === 5 && ES.calcular(B4).piezas.map(q => q.largo + '×' + q.ancho).slice(4).join() === '200×365,205×365,520×385,240×385', cods(ES.calcular(B4)) + ' ' + ES.calcular(B4).espacios.length);

  // formatos mezclados: avisa y no calcula
  const mezcla = (nombre, d, esperado) => {
    const r = ES.calcular(d);
    prueba('mezcla ' + nombre + ': ok false, un aviso formato_mezclado y sin piezas', !r.ok && !r.aplicable && r.piezas.length === 0 && cods(r) === 'formato_mezclado' && r.avisos[0].texto.indexOf(esperado) >= 0, JSON.stringify(r.avisos));
  };
  mezcla('cortes + entrepanos', base({ cortes: [{ id: 'c1', tipo: 'entrepano', pos: 300, en: 'raiz' }], entrepanos: [{ altura: 100 }] }), 'v0.1 y B');
  const r = ES.calcular(base({ entrepanos: [], divisiones: [], cortes: TRES_B.cortes }));
  prueba('arreglos vacíos de otro formato no cuentan: calcula', r.ok && txt(r) === TRES_PIEZAS);
  // la caja inválida sigue avisando igual en B
  prueba('caja inválida con B: ok false', !ES.calcular(base({ caja: { ancho: 20, alto: 550, fondo: 400 }, cortes: TRES_B.cortes })).ok);
}

// 10) CAJAS y CRUCE (contrato del visor, plan de vistas sección 4)
console.log('10) Cajas 3D y cruce con la lista de corte');
{
  const ids = r => r.cajas.map(c => c.id);
  const dim = (c, a, b) => c[a] + ' × ' + c[b];
  // 10.1) las 8 combinaciones: las 5 cajas de la caja contra la tabla 2.2 (a mano) y contra las fórmulas del plan de vistas
  TABLA.forEach(([tapa, bs, fondo, lat, tap, bas, fon]) => {
    const r = ES.calcular(base({ tapa, base: bs, fondo })), id = tapa + '/' + bs + '/' + fondo;
    const c = {}; r.cajas.forEach(q => { c[q.id] = q; });
    prueba(id + ' cajas: 5 con los ids de la caja', ids(r).join(',') === 'lat-izq,lat-der,base,tapa,fondo', ids(r).join(','));
    prueba(id + ' cajas: medidas de corte = tabla 2.2', dim(c['lat-izq'], 'h', 'd') === lat && dim(c['lat-der'], 'h', 'd') === lat && dim(c.tapa, 'w', 'd') === tap && dim(c.base, 'w', 'd') === bas && dim(c.fondo, 'w', 'h') === fon, JSON.stringify(r.cajas));
    const W = 450, H = 550, D = 400, t = 15, tE = tapa === 'encima', bF = bs === 'fuera', fF = fondo === 'fuera';
    const yL = bF ? t : 0, hL = H - (tE ? t : 0) - (bF ? t : 0), dL = fF ? D - t : D;
    const esp = [['lat-izq', 0, yL, 0, t, hL, dL], ['lat-der', W - t, yL, 0, t, hL, dL], ['base', bF ? 0 : t, 0, 0, bF ? W : W - 2 * t, t, dL],
      ['tapa', tE ? 0 : t, H - t, 0, tE ? W : W - 2 * t, t, dL], ['fondo', fF ? 0 : t, fF ? 0 : t, D - t, fF ? W : W - 2 * t, fF ? H : H - 2 * t, t]];
    prueba(id + ' cajas: posiciones y medidas = fórmulas del plan de vistas', esp.every(([k, x, y, z, w, h, d]) => [c[k].x, c[k].y, c[k].z, c[k].w, c[k].h, c[k].d].join() === [x, y, z, w, h, d].join()), JSON.stringify(r.cajas));
    prueba(id + ' cruce de la caja: 4 líneas, lateral con 2 cajas', r.cruce.length === 4 && r.cruce[0].cajas.join() === 'lat-izq,lat-der' && r.cruce.every((q, i) => q.pieza === i));
  });

  // 10.2) ids y roles de cada formato
  const rv = ES.calcular(base({ divisiones: [{ pos: 100 }, { pos: 250 }], entrepanos: [{ altura: 150, retiro: 20 }, { altura: 300, retiro: 0, espacio: 3 }] }));
  prueba('v0.1: ids e1@1, e1@2, e1@3 (entrepaño "todos" en 3 columnas), e2 y d1, d2', ids(rv).slice(5).join(',') === 'e1@1,e1@2,e1@3,e2,d1,d2', ids(rv).join(','));
  prueba('v0.1: sin espacioId', rv.cajas.every(q => !('espacioId' in q)));
  const r1 = ES.calcular(base({ entrepanos: [{ altura: 280, retiro: 20 }] }));
  prueba('v0.1 con una sola columna: el id es e1 (sin @)', ids(r1).slice(5).join(',') === 'e1', ids(r1).join(','));
  const rb = ES.calcular(TRES_B);
  prueba('B: el id de la caja es el id del corte (c1..c4) y los roles son entrepano o division', ids(rb).slice(5).sort().join(',') === 'c1,c2,c3,c4' && rb.cajas.slice(5).every(q => q.rol === (q.id === 'c1' || q.id === 'c4' ? 'entrepano' : 'division')), JSON.stringify(rb.cajas.slice(5)));
  const eid = {}; rb.cajas.slice(5).forEach(q => { eid[q.id] = q.espacioId; });
  prueba('B: espacioId = espacio que parte cada corte', eid.c1 === 'raiz' && eid.c2 === 'c1.abajo' && eid.c3 === 'c1.arriba' && eid.c4 === 'c3.derecha', JSON.stringify(eid));
  [rv, rb, ES.calcular(CAJONERA_B), ES.calcular(DOS_V01)].forEach((r, i) => prueba('ids únicos (diseño ' + (i + 1) + ')', new Set(ids(r)).size === r.cajas.length));
  prueba('una caja por pieza: cajas = suma de cantidades', [rv, rb, ES.calcular(DOS_V01)].every(r => r.cajas.length === r.piezas.reduce((s, q) => s + q.cantidad, 0)));

  // 10.3) valores de las cajas de panel (a mano: entrepaño 300 retiro 20 y división 225 en 450 × 550 × 400, t = 15)
  const cb = ES.calcular(CAJONERA_B), e = cb.cajas.find(q => q.id === 'c1'), d = cb.cajas.find(q => q.id === 'c2');
  prueba('cajonera: entrepaño c1 x 15, y 300, z 20, 420 × 15 × 365', [e.x, e.y, e.z, e.w, e.h, e.d].join() === '15,300,20,420,15,365', JSON.stringify(e));
  prueba('cajonera: división c2 x 240, y 315, z 0, 15 × 220 × 385 (de la cara de arriba del entrepaño a la tapa)', [d.x, d.y, d.z, d.w, d.h, d.d].join() === '240,315,0,15,220,385', JSON.stringify(d));

  // 10.4) las cajas coinciden con el dibujo 2D (geometria) en 8 combinaciones × 3 diseños
  let n2d = 0, malos = [];
  const disenos = [d => d, d => Object.assign(d, { divisiones: [{ pos: 100 }, { pos: 250 }], entrepanos: [{ altura: 150, retiro: 20 }, { altura: 300, espacio: 3 }] }), d => Object.assign(d, { cortes: TRES_B.cortes })];
  TABLA.forEach(([tapa, bs, fondo]) => disenos.forEach((mk, k) => {
    const r = ES.calcular(base(mk({ tapa, base: bs, fondo }))), H = 550, tag = tapa + '/' + bs + '/' + fondo + '#' + k;
    const frontal = r.geometria.frontal, lateral = r.geometria.lateral;
    const okF = frontal.length === r.cajas.length && frontal.every(f => r.cajas.some(c => c.rol === f.rol && c.x === f.x && H - (c.y + c.h) === f.y && c.w === f.w && c.h === f.h));
    const okL = lateral.every(l => r.cajas.some(c => c.rol === l.rol && c.z === l.x && H - (c.y + c.h) === l.y && c.d === l.w && c.h === l.h));
    n2d++; if (!okF || !okL) malos.push(tag + (okF ? '' : ' frontal') + (okL ? '' : ' lateral'));
  }));
  prueba('proyección frontal y lateral de las cajas = geometria (' + n2d + ' casos)', malos.length === 0, malos.join('; '));

  // 10.5) cruce: cada línea de piezas une sus cajas (cantidad y medidas)
  const corte = (c) => c.rol === 'fondo' ? [c.w, c.h] : (c.rol === 'entrepano' || c.rol === 'tapa' || c.rol === 'base') ? [c.w, c.d] : [c.h, c.d];
  let malosC = [];
  [rv, rb, cb, ES.calcular(DOS_V01), ...TABLA.map(([tapa, bs, fondo]) => ES.calcular(base({ tapa, base: bs, fondo, cortes: TRES_B.cortes })))].forEach((r, i) => {
    const todas = [].concat(...r.cruce.map(q => q.cajas)).sort().join();
    const lineasOk = r.cruce.length === r.piezas.length && r.cruce.every((q, j) => q.pieza === j && q.cajas.length === r.piezas[j].cantidad &&
      q.cajas.every(id => { const c = r.cajas.find(z => z.id === id); return c && c.rol === r.piezas[j].rol && corte(c).join() === [r.piezas[j].largo, r.piezas[j].ancho].join(); }));
    if (!lineasOk || todas !== ids(r).sort().join()) malosC.push('#' + i);
  });
  prueba('cruce: una línea por pieza, cantidad = nº de cajas, medidas iguales y cada caja en una sola línea', malosC.length === 0, malosC.join(' '));
  prueba('cruce: la división d1 y d2 de v0.1 comparten línea (520 × 385 ×2)', rv.cruce[rv.cruce.length - 1].cajas.join() === 'd1,d2' && rv.piezas[rv.cruce[rv.cruce.length - 1].pieza].cantidad === 2);

  // 10.6) lo que no debe cambiar
  const claves = 'rol,matRol,nombre,largo,ancho,cantidad,veta,canto';
  prueba('piezas de panel: mismos campos de siempre (sin ids de cajas)', [rv, rb].every(r => r.piezas.slice(4).every(q => Object.keys(q).join() === claves)), JSON.stringify(Object.keys(rb.piezas[4])));
  const malo = ES.calcular(base({ caja: { ancho: 20, alto: 550, fondo: 400 }, cortes: TRES_B.cortes }));
  prueba('caja inválida: cajas y cruce vacíos', !malo.ok && malo.cajas.length === 0 && malo.cruce.length === 0);
  const mez = ES.calcular(base({ cortes: TRES_B.cortes, entrepanos: [{ altura: 100 }] }));
  prueba('formato mezclado: cajas y cruce vacíos', !mez.ok && mez.cajas.length === 0 && mez.cruce.length === 0);
  const ar = ES.calcular(base({ arbol: { corte: { tipo: 'entrepano', pos: 300 } } }));
  prueba('la clave "arbol" (formato A descartado) se ignora: solo la caja, sin avisos', ar.ok && ar.aplicable && ar.avisos.length === 0 && ar.piezas.length === 4 && ar.cajas.length === 5, cods(ar));
  const ent = JSON.stringify(TRES_B); ES.calcular(TRES_B);
  prueba('cajas no modifica los datos de entrada', JSON.stringify(TRES_B) === ent);
  prueba('cajas: mismo dato → mismo resultado', JSON.stringify(ES.calcular(TRES_B)) === JSON.stringify(ES.calcular(TRES_B)));
}

// 11) v0.4: la caja ya no depende de las plantillas
console.log('11) Caja propia del motor (v0.4) contra generar()');
{
  const fs = require('fs'), path = require('path');
  const med11 = [[450, 550, 400], [300, 700, 350], [800, 2000, 600], [100, 100, 100], [1200, 750, 500], [61, 31, 16]];
  const grosores = [6, 9, 15, 18, 25];
  const cantosEj = [undefined, { lateral: { l1: true, l2: true } }, { tapa: { a1: false, a2: true }, fondo: { l1: true } }, { base: {} }];

  // (a) versión y medidas iniciales
  prueba('ES.VERSION = 0.9', ES.VERSION === '0.9', ES.VERSION);
  const mi = ES.medidasIniciales();
  prueba('medidasIniciales: ancho 450, alto 550, fondo 400 (en ese orden)', mi.length === 3 && mi.map(x => x.id + '=' + x.valor).join() === 'ancho=450,alto=550,fondo=400', JSON.stringify(mi));
  prueba('medidasIniciales: mismo formato y etiquetas que DespiecePlantillas.lista()[0].medidas', JSON.stringify(mi) === JSON.stringify(PL.lista()[0].medidas));
  mi[0].valor = 1; mi.pop();
  prueba('medidasIniciales: devuelve copia (cambiarla no afecta la siguiente llamada)', ES.medidasIniciales().length === 3 && ES.medidasIniciales()[0].valor === 450);

  // (b) y (c) la caja propia = generar()
  let casos = 0, malos = [];
  [].concat(...['encima', 'entre'].map(tp => ['entre', 'fuera'].map(bs => ['dentro', 'fuera'].map(fd => [tp, bs, fd])))).forEach(tupla => {
    tupla.forEach(([tapa, bs, fondo]) => med11.forEach(([ancho, alto, fon]) => grosores.forEach(grosor => cantosEj.forEach(cantos => {
      const datos = { caja: { ancho, alto, fondo: fon }, grosor, tapa, base: bs, fondo };
      const r = ES.calcular(datos, cantos ? { cantos } : undefined);
      const g = PL.generar('mesa_noche', { ancho, alto, fondo: fon }, { grosor, descontar: true, tapa, base: bs, fondo, cantos });
      casos++;
      const igual = g.ok ? (r.ok && r.aplicable && JSON.stringify(r.piezas) === JSON.stringify(g.piezas)) : (!r.ok && !r.aplicable && r.piezas.length === 0);
      if (!igual) malos.push([tapa, bs, fondo, ancho, alto, fon, grosor, cantos ? Object.keys(cantos).join('+') : '-'].join('/'));
    }))));
  });
  prueba('caja propia = generar() en ' + casos + ' casos (8 combinaciones × 6 medidas × 5 grosores × 4 juegos de cantos; las 4 piezas idénticas, campo por campo)', casos === 8 * 6 * 5 * 4 && malos.length === 0, malos.slice(0, 5).join(' | '));

  // (d) medidas y grosores inválidos: mismos textos que generar()
  const invalidas = [[20, 550, 400, 15], [450, 10, 400, 15], [450, 550, 15, 15], [30, 550, 400, 15], [450, 30, 400, 15], [450, 550, 14, 15],
    ['', 550, 400, 15], [0, 550, 400, 15], [-5, 550, 400, 15], ['abc', 550, 400, 15], [450, null, 400, 15], [450, 550, undefined, 15], [450, 550, Infinity, 15], [20, 20, 5, 15], [450, 550, 400, 300]];
  let malosI = [];
  invalidas.forEach(([ancho, alto, fon, grosor], i) => {
    const r = ES.calcular({ caja: { ancho, alto, fondo: fon }, grosor });
    const g = PL.generar('mesa_noche', { ancho, alto, fondo: fon }, { grosor, descontar: true });
    const textos = r.avisos.map(a => a.texto), codigos = r.avisos.every(a => a.nivel === 'error' && a.codigo === 'caja');
    if (r.ok || r.aplicable || g.ok || textos.join('|') !== g.avisos.join('|') || !codigos || r.avisos.length === 0) malosI.push('#' + i + ' ' + JSON.stringify(textos));
  });
  prueba('medidas inválidas (' + invalidas.length + ' casos): ok = false y los mismos textos de aviso que generar(), con código "caja"', malosI.length === 0, malosI.join(' '));
  const sg = ES.calcular({ caja: caja, grosor: 0 }), sg2 = ES.calcular({ caja: caja });
  prueba('sin grosor: aviso "grosor" (igual que antes)', !sg.ok && sg.avisos[0].codigo === 'grosor' && !sg2.ok && sg2.avisos[0].codigo === 'grosor');

  // (e) ya no hay aviso sin_plantillas y op.plantillas se ignora
  const dBase = { caja, grosor: 15, tapa: 'entre', base: 'fuera', fondo: 'fuera', entrepanos: [{ altura: 280, retiro: 20 }] };
  const sin = ES.calcular(dBase), con = ES.calcular(dBase, { plantillas: {} }), nulo = ES.calcular(dBase, { plantillas: null });
  prueba('op.plantillas se ignora (vacío o nulo): mismo resultado, sin aviso sin_plantillas', JSON.stringify(sin) === JSON.stringify(con) && JSON.stringify(sin) === JSON.stringify(nulo) && !sin.avisos.some(a => a.codigo === 'sin_plantillas') && sin.ok && sin.aplicable, cods(sin));

  // (f) el archivo del motor ya no menciona ni carga el módulo de plantillas (fuera de sus comentarios)
  const fuente = fs.readFileSync(path.join(__dirname, 'despiece-espacios.js'), 'utf8'), codigo = fuente.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
  prueba('el motor no usa require ni nombra DespiecePlantillas / despiece-plantillas / sin_plantillas fuera de los comentarios', !/\brequire\s*\(/.test(codigo) && !/DespiecePlantillas|despiece-plantillas|sin_plantillas/.test(codigo), (codigo.match(/.{0,30}(require\s*\(|DespiecePlantillas|despiece-plantillas|sin_plantillas).{0,30}/) || [''])[0]);
}

// 12) v0.5: grosor del fondo trasero (grosorFondo)
console.log('12) Grosor del fondo trasero (v0.5)');
{
  const dB = o => Object.assign({ caja: { ancho: 450, alto: 550, fondo: 400 }, grosor: 15 }, o);
  const combos = [];
  ['encima', 'entre'].forEach(tp => ['entre', 'fuera'].forEach(bs => ['dentro', 'fuera'].forEach(fd => combos.push([tp, bs, fd]))));
  const dis1 = { divisiones: [{ pos: 100 }, { pos: 250 }], entrepanos: [{ altura: 150, retiro: 20 }, { altura: 300, retiro: 0, espacio: 3 }] };

  // (a) sin grosorFondo = igual que antes
  let malosA = [];
  combos.forEach(([tapa, bs, fondo]) => {
    const r0 = JSON.stringify(ES.calcular(dB(Object.assign({ tapa, base: bs, fondo }, dis1))));
    [undefined, null, '', 15, '15'].forEach(v => {
      const r1 = JSON.stringify(ES.calcular(dB(Object.assign({ tapa, base: bs, fondo, grosorFondo: v }, dis1))));
      if (r1 !== r0) malosA.push(tapa + '/' + bs + '/' + fondo + ' gf=' + JSON.stringify(v));
    });
  });
  prueba('sin grosorFondo, null, vacío o igual al grosor: resultado idéntico (8 combinaciones × 5 valores)', malosA.length === 0, malosA.slice(0, 4).join(' | '));

  // (b) a mano: tf = 6, fondo dentro (tapa encima, base entre)
  let r6 = ES.calcular(dB({ grosorFondo: 6, entrepanos: [{ altura: 280, retiro: 20 }], divisiones: [{ pos: 200 }] }));
  prueba('tf 6, fondo dentro: caja igual que siempre (535 × 400, 450 × 400, 420 × 400, 420 × 520)', r6.ok && med(pieza(r6, 'lateral')) === '535 × 400' && med(pieza(r6, 'tapa')) === '450 × 400' && med(pieza(r6, 'base')) === '420 × 400' && med(pieza(r6, 'fondo')) === '420 × 520', JSON.stringify(r6.piezas.slice(0, 4).map(med)));
  prueba('tf 6: interior fondo 394 (antes 385)', r6.interior.fondo === 394 && r6.interior.ancho === 420 && r6.interior.alto === 520, JSON.stringify(r6.interior));
  prueba('tf 6: entrepaños 200 × 374 y 205 × 374 (retiro 20) y división 520 × 394', r6.piezas.filter(q => q.rol === 'entrepano').map(med).sort().join(' | ') === '200 × 374 | 205 × 374' && med(pieza(r6, 'division')) === '520 × 394', txt(r6));
  const fo6 = r6.cajas.find(c => c.id === 'fondo');
  prueba('tf 6, dentro: caja del fondo x15 y15 z394, 420 × 520 × 6', [fo6.x, fo6.y, fo6.z, fo6.w, fo6.h, fo6.d].join() === '15,15,394,420,520,6', JSON.stringify(fo6));
  const en6 = r6.cajas.find(c => c.rol === 'entrepano');
  prueba('tf 6: caja del entrepaño con profundidad 374 y z 20', en6.d === 374 && en6.z === 20, JSON.stringify(en6));
  const gl6 = r6.geometria.lateral.find(q => q.rol === 'fondo');
  prueba('tf 6, dentro: geometría lateral del fondo (394, 15, 6 × 520); laterales de 400', gl6 && [gl6.x, gl6.y, gl6.w, gl6.h].join() === '394,15,6,520' && r6.cajas.find(c => c.id === 'lat-izq').d === 400, JSON.stringify(gl6));

  // tf = 6, fondo fuera (pegado atrás)
  let r6f = ES.calcular(dB({ grosorFondo: 6, fondo: 'fuera', entrepanos: [{ altura: 280, retiro: 20 }] }));
  prueba('tf 6, fuera: lateral 535 × 394, tapa 450 × 394, base 420 × 394, fondo 450 × 550', r6f.ok && med(pieza(r6f, 'lateral')) === '535 × 394' && med(pieza(r6f, 'tapa')) === '450 × 394' && med(pieza(r6f, 'base')) === '420 × 394' && med(pieza(r6f, 'fondo')) === '450 × 550', JSON.stringify(r6f.piezas.slice(0, 4).map(med)));
  prueba('tf 6, fuera: entrepaño 420 × 374 e interior fondo 394', med(pieza(r6f, 'entrepano')) === '420 × 374' && r6f.interior.fondo === 394, txt(r6f));
  const fo6f = r6f.cajas.find(c => c.id === 'fondo'), gl6f = r6f.geometria.lateral.find(q => q.rol === 'fondo');
  prueba('tf 6, fuera: caja del fondo x0 y0 z394, 450 × 550 × 6; laterales de 394; geometría lateral (394, 0, 6 × 550)', [fo6f.x, fo6f.y, fo6f.z, fo6f.w, fo6f.h, fo6f.d].join() === '0,0,394,450,550,6' && r6f.cajas.find(c => c.id === 'lat-izq').d === 394 && [gl6f.x, gl6f.y, gl6f.w, gl6f.h].join() === '394,0,6,550', JSON.stringify(fo6f));

  // (c) tf mayor que la lámina
  const r18 = ES.calcular(dB({ grosorFondo: 18, entrepanos: [{ altura: 280, retiro: 20 }] }));
  prueba('tf 18 (mayor que la lámina): interior fondo 382 y entrepaño 420 × 362', r18.ok && r18.interior.fondo === 382 && med(pieza(r18, 'entrepano')) === '420 × 362', JSON.stringify(r18.interior) + ' ' + txt(r18));

  // (d) cajas = geometría y cruce = piezas, 8 combinaciones × 3 fondos × 3 diseños
  const disenos = [d => d, d => Object.assign(d, dis1), d => Object.assign(d, { cortes: TRES_B.cortes })];
  const corte12 = c => c.rol === 'fondo' ? [c.w, c.h] : (c.rol === 'entrepano' || c.rol === 'tapa' || c.rol === 'base') ? [c.w, c.d] : [c.h, c.d];
  let n12 = 0, malosD = [];
  combos.forEach(([tapa, bs, fondo]) => [3, 6, 18].forEach(tf => disenos.forEach((mk, k) => {
    const r = ES.calcular(dB(mk({ tapa, base: bs, fondo, grosorFondo: tf }))), H = 550, tag = tapa + '/' + bs + '/' + fondo + ' tf' + tf + '#' + k;
    const okF = r.geometria.frontal.length === r.cajas.length && r.geometria.frontal.every(f => r.cajas.some(c => c.rol === f.rol && c.x === f.x && H - (c.y + c.h) === f.y && c.w === f.w && c.h === f.h));
    const okL = r.geometria.lateral.every(l => r.cajas.some(c => c.rol === l.rol && c.z === l.x && H - (c.y + c.h) === l.y && c.d === l.w && c.h === l.h));
    const okC = r.cruce.length === r.piezas.length && r.cruce.every((q, j) => q.pieza === j && q.cajas.length === r.piezas[j].cantidad && q.cajas.every(id => { const c = r.cajas.find(z => z.id === id); return c && c.rol === r.piezas[j].rol && corte12(c).join() === [r.piezas[j].largo, r.piezas[j].ancho].join(); }));
    n12++; if (!(r.ok && okF && okL && okC)) malosD.push(tag + (okF ? '' : ' frontal') + (okL ? '' : ' lateral') + (okC ? '' : ' cruce'));
  })));
  prueba('cajas = geometría y cruce = piezas con grosorFondo 3, 6 y 18 (' + n12 + ' casos)', n12 === 8 * 3 * 3 && malosD.length === 0, malosD.slice(0, 5).join(' | '));

  // (e) valores inválidos y avisos del fondo
  const inv = [0, -3, 'abc', NaN, '0'];
  const malosE = inv.filter(v => { const r = ES.calcular(dB({ grosorFondo: v })); return r.ok || r.aplicable || r.piezas.length || r.avisos.length !== 1 || r.avisos[0].codigo !== 'grosor_fondo' || r.avisos[0].nivel !== 'error'; });
  prueba('grosorFondo inválido (0, −3, "abc", NaN, "0"): ok false y un solo aviso grosor_fondo', malosE.length === 0, JSON.stringify(malosE));
  let rf = ES.calcular({ caja: { ancho: 450, alto: 550, fondo: 6 }, grosor: 15, grosorFondo: 6 });
  prueba('fondo de la caja igual a tf: ok false y aviso "grosor del fondo trasero (6 mm)", código caja', !rf.ok && rf.avisos.length === 1 && rf.avisos[0].codigo === 'caja' && /grosor del fondo trasero \(6 mm\)/.test(rf.avisos[0].texto), JSON.stringify(rf.avisos));
  rf = ES.calcular({ caja: { ancho: 450, alto: 550, fondo: 15 }, grosor: 15, grosorFondo: 15 });
  prueba('con tf = t el texto del aviso es el de siempre ("…grosor de la lámina (15 mm).")', !rf.ok && rf.avisos[0].texto === 'El fondo debe ser mayor que el grosor de la lámina (15 mm).', JSON.stringify(rf.avisos));
  rf = ES.calcular({ caja: { ancho: 450, alto: 550, fondo: 7 }, grosor: 15, grosorFondo: 6 });
  prueba('fondo de la caja 7 con tf 6: se calcula (interior fondo 1)', rf.ok && rf.interior.fondo === 1, JSON.stringify(rf.avisos));
  const mez = ES.calcular(dB({ grosorFondo: 6, cortes: TRES_B.cortes, entrepanos: [{ altura: 100 }] }));
  prueba('formato mezclado con grosorFondo: sigue avisando formato_mezclado', !mez.ok && mez.avisos.length === 1 && mez.avisos[0].codigo === 'formato_mezclado');

  // (f) no modifica la entrada y es repetible
  const ent6 = dB({ grosorFondo: 6, cortes: TRES_B.cortes }), c6 = JSON.stringify(ent6);
  ES.calcular(ent6);
  prueba('grosorFondo: no modifica los datos de entrada y el mismo dato da el mismo resultado', JSON.stringify(ent6) === c6 && JSON.stringify(ES.calcular(ent6)) === JSON.stringify(ES.calcular(ent6)));
}

// 13) v0.6: aFormatoB — conversión v0.1 → B (el cálculo NO cambia; el lector v0.1 sigue vivo)
console.log('13) aFormatoB: conversión de diseños v0.1 al formato B');
{
  const dB = o => Object.assign({ caja: { ancho: 450, alto: 550, fondo: 400 }, grosor: 15 }, o);
  const sinCortes = d => { const c = Object.assign({}, d); delete c.entrepanos; delete c.divisiones; return c; };
  const aB = d => Object.assign(sinCortes(d), { cortes: ES.aFormatoB(d).cortes });
  // forma comparable e independiente del orden y de los ids: piezas sueltas, huecos, columnas, interior, cajas y dibujo sin duplicados
  const sOrd = a => a.slice().sort();
  const forma = r => JSON.stringify({
    ok: r.ok, ap: r.aplicable, av: sOrd(r.avisos.map(x => x.codigo)), int: r.interior,
    pz: sOrd([].concat(...r.piezas.map(q => Array(q.cantidad).fill(q.rol + ' ' + q.largo + 'x' + q.ancho)))),
    hu: sOrd(r.espacios.map(s => [s.x, s.y, s.w, s.h].join(','))),
    co: sOrd(r.columnas.map(q => q.x + '/' + q.w)),
    cj: sOrd(Array.from(new Set(r.geometria ? r.cajas.map(q => [q.rol, q.x, q.y, q.z, q.w, q.h, q.d].join(',')) : []))),
    fr: sOrd(Array.from(new Set(r.geometria.frontal.map(q => [q.rol, q.x, q.y, q.w, q.h].join(','))))),
    la: sOrd(Array.from(new Set((r.geometria.lateral || []).map(q => [q.rol, q.x, q.y, q.w, q.h].join(',')))))
  });
  const igual = d => forma(ES.calcular(d)) === forma(ES.calcular(aB(d)));

  // (a) diseños a mano
  const manos = {
    'vacío': dB({}), 'solo entrepaños': dB({ entrepanos: [{ altura: 100, retiro: 20 }, { altura: 300, retiro: 0 }] }),
    'una división': dB({ divisiones: [{ pos: 200 }] }), 'dos divisiones + todos': dB({ divisiones: [{ pos: 100 }, { pos: 250 }], entrepanos: [{ altura: 150, retiro: 20 }] }),
    'por espacio': dB({ divisiones: [{ pos: 100 }, { pos: 250 }], entrepanos: [{ altura: 150, retiro: 20 }, { altura: 300, retiro: 0, espacio: 3 }, { altura: 200, espacio: 'todos' }] }),
    'divisiones desordenadas': dB({ divisiones: [{ pos: 300 }, { pos: 100 }], entrepanos: [{ altura: 280, retiro: 20, espacio: 2 }] }),
    'con fondo 6': dB({ grosorFondo: 6, tapa: 'entre', base: 'fuera', fondo: 'fuera', divisiones: [{ pos: 200 }], entrepanos: [{ altura: 250, retiro: 10 }] })
  };
  Object.keys(manos).forEach(k => prueba('13a igual al convertir: ' + k, igual(manos[k]), forma(ES.calcular(manos[k])) + ' <> ' + forma(ES.calcular(aB(manos[k])))));

  // (b) forma exacta de la conversión (valores a mano)
  let b = ES.aFormatoB(manos['por espacio']);
  prueba('13b ids, orden y vínculos (a mano): divisiones primero, luego entrepaños en su orden con una copia por columna; cada columna encadenada de abajo hacia arriba', b.cortes.map(c => [c.id, c.tipo, c.pos, c.en].join(':')).join(' ') ===
    'c1:division:100:raiz c2:division:250:c1.derecha c3:entrepano:150:c1.izquierda c4:entrepano:150:c2.izquierda c5:entrepano:150:c2.derecha c6:entrepano:300:c9.arriba c7:entrepano:200:c3.arriba c8:entrepano:200:c4.arriba c9:entrepano:200:c5.arriba', b.cortes.map(c => [c.id, c.tipo, c.pos, c.en].join(':')).join(' '));
  const ids = b.cortes.map(c => c.id);
  prueba('13b ids únicos cN sin punto y sig = siguiente libre', new Set(ids).size === ids.length && ids.every(x => /^c\d+$/.test(x)) && b.sig === ids.length + 1, JSON.stringify(b));
  prueba('13b con "todos" sale una copia por columna (3 + 1 + 3 entrepaños)', b.cortes.filter(c => c.tipo === 'entrepano').length === 7 && b.cortes.filter(c => c.tipo === 'division').length === 2, JSON.stringify(b.cortes.map(c => c.id + c.tipo[0])));
  b = ES.aFormatoB(manos['una división']);
  prueba('13b una división: c1 en raiz, pos 200', JSON.stringify(b) === JSON.stringify({ cortes: [{ id: 'c1', tipo: 'division', pos: 200, en: 'raiz' }], sig: 2 }), JSON.stringify(b));
  b = ES.aFormatoB(dB({ entrepanos: [{ altura: 100, retiro: 20 }, { altura: 300 }] }));
  prueba('13b entrepaños sin divisiones: el bajo en raiz y el siguiente en cK.arriba (retiro se conserva)', JSON.stringify(b) === JSON.stringify({ cortes: [{ id: 'c1', tipo: 'entrepano', pos: 100, en: 'raiz', retiro: 20 }, { id: 'c2', tipo: 'entrepano', pos: 300, en: 'c1.arriba' }], sig: 3 }), JSON.stringify(b));
  b = ES.aFormatoB(dB({ entrepanos: [{ altura: 300 }, { altura: 100 }] }));
  prueba('13b entrepaños desordenados: se encadenan de abajo hacia arriba', b.cortes.find(c => c.pos === 100).en === 'raiz' && b.cortes.find(c => c.pos === 300).en === 'c2.arriba', JSON.stringify(b));
  b = ES.aFormatoB({});
  prueba('13b sin nada: cortes vacío y sig 1', JSON.stringify(b) === JSON.stringify({ cortes: [], sig: 1 }), JSON.stringify(b));
  b = ES.aFormatoB();
  prueba('13b sin argumento no falla', Array.isArray(b.cortes) && b.sig === 1);

  // (c) datos a medio escribir: no se pierde ninguna fila y el motor avisa
  const med = dB({ divisiones: [{ pos: 'abc' }, { pos: 200 }], entrepanos: [{ altura: 'x' }, { altura: 100, espacio: 9 }, { altura: 150 }] });
  const bm = ES.aFormatoB(med);
  prueba('13c no se pierde ninguna fila: 2 divisiones; entrepaños: «x» y «150» sin espacio (una copia por cada una de las 2 columnas) y «100» con espacio inexistente (1) = 5', bm.cortes.filter(c => c.tipo === 'division').length === 2 && bm.cortes.filter(c => c.tipo === 'entrepano').length === 5 && bm.cortes.some(c => c.pos === 'abc' && c.en === '') && bm.cortes.some(c => c.pos === 100 && c.en === ''), JSON.stringify(bm));
  const rm = ES.calcular(aB(med));
  prueba('13c el motor avisa en_inexistente y se puede calcular sin lanzar error', rm.avisos.some(x => x.codigo === 'en_inexistente'), JSON.stringify(rm.avisos));
  const rm2 = ES.calcular(aB(dB({ entrepanos: [{ altura: 'x' }] })));
  prueba('13c altura no numérica: aviso entrepano_dato', rm2.avisos.some(x => x.codigo === 'entrepano_dato'), JSON.stringify(rm2.avisos));

  // (d) columna sin ancho: el entrepaño no se convierte (igual que en v0.1)
  const sa = dB({ divisiones: [{ pos: 0 }, { pos: 200 }], entrepanos: [{ altura: 150 }] });
  prueba('13d columna sin ancho: igual que en v0.1', ES.aFormatoB(sa).cortes.filter(c => c.tipo === 'entrepano').length === 2 && igual(sa), forma(ES.calcular(sa)) + ' <> ' + forma(ES.calcular(aB(sa))));

  const sa2 = dB({ divisiones: [{ pos: 100 }, { pos: 115 }], entrepanos: [{ altura: 150 }] });
  prueba('13d columna de ancho 0 entre dos divisiones pegadas (100 y 115): no recibe entrepaño (2 en vez de 3)', ES.aFormatoB(sa2).cortes.filter(c => c.tipo === 'entrepano').length === 2 && igual(sa2), forma(ES.calcular(sa2)) + ' <> ' + forma(ES.calcular(aB(sa2))));
  const bo = ES.aFormatoB(dB({ entrepanos: [{ altura: 'x' }, { altura: 150 }] }));
  prueba('13d con una altura no numérica, la numérica va primero en la cadena y la otra se cuelga después', bo.cortes.find(c => c.pos === 150).en === 'raiz' && bo.cortes.find(c => c.pos === 'x').en === 'c2.arriba', JSON.stringify(bo));

  // (e) no modifica la entrada y es repetible
  const ent = JSON.stringify(manos['por espacio']);
  ES.aFormatoB(manos['por espacio']);
  prueba('13e no modifica la entrada', JSON.stringify(manos['por espacio']) === ent);
  prueba('13e mismo dato → mismo resultado', JSON.stringify(ES.aFormatoB(manos['por espacio'])) === JSON.stringify(ES.aFormatoB(manos['por espacio'])));
  prueba('13e el resultado de aFormatoB lo lee el motor como B puro (sin formato_mezclado)', !ES.calcular(aB(manos['por espacio'])).avisos.some(x => x.codigo === 'formato_mezclado'));

  // (f) 400 diseños al azar (semilla fija): mismas piezas, huecos, columnas, interior, cajas y dibujo
  let s = 20261203; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296, ri = (a, z) => a + Math.floor(rnd() * (z - a + 1));
  let n = 0, malos = [], conAv = 0;
  const combos13 = [];
  ['encima', 'entre'].forEach(tp => ['entre', 'fuera'].forEach(bs => ['dentro', 'fuera'].forEach(fd => combos13.push([tp, bs, fd]))));
  for (let i = 0; i < 400; i++) {
    const cb = combos13[i % 8], nd = ri(0, 3), pos = [];
    for (let k = 0; k < nd; k++) pos.push(ri(1, 80) * 5);
    const dv = pos.map(p => ({ pos: p })), cols = nd + 1;
    const ne = ri(0, 5), ep = Array.from({ length: ne }, () => { const e = { altura: ri(2, 105) * 5, retiro: [0, 10, 20][ri(0, 2)] }; const q = ri(0, cols + 1); if (q <= cols && q >= 1 && rnd() < 0.6) e.espacio = q; else if (rnd() < 0.2) e.espacio = 'todos'; return e; });
    const d = dB({ tapa: cb[0], base: cb[1], fondo: cb[2], divisiones: dv, entrepanos: ep });
    if (i % 3 === 0) d.grosorFondo = [3, 6, 18][i % 9 / 3 | 0];
    const r1 = ES.calcular(d);
    if (r1.avisos.length) { conAv++; if (!igual(d) && !r1.avisos.some(x => /division|sin_ancho|en_inex|entrepano/.test(x.codigo))) malos.push('av#' + i); continue; }
    n++; if (!igual(d)) malos.push('#' + i + ' ' + JSON.stringify(d.divisiones) + JSON.stringify(d.entrepanos));
  }
  prueba('13f diseños al azar sin avisos: todo igual al convertir (' + n + ' casos, ' + conAv + ' con avisos aparte)', n > 150 && malos.length === 0, malos.slice(0, 3).join(' | '));
  // en los que sí tenían avisos, convertir no debe lanzar error ni dejar el motor sin responder
  let rotos = 0; s = 7;
  for (let i = 0; i < 200; i++) { const d = dB({ divisiones: Array.from({ length: ri(0, 3) }, () => ({ pos: [ri(-20, 500), 'a', '', null][ri(0, 3)] })), entrepanos: Array.from({ length: ri(0, 4) }, () => ({ altura: [ri(-20, 700), 'z', null][ri(0, 2)], espacio: [undefined, 'todos', 1, 2, 5, 0, -1, 'q'][ri(0, 7)] })) }); try { const r = ES.calcular(aB(d)); if (typeof r.ok !== 'boolean') rotos++; } catch (e) { rotos++; } }
  prueba('13f 200 diseños con datos basura: aFormatoB + calcular nunca lanzan error', rotos === 0, rotos);
}

console.log('14) Tapa hundida y base levantada (v0.7)');
{
  const base = (o) => Object.assign({ caja: { ancho: 450, alto: 550, fondo: 400 }, grosor: 15, tapa: 'entre', base: 'entre', fondo: 'dentro' }, o || {});
  const caja = (r, id) => r.cajas.find(c => c.id === id), fr = (r, rol) => r.geometria.frontal.find(c => c.rol === rol), lt = (r, rol) => r.geometria.lateral.find(c => c.rol === rol);
  const pz = (r, rol) => r.piezas.find(q => q.rol === rol);
  // (a) sin campos / 0 / vacío / null = idéntico
  const combos = []; ['encima', 'entre'].forEach(tp => ['entre', 'fuera'].forEach(bs => ['dentro', 'fuera'].forEach(fd => combos.push({ tapa: tp, base: bs, fondo: fd }))));
  let dif = [];
  combos.forEach((c, i) => {
    const ref = JSON.stringify(ES.calcular(base(Object.assign({ entrepanos: [{ altura: 200 }], divisiones: [{ pos: 150 }] }, c))));
    [{ tapaBaja: 0, baseSube: 0 }, { tapaBaja: '', baseSube: '' }, { tapaBaja: null, baseSube: null }, { tapaBaja: '0', baseSube: 0 }].forEach((x, k) => {
      if (JSON.stringify(ES.calcular(base(Object.assign({ entrepanos: [{ altura: 200 }], divisiones: [{ pos: 150 }] }, c, x)))) !== ref) dif.push(i + '/' + k);
    });
  });
  prueba('14a sin tapaBaja/baseSube, en 0, vacíos o null: resultado idéntico (8 combinaciones × 4 formas)', dif.length === 0, dif.join(','));
  // (b) a mano
  const rt = ES.calcular(base({ tapaBaja: 30 }));
  prueba('14b tapa hundida 30: ok y sin avisos', rt.ok && rt.avisos.length === 0, JSON.stringify(rt.avisos));
  prueba('14b tapa hundida 30: interior 420 × 490 × 385', rt.interior.ancho === 420 && rt.interior.alto === 490 && rt.interior.fondo === 385, JSON.stringify(rt.interior));
  prueba('14b tapa hundida 30: lateral 550 y tapa 420 sin cambio', pz(rt, 'lateral').largo === 550 && pz(rt, 'tapa').largo === 420 && pz(rt, 'tapa').ancho === 400, JSON.stringify([pz(rt, 'lateral'), pz(rt, 'tapa')]));
  prueba('14b tapa hundida 30: fondo trasero dentro 420 × 490', pz(rt, 'fondo').largo === 420 && pz(rt, 'fondo').ancho === 490, JSON.stringify(pz(rt, 'fondo')));
  prueba('14b tapa hundida 30: caja de la tapa a y=505 y laterales de 550', caja(rt, 'tapa').y === 505 && caja(rt, 'lat-izq').y === 0 && caja(rt, 'lat-izq').h === 550, JSON.stringify([caja(rt, 'tapa'), caja(rt, 'lat-izq')]));
  prueba('14b tapa hundida 30: dibujo frontal y lateral con la tapa a 30 del borde', fr(rt, 'tapa').y === 30 && lt(rt, 'tapa').y === 30 && fr(rt, 'fondo').y === 45 && fr(rt, 'fondo').h === 490, JSON.stringify([fr(rt, 'tapa'), fr(rt, 'fondo')]));
  prueba('14b tapa hundida 30: hueco único de alto 490', rt.espacios.length === 1 && rt.espacios[0].h === 490 && rt.espacios[0].y === 45, JSON.stringify(rt.espacios));
  const rb = ES.calcular(base({ baseSube: 40 }));
  prueba('14b base levantada 40: interior 420 × 480 × 385 y laterales de 550', rb.ok && rb.interior.alto === 480 && pz(rb, 'lateral').largo === 550 && pz(rb, 'base').largo === 420, JSON.stringify([rb.interior, pz(rb, 'lateral')]));
  prueba('14b base levantada 40: caja de la base a y=40 y fondo a y=55', caja(rb, 'base').y === 40 && caja(rb, 'fondo').y === 55 && caja(rb, 'fondo').h === 480, JSON.stringify([caja(rb, 'base'), caja(rb, 'fondo')]));
  prueba('14b base levantada 40: dibujo frontal de la base a y=495', fr(rb, 'base').y === 495 && lt(rb, 'base').y === 495, JSON.stringify([fr(rb, 'base'), lt(rb, 'base')]));
  const rd = ES.calcular(base({ tapaBaja: 30, baseSube: 40 }));
  prueba('14b las dos: interior alto 450 y fondo trasero 420 × 450', rd.ok && rd.interior.alto === 450 && pz(rd, 'fondo').ancho === 450 && rd.espacios[0].h === 450, JSON.stringify([rd.interior, pz(rd, 'fondo')]));
  const rf = ES.calcular(base({ tapaBaja: 30, baseSube: 40, fondo: 'fuera' }));
  prueba('14b fondo pegado atrás no cambia (ancho × alto completos 450 × 550)', pz(rf, 'fondo').largo === 450 && pz(rf, 'fondo').ancho === 550 && caja(rf, 'fondo').y === 0, JSON.stringify([pz(rf, 'fondo'), caja(rf, 'fondo')]));
  // (c) se ignoran
  const igual0 = (a, b) => JSON.stringify(ES.calcular(base(a))) === JSON.stringify(ES.calcular(base(b)));
  prueba('14c tapa encima: tapaBaja se ignora', igual0({ tapa: 'encima', tapaBaja: 30 }, { tapa: 'encima' }));
  prueba('14c base fuera: baseSube se ignora', igual0({ base: 'fuera', baseSube: 40 }, { base: 'fuera' }));
  // (d) cortes
  const re = ES.calcular(base({ baseSube: 40, entrepanos: [{ altura: 300 }], divisiones: [{ pos: 150 }] }));
  prueba('14d entrepaño a 300 del piso: sigue a 300 (se mide desde el piso), sin avisos', re.ok && re.avisos.length === 0 && re.cajas.filter(c => c.rol === 'entrepano').length > 0 && re.cajas.filter(c => c.rol === 'entrepano').every(c => c.y === 300), JSON.stringify(re.avisos));
  prueba('14d división de alto 480 con la base levantada', re.cajas.filter(c => c.rol === 'division').every(c => c.h === 480 && c.y === 55), JSON.stringify(re.cajas.filter(c => c.rol === 'division')));
  const rl = ES.calcular(base({ baseSube: 40, entrepanos: [{ altura: 20 }] }));
  prueba('14d entrepaño a 20 del piso con la base a 55: error entrepano_fuera', rl.avisos.some(x => x.codigo === 'entrepano_fuera'), JSON.stringify(rl.avisos));
  const ra = ES.calcular(base({ baseSube: 40, entrepanos: [{ altura: 55 }] }));
  prueba('14d entrepaño justo sobre la base (55): sin errores (solo el aviso de hueco sin altura, como siempre)', ra.avisos.every(x => x.nivel !== 'error') && ra.avisos.some(x => x.codigo === 'sin_altura'), JSON.stringify(ra.avisos));
  const rh = ES.calcular(base({ tapaBaja: 30, entrepanos: [{ altura: 506 }] }));
  prueba('14d entrepaño demasiado alto bajo la tapa hundida (506 > 490): error', rh.avisos.some(x => x.codigo === 'entrepano_fuera'), JSON.stringify(rh.avisos));
  // (e) inválidos
  ['abc', -5, '-1', NaN].forEach(v => {
    prueba('14e tapaBaja ' + String(v) + ': error tapa_baja', ES.calcular(base({ tapaBaja: v })).avisos.some(x => x.codigo === 'tapa_baja'));
    prueba('14e baseSube ' + String(v) + ': error base_sube', ES.calcular(base({ baseSube: v })).avisos.some(x => x.codigo === 'base_sube'));
  });
  const r519 = ES.calcular(base({ tapaBaja: 300, baseSube: 219 })), r520 = ES.calcular(base({ tapaBaja: 300, baseSube: 220 }));
  prueba('14e entre las dos 519 mm: ok con interior de 1 mm', r519.ok && r519.interior.alto === 1, JSON.stringify(r519.avisos));
  prueba('14e entre las dos 520 mm: error de caja, sin cálculo', !r520.ok && r520.avisos.some(x => x.codigo === 'caja' && /sin altura/.test(x.texto || x.mensaje || JSON.stringify(x))), JSON.stringify(r520.avisos));
  // (f) geometría frontal = cajas 3D (arriba + alto + y desde el piso = H)
  let malos = [];
  combos.forEach((c, i) => [0, 20, 45, 100].forEach(v => {
    const r = ES.calcular(base(Object.assign({}, c, { tapaBaja: v, baseSube: v })));
    if (!r.ok) { malos.push('no ok ' + i + '/' + v); return; }
    ['tapa', 'base', 'fondo'].forEach(rol => { const f = fr(r, rol), k = caja(r, rol); if (f.y + f.h + k.y !== 550 || f.h !== k.h) malos.push(rol + ' ' + i + '/' + v); });
    const f = r.geometria.frontal.filter(q => q.rol === 'lateral')[0], k = caja(r, 'lat-izq'); if (f.y + f.h + k.y !== 550) malos.push('lateral ' + i + '/' + v);
  }));
  prueba('14f geometría frontal = cajas 3D (8 combinaciones × 4 valores)', malos.length === 0, malos.slice(0, 4).join(' | '));
  // (g) al azar
  let sd = 20261207; const rnd = () => (sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296, ri = (a, z) => a + Math.floor(rnd() * (z - a + 1));
  let fuera = [], conErr = 0, total = 0, lanza = 0;
  for (let i = 0; i < 300; i++) {
    const c = combos[i % 8], d = base(Object.assign({}, c, { tapaBaja: ri(0, 60) * 5, baseSube: ri(0, 60) * 5, entrepanos: Array.from({ length: ri(0, 4) }, () => ({ altura: ri(2, 100) * 5 })), divisiones: Array.from({ length: ri(0, 2) }, () => ({ pos: ri(1, 80) * 5 })) }));
    let r; try { r = ES.calcular(d); } catch (e) { lanza++; continue; }
    if (!r.ok) { conErr++; continue; }
    total++;
    const tT = c.tapa === 'entre' ? d.tapaBaja : 0, bB = c.base === 'entre' ? d.baseSube : 0;
    r.cajas.forEach(k => {
      if (k.y < -1e-9 || k.y + k.h > 550 + 1e-9) fuera.push(i + ' ' + k.id + ' fuera de la caja');
      if (k.rol === 'entrepano' || k.rol === 'division') { if (k.y < 15 + bB - 1e-9 || k.y + k.h > 550 - 15 - tT + 1e-9) { if (!r.avisos.length) fuera.push(i + ' ' + k.id + ' fuera del interior'); } }
    });
    if (r.interior.alto !== 550 - 30 - tT - bB) fuera.push(i + ' interior');
  }
  prueba('14g 300 diseños al azar: sin excepciones, todo dentro de la caja y del interior (' + total + ' calculados, ' + conErr + ' con error de caja)', lanza === 0 && fuera.length === 0 && total > 200, lanza + ' ' + fuera.slice(0, 3).join(' | '));
  // (h) entrada intacta
  const dd = base({ tapaBaja: 30, baseSube: 40, entrepanos: [{ altura: 200 }] }), antes = JSON.stringify(dd), r1 = ES.calcular(dd), r2 = ES.calcular(dd);
  prueba('14h la entrada no se modifica y el resultado es repetible', JSON.stringify(dd) === antes && JSON.stringify(r1) === JSON.stringify(r2));
}

console.log('15) Sin fondo trasero (v0.8)');
{
  const base = (o) => Object.assign({ caja: { ancho: 450, alto: 550, fondo: 400 }, grosor: 15, tapa: 'encima', base: 'entre', fondo: 'sin' }, o || {});
  const roles = r => r.piezas.map(q => q.rol).join(',');
  const pz = (r, rol) => r.piezas.find(q => q.rol === rol);
  // (a) a mano
  const r = ES.calcular(base());
  prueba('15a sin fondo trasero: ok y sin avisos', r.ok && r.avisos.length === 0 && r.aplicable, JSON.stringify(r.avisos));
  prueba('15a no hay pieza de fondo: solo lateral, tapa y base', roles(r) === 'lateral,tapa,base', roles(r));
  prueba('15a lateral 535 × 400 (profundidad completa), tapa 450 × 400, base 420 × 400', pz(r, 'lateral').largo === 535 && pz(r, 'lateral').ancho === 400 && pz(r, 'tapa').largo === 450 && pz(r, 'tapa').ancho === 400 && pz(r, 'base').largo === 420 && pz(r, 'base').ancho === 400, JSON.stringify(r.piezas));
  prueba('15a interior 420 × 520 × 400 (el fondo útil es el fondo completo)', r.interior.ancho === 420 && r.interior.alto === 520 && r.interior.fondo === 400, JSON.stringify(r.interior));
  prueba('15a sin caja ni dibujo del fondo', !r.cajas.some(c => c.id === 'fondo' || c.rol === 'fondo') && !r.geometria.frontal.some(q => q.rol === 'fondo') && !r.geometria.lateral.some(q => q.rol === 'fondo'));
  prueba('15a las 4 cajas de la caja: lat-izq, lat-der, base y tapa', r.cajas.map(c => c.id).sort().join(',') === 'base,lat-der,lat-izq,tapa', r.cajas.map(c => c.id).join(','));
  // (b) cortes
  const rc = ES.calcular(base({ entrepanos: [{ altura: 250 }], divisiones: [{ pos: 150 }] }));
  const ent = rc.piezas.find(q => q.rol === 'entrepano'), div = rc.piezas.find(q => q.rol === 'division');
  prueba('15b entrepaño y división con el fondo útil de 400 (no 385)', rc.ok && ent && div && ent.ancho === 400 && div.ancho === 400, JSON.stringify([ent, div]));
  const rcd = ES.calcular(base({ fondo: 'dentro', entrepanos: [{ altura: 250 }], divisiones: [{ pos: 150 }] }));
  prueba('15b con fondo embutido seguían en 385 (comparación)', rcd.piezas.find(q => q.rol === 'entrepano').ancho === 385);
  const rr = ES.calcular(base({ entrepanos: [{ altura: 250, retiro: 400 }] })), rr2 = ES.calcular(base({ entrepanos: [{ altura: 250, retiro: 399 }] }));
  prueba('15b retiro del entrepaño: 399 vale y 400 da error (el fondo útil es 400)', rr2.avisos.every(a => a.nivel !== 'error') && rr.avisos.some(a => a.codigo === 'entrepano_retiro'), JSON.stringify([rr.avisos, rr2.avisos]));
  // (c) grosorFondo se ignora
  const igual = (a, b) => JSON.stringify(ES.calcular(base(a))) === JSON.stringify(ES.calcular(base(b)));
  prueba('15c grosorFondo 6, 18, 0, "abc" y -3 se ignoran con fondo sin', [6, 18, 0, 'abc', -3, NaN].every(v => igual({ grosorFondo: v }, {})));
  prueba('15c con fondo dentro, grosorFondo "abc" sigue dando error (no cambió)', ES.calcular(base({ fondo: 'dentro', grosorFondo: 'abc' })).avisos.some(a => a.codigo === 'grosor_fondo'));
  // (d) con tapa hundida y base levantada
  const rt = ES.calcular(base({ tapa: 'entre', tapaBaja: 30, baseSube: 40 }));
  prueba('15d con tapaBaja 30 y baseSube 40: interior 420 × 450 × 400 y sin fondo trasero', rt.ok && rt.interior.alto === 450 && rt.interior.fondo === 400 && roles(rt) === 'lateral,tapa,base', JSON.stringify([rt.interior, roles(rt)]));
  // (e) cajas, dibujo y cruce en 8 combinaciones (tapa × base × 2 valores de hundido)
  let malos = [];
  [['encima', 'entre'], ['encima', 'fuera'], ['entre', 'entre'], ['entre', 'fuera']].forEach((c, i) => [0, 25].forEach(v => {
    const q = ES.calcular(base({ tapa: c[0], base: c[1], tapaBaja: v, baseSube: v, entrepanos: [{ altura: 300 }], divisiones: [{ pos: 150 }] }));
    if (!q.ok) { malos.push('no ok ' + i + '/' + v); return; }
    if (q.piezas.some(p => p.rol === 'fondo') || q.cajas.some(k => k.rol === 'fondo')) malos.push('fondo ' + i + '/' + v);
    const ids = q.cajas.map(k => k.id), vistos = {};
    q.cruce.forEach(l => { if (!q.piezas[l.pieza]) malos.push('cruce sin pieza ' + i); l.cajas.forEach(id => { if (ids.indexOf(id) < 0) malos.push('cruce id ' + id); vistos[id] = (vistos[id] || 0) + 1; }); });
    ids.forEach(id => { if (vistos[id] !== 1) malos.push('caja ' + id + ' en ' + (vistos[id] || 0) + ' piezas'); });
    ['tapa', 'base'].forEach(rol => { const f = q.geometria.frontal.find(x => x.rol === rol), k = q.cajas.find(x => x.id === rol); if (f.y + f.h + k.y !== 550) malos.push(rol + ' ' + i + '/' + v); });
  }));
  prueba('15e cajas, dibujo y cruce coherentes y sin fondo (4 combinaciones × 2 valores)', malos.length === 0, malos.slice(0, 4).join(' | '));
  // (f) lo demás no cambia
  prueba('15f fondo "dentro", "fuera", sin dato y valores raros siguen igual que antes', igual({ fondo: 'dentro' }, { fondo: 'xyz' }) && igual({ fondo: 'dentro' }, { fondo: undefined }) && igual({ fondo: 'dentro' }, { fondo: null }) && igual({ fondo: 'dentro' }, { fondo: 'SIN' }));
  prueba('15f fondo "dentro" y "fuera" sí llevan pieza de fondo; "sin" no', roles(ES.calcular(base({ fondo: 'dentro' }))).indexOf('fondo') >= 0 && roles(ES.calcular(base({ fondo: 'fuera' }))).indexOf('fondo') >= 0 && roles(ES.calcular(base({ fondo: 'sin' }))).indexOf('fondo') < 0);
  // (g) al azar
  let sd = 20261208; const rnd = () => (sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296, ri = (a, z) => a + Math.floor(rnd() * (z - a + 1));
  let fuera = [], total = 0, lanza = 0, conErr = 0;
  for (let i = 0; i < 300; i++) {
    const tp = ['encima', 'entre'][i % 2], bs = ['entre', 'fuera'][(i >> 1) % 2];
    const d = base({ tapa: tp, base: bs, tapaBaja: ri(0, 40) * 5, baseSube: ri(0, 40) * 5, grosorFondo: [undefined, 6, 'abc'][i % 3], entrepanos: Array.from({ length: ri(0, 4) }, () => ({ altura: ri(2, 100) * 5, retiro: [0, 10, 20][ri(0, 2)] })), divisiones: Array.from({ length: ri(0, 2) }, () => ({ pos: ri(1, 80) * 5 })) });
    let q; try { q = ES.calcular(d); } catch (e) { lanza++; continue; }
    if (!q.ok) { conErr++; continue; }
    total++;
    if (q.piezas.some(p => p.rol === 'fondo') || q.cajas.some(k => k.rol === 'fondo')) fuera.push(i + ' hay fondo');
    if (q.interior.fondo !== 400) fuera.push(i + ' fondo útil ' + q.interior.fondo);
    if (q.avisos.some(a => a.codigo === 'grosor_fondo')) fuera.push(i + ' aviso de grosor de fondo');
    q.cajas.forEach(k => { if (k.z < -1e-9 || k.z + k.d > 400 + 1e-9) fuera.push(i + ' ' + k.id + ' fuera de la profundidad'); });
  }
  prueba('15g 300 diseños al azar: sin excepciones, sin fondo, fondo útil 400 y todo dentro de la profundidad (' + total + ' calculados, ' + conErr + ' con error de caja)', lanza === 0 && fuera.length === 0 && total > 200, lanza + ' ' + fuera.slice(0, 3).join(' | '));
  // (h) entrada intacta
  const dd = base({ entrepanos: [{ altura: 200 }], grosorFondo: 6 }), antes = JSON.stringify(dd), a1 = ES.calcular(dd), a2 = ES.calcular(dd);
  prueba('15h la entrada no se modifica y el resultado es repetible', JSON.stringify(dd) === antes && JSON.stringify(a1) === JSON.stringify(a2));
}

console.log('\n' + ok + ' pruebas bien, ' + mal + ' con falla.');
process.exit(mal ? 1 : 0);
