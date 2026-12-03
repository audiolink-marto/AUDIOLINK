/* DESPIECE RH · despiece-espacios.js · v0.5
   CHANGELOG
   v0.5 (grosor del fondo trasero, aprobado con «dale como propones»): entrada nueva y OPCIONAL datos.grosorFondo (mm). Si falta, es null o está vacía, vale lo mismo que `grosor`
     y el resultado es IDÉNTICO al de la v0.4 (comprobado en prueba-espacios.js v0.5, grupo 12 (a)); los diseños guardados se abren igual. Con grosorFondo (tf) distinto del grosor de la lámina (t):
       - fondo útil del interior (y de ahí la profundidad de entrepaños y divisiones): D − tf (antes D − t);
       - fondo pegado atrás: ancho de laterales y tapa, y profundidad de la base: D − tf (antes D − t);
       - caja 3D del fondo: z = D − tf y grosor tf; geometría lateral del fondo: x = D − tf y ancho tf;
       - aviso de medidas: «el fondo debe ser mayor que el grosor del fondo trasero» (con tf = t sigue el texto de siempre, «…grosor de la lámina»).
     Un grosorFondo escrito pero inválido (0, negativo o no numérico) NO se calcula: ok = false y un aviso `grosor_fondo`. Las piezas no cambian de campos: el fondo sigue con matRol 'fondo'
     (el costo con una lámina delgada llega con el segundo material, v1.6 de despiece.html; mientras tanto la app lo costea con la lámina 1).
     Reglas del fondo ESTIMADO (por confirmar con el almacén). Nada más cambia: piezas, columnas, espacios, cruce y avisos de los grupos 1 a 11 salen igual.
   v0.4 (plan v1.8, paso 2 del desacople; pensado para el catálogo futuro): el motor ya NO depende de despiece-plantillas.js.
     - Las 4 piezas de la caja (lateral, tapa, base, fondo trasero) ahora las calcula una función interna propia, piezasCaja(), con las MISMAS
       reglas de la mesa de noche de despiece-plantillas.js v1.2 (siempre con descuento de grosor; tapa, base y fondo en dentro o fuera) y con los
       mismos avisos de medidas inválidas (validarCaja). Quedó aislada en una sola función para poder cambiarla después sin tocar el cálculo de
       entrepaños, divisiones, espacios, cajas y cruce.
     - API nueva medidasIniciales(): devuelve [{ id, etiqueta, valor }] de ancho, alto y fondo (450 × 550 × 400 mm, ESTIMADO) para abrir el
       constructor en blanco. Es el mismo formato que DespiecePlantillas.lista()[0].medidas.
     - Se borran plantillas(), el parámetro op.plantillas y el aviso sin_plantillas. Ya no hay require ni referencia al módulo de plantillas.
     - El cálculo NO se tocó: con los mismos datos las piezas, interior, columnas, espacios, geometria, cajas, cruce y avisos salen idénticos a
       los de la v0.3 (comprobado contra DespiecePlantillas.generar() en prueba-espacios.js v0.4).
     - El formato de entrada y el de lo guardado no cambian: un diseño guardado con la v0.3 se abre igual (ES.VERSION pasa a '0.4').
     - Reglas de la caja duplicadas (aquí y en despiece-plantillas.js) hasta que se retire la pantalla «Desde plantilla»; prueba-espacios.js lo vigila.
   v0.3 (plan v1.8 y plan de vistas v0.3): se elige el formato B (lista plana de cortes con ids fijos) y se descarta el formato A.
     - Se borran el lector A (presenteA, lectorA), su línea en LECTORES y el aviso arbol_forma. El cálculo NO se tocó: piezas, interior,
       columnas, espacios, geometria y avisos de los formatos v0.1 y B salen idénticos a los de la v0.2 (comprobado en prueba-espacios.js v0.3).
     - Un diseño con la clave "arbol" ya no se lee: se ignora (no avisa ni calcula).
     - Salida nueva `cajas` (contrato del visor, plan de vistas sección 4): una caja por pieza { id, rol, x, y, z, w, h, d } en mm, origen en la
       esquina frontal inferior izquierda de la caja exterior; x a la derecha, y hacia arriba, z hacia atrás. Las de entrepaño y división llevan
       además `espacioId` (el espacio que parten) cuando el formato lo tiene (B). No se agrega nada a `piezas` ni a `geometria`.
     - Salida nueva `cruce`: [{ pieza, cajas }] une cada línea de `piezas` (índice) con los ids de las cajas que representa, porque la lista de
       corte junta las piezas iguales.
     - Ids de las cajas: lat-izq, lat-der, base, tapa, fondo; en B el id del corte (c1, c2...); en v0.1 e1, d1 (entrepaño 1, división 1) y, si un
       entrepaño se repite en varias columnas ("todos"), e1@1, e1@2... (@ = número de columna).
     - Cambio por necesidad, a revisar: en B los ids lat-izq, lat-der, base, tapa y fondo quedan reservados (error corte_dato), porque chocarían
       con las cajas de la caja. Antes de esto solo estaba reservado "raiz".
   v0.2 (plan v1.8, sección 5.5, paso 4): espacios anidados. El interior de la caja es el espacio raíz; cada espacio se parte con UN corte
     (entrepaño = horizontal, división = vertical) y cada mitad se puede partir otra vez. Un espacio sin partir es una hoja.
     - Tres formatos de entrada, cada uno con su LECTOR que lo convierte al mismo árbol interno (un solo cálculo para los tres):
         v0.1 (permanente): entrepanos [{altura, retiro, espacio}] + divisiones [{pos}]   (los diseños guardados por despiece.html v1.6)
         A (árbol anidado, descartable): datos.arbol
         B (lista plana de cortes, descartable): datos.cortes
       Cuando se decida entre A y B: se borra el bloque "LECTOR" descartado, su línea en LECTORES y sus pruebas; el cálculo no se toca.
     - Medidas absolutas: altura del entrepaño = desde el piso hasta su cara de abajo; posición de la división = desde la cara interior del
       lateral izquierdo hasta su cara izquierda; no importa lo chico que sea el espacio donde está el panel.
     - El entrepaño toma el ancho del espacio donde está; la división toma el alto del espacio donde está (ya no siempre H − 2t).
     - Avisos nuevos: panel fuera del espacio donde está, cruce con el panel que limita ese espacio, espacio sin medida, y los de A y B
       (formato_mezclado, id_repetido, en_inexistente, espacio_ocupado, corte_suelto, corte_dato, corte_ignorado, sin_medida).
     - Si llegan dos formatos a la vez, avisa (formato_mezclado) y NO calcula (ok = false).
     - Un diseño en formato v0.1 da las mismas piezas que la v0.1. Las 78 pruebas de la v0.1 pasan sin modificarlas.
     - `columnas` pasa a ser la proyección en x de todas las divisiones (para diseños v0.1 es idéntica a la de la v0.1).
     - El retiro por omisión sigue en 0 como en la v0.1 (el valor típico que se escribe es 20 mm // ESTIMADO).
   v0.1 (archivo nuevo, plan v1.7 sección 5.5, paso 2): motor de espacios del constructor de muebles (caja + entrepaños + divisiones de
     piso a tapa).

   Solo cálculo: sin DOM, sin Firebase, sin librerías y sin precios. Todo en milímetros. NO dibuja: devuelve las piezas, los rectángulos
   para dibujar y los avisos. Las 4 piezas de la caja (lateral, tapa, base, fondo trasero) las calcula piezasCaja(), con el descuento de grosor
   siempre encendido (reglas de la mesa de noche, ESTIMADO). La puerta NO está en esta versión.
   Reglas ESTIMADO, por confirmar con el almacén.

   USO (navegador): <script src="despiece-espacios.js"></script>
   USO (node): const ES = require('./despiece-espacios.js');   (no necesita ningún otro módulo)

   API
     DespieceEspacios.medidasIniciales()
        -> [{ id:'ancho'|'alto'|'fondo', etiqueta, valor }]   medidas con que abre el constructor en blanco (mm, ESTIMADO)
     DespieceEspacios.calcular(datos, op)
        datos: {
          caja: { ancho, alto, fondo },                        mm
          grosor,                                              mm (espesor de la lámina)
          tapa: 'encima'|'entre', base: 'entre'|'fuera', fondo: 'dentro'|'fuera',     (por defecto encima, entre, dentro)
          grosorFondo,                                         mm, OPCIONAL: espesor del fondo trasero (vacío = igual a grosor)
          ...y UNO solo de estos dos formatos de cortes (los arreglos vacíos no cuentan):

          v0.1:  entrepanos: [{ altura, retiro, espacio }]     altura = desde el piso hasta la cara de ABAJO del entrepaño (ESTIMADO)
                                                               retiro = del frente (por defecto 0) · espacio = 'todos' (por defecto) o 1, 2, 3...
                 divisiones: [{ pos }]                         pos = desde la cara interior del lateral izquierdo hasta la cara
                                                               izquierda de la división (ESTIMADO). De piso a tapa.

          B:     cortes: [{ id, tipo, pos, retiro, en }]       id fijo ('c1', 'c2'... sin puntos; no se reutiliza al borrar)
                        en = 'raiz' o 'cK.lado' (ej. 'c1.arriba', 'c2.derecha'); el orden de la lista no importa
        }
        op (opcional): { cantos: {rol:{l1,l2,a1,a2}} }
        -> { ok, aplicable, avisos, piezas, interior, columnas, espacios, geometria, cajas, cruce }
           ok          false si la caja no se puede calcular (medidas inválidas) o llegaron dos formatos: entonces solo trae avisos
           aplicable   true si ok y ningún aviso es de nivel 'error' (para habilitar "Aplicar al proyecto")
           avisos      [{ nivel:'error'|'aviso', codigo, texto, marca?:{x,y,w,h} }]  marca = zona a señalar con aro rojo (corte frontal)
           piezas      mismo formato de hoy: { rol, matRol, nombre, largo, ancho, cantidad, veta, canto }
                       las iguales (mismo rol, largo y ancho) se juntan sumando cantidad
           interior    { ancho: W−2t, alto: H−2t, fondo: D−tf }   (tf = grosorFondo; sin él, tf = t)
           columnas    [{ n, x, w }]   franjas en x entre las caras de todas las divisiones (x desde la izquierda del mueble)
           espacios    [{ col, x, y, w, h, altoLibre, id? }]   hojas (espacios sin partir); id solo en B ('raiz', 'c1.abajo'...)
           geometria   { frontal:[{rol,x,y,w,h,atras?,n?}], lateral:[...] }   x,y desde arriba a la izquierda (frontal) o desde el frente (lateral)
           cajas       [{ id, rol, x, y, z, w, h, d, espacioId? }]   una por pieza (mm). rol: lateral | base | tapa | fondo | entrepano | division
           cruce       [{ pieza, cajas:[id...] }]   pieza = índice en `piezas`; cajas = las que esa línea junta (cantidad)

   REGLAS (ESTIMADO)
     Interior útil: ancho W−2t, alto H−2t, fondo D−tf (tf = grosorFondo; sin él, tf = t). Raíz: x de 0 a W−2t (desde el lateral izquierdo), altura de t a H−t (desde el piso).
     Entrepaño: largo = ancho del espacio · fondo = D−t−retiro · canto: frente · veta: respetar.
     División:  alto = alto del espacio · fondo = D−t · canto: frente · veta: respetar.
     Errores: panel fuera del espacio donde está, retiro inválido, cruce con el panel que limita su espacio (se cruzan X mm), espacio
       inexistente, formato mezclado y los de B. Avisos: hueco sin altura útil o espacio sin ancho útil (= 0).
     Un corte con error se ignora (su espacio queda como hoja); un corte que solo se cruza se calcula y se señala.
     Mínimo útil: no hay; solo avisa con 0. */
(function (raiz) {
  'use strict';

  const VERSION = '0.5';
  const red = v => Math.round(v * 1000) / 1000;
  const num = v => (v === '' || v == null || !isFinite(+v)) ? NaN : +v;
  const L1 = { l1: true, l2: false, a1: false, a2: false };
  const LADOS = { entrepano: ['abajo', 'arriba'], division: ['izquierda', 'derecha'] };
  const hay = a => Array.isArray(a) && a.length > 0;
  // Orden en que se entregan los avisos (igual que la v0.1): divisiones, geometría de columnas, entrepaños, geometría de entrepaños.
  const FASE = { division_dato: 1, division_fuera: 1, division_cruce: 2, sin_ancho: 2, entrepano_dato: 3, entrepano_fuera: 3, entrepano_retiro: 3, espacio_inexistente: 3, cruce: 4, sin_altura: 4, corte_ignorado: 5 };
  const RESERVADOS = ['raiz', 'lat-izq', 'lat-der', 'base', 'tapa', 'fondo'];   // ids de cortes que chocarían con 'raiz' o con las cajas de la caja

  // ================= CAJA (reglas de la mesa de noche, ESTIMADO; siempre con descuento de grosor) =================
  const SIN = { l1: false, l2: false, a1: false, a2: false };
  const cant = o => Object.assign({}, SIN, o);
  const MEDIDAS_INICIALES = [
    { id: 'ancho', etiqueta: 'Ancho total', valor: 450 },        // ESTIMADO
    { id: 'alto', etiqueta: 'Alto total', valor: 550 },          // ESTIMADO
    { id: 'fondo', etiqueta: 'Fondo (profundidad)', valor: 400 } // ESTIMADO
  ];
  function medidasIniciales() { return MEDIDAS_INICIALES.map(x => Object.assign({}, x)); }

  // Avisos de medidas inválidas de la caja (mismo texto que la plantilla). m: {ancho, alto, fondo} ya limpias (0 si no sirven); t: grosor.
  function validarCaja(m, t, tf) {
    const a = [];
    if (!(m.ancho > 0) || !(m.alto > 0) || !(m.fondo > 0)) { a.push('Escribe el ancho, el alto y el fondo.'); return a; }
    if (m.ancho <= 2 * t) a.push('El ancho debe ser mayor que dos veces el grosor de la lámina (' + red(2 * t) + ' mm).');
    if (m.alto <= 2 * t) a.push('El alto debe ser mayor que dos veces el grosor de la lámina (' + red(2 * t) + ' mm).');
    if (m.fondo <= tf) a.push(tf === t ? 'El fondo debe ser mayor que el grosor de la lámina (' + red(t) + ' mm).' : 'El fondo debe ser mayor que el grosor del fondo trasero (' + red(tf) + ' mm).');
    return a;
  }

  // Las 4 piezas de la caja. W, H, D, t en mm; tapa 'encima'|'entre', base 'entre'|'fuera', fondo 'dentro'|'fuera'; cantos: reemplazo opcional por rol.
  // -> { ok, avisos:[texto], piezas }   (mismo formato que despiece-plantillas.js generar() con descontar = true)
  function piezasCaja(W, H, D, t, tapa, base, fondo, cantos, tf) {
    tf = tf > 0 ? tf : t;   // v0.5: grosor del fondo trasero (por defecto, el de la lámina)
    const lim = v => (isFinite(+v) && +v > 0) ? +v : 0;
    const m = { ancho: lim(W), alto: lim(H), fondo: lim(D) };
    const avisos = validarCaja(m, t, tf);
    if (avisos.length) return { ok: false, avisos, piezas: [] };
    const entre = tapa === 'entre';      // tapa entre los laterales
    const bajo = base === 'fuera';       // laterales apoyados sobre la base
    const pega = fondo === 'fuera';      // fondo trasero pegado atrás, cubriendo
    const piezas = [
      { rol: 'lateral', matRol: 'principal', nombre: 'Lateral', cantidad: 2, veta: 'respetar',
        largo: m.alto - (entre ? 0 : t) - (bajo ? t : 0), ancho: m.fondo - (pega ? tf : 0), canto: cant({ l1: true }) },
      { rol: 'tapa', matRol: 'principal', nombre: 'Tapa', cantidad: 1, veta: 'respetar',
        largo: entre ? m.ancho - 2 * t : m.ancho, ancho: m.fondo - (pega ? tf : 0), canto: cant({ l1: true, a1: true, a2: true }) },
      { rol: 'base', matRol: 'principal', nombre: 'Base', cantidad: 1, veta: 'libre',
        largo: !bajo ? m.ancho - 2 * t : m.ancho, ancho: pega ? m.fondo - tf : m.fondo, canto: cant({ l1: true }) },
      { rol: 'fondo', matRol: 'fondo', nombre: 'Fondo trasero', cantidad: 1, veta: 'libre',
        largo: !pega ? m.ancho - 2 * t : m.ancho, ancho: !pega ? m.alto - 2 * t : m.alto, canto: cant({}) }
    ].map(q => {
      const r = Object.assign({}, q, { largo: red(q.largo), ancho: red(q.ancho) });
      if (cantos && cantos[q.rol]) r.canto = cant(cantos[q.rol]);
      return r;
    });
    const sin = piezas.filter(q => !(q.largo > 0 && q.ancho > 0));
    if (sin.length) return { ok: false, avisos: ['Las medidas dejan piezas sin tamaño: ' + sin.map(q => q.nombre).join(', ') + '.'], piezas: [] };
    return { ok: true, avisos: [], piezas };
  }

  // ================= REVISIÓN DE UN CORTE DENTRO DE SU ESPACIO (común a los dos formatos) =================
  // S = espacio: { x0, x1, z0, z1 } con { v, por }: v = valor (mm) y por = corte que lo limita (null = pared de la caja).
  // Devuelve true si el corte se puede calcular (guarda c.p = posición y c.r = retiro). Los cruces se avisan pero el corte vale.
  function revisar(c, S, X, etq) {
    const t = X.t, ent = c.tipo === 'entrepano';
    const p = num(c.pos);
    if (!isFinite(p)) {
      X.av('error', ent ? 'entrepano_dato' : 'division_dato', ent ? 'Escribe la altura del entrepaño ' + c.n + '.' : 'Escribe la posición de la división ' + c.n + '.');
      return false;
    }
    c.p = p;
    const lo = ent ? S.z0 : S.x0, hi = ent ? S.z1 : S.x1;
    const malos = [];
    if (p < lo.v) malos.push(lo);
    if (p + t > hi.v) malos.push(hi);
    const cruces = malos.filter(b => b.por && Math.abs(p - b.por.p) < t);   // choca con el panel que limita el espacio
    if (cruces.length < malos.length) {                                      // se sale por la pared o queda del otro lado del panel
      const libre = red(hi.v - lo.v), rango = red(lo.v) + ' y ' + red(hi.v - t) + ' mm.', noCabe = !S.raiz && libre < t;   // la caja raíz conserva el texto de la v0.1
      if (ent) X.av('error', 'entrepano_fuera', 'El entrepaño ' + c.n + ' queda fuera ' + (S.raiz ? 'de la caja' : 'del espacio ' + etq) + ': ' + (noCabe ? 'no cabe (alto libre ' + libre + ' mm).' : 'su altura debe estar entre ' + rango));
      else X.av('error', 'division_fuera', 'La división ' + c.n + ' queda fuera ' + (S.raiz ? 'del ancho útil' : 'del espacio ' + etq) + ': ' + (noCabe ? 'no cabe (ancho libre ' + libre + ' mm).' : 'su posición debe estar entre ' + rango));
      return false;
    }
    if (ent) {
      const r = c.retiro != null && c.retiro !== '' ? num(c.retiro) : 0;
      if (!isFinite(r) || r < 0 || r >= X.idp) { X.av('error', 'entrepano_retiro', 'El retiro del entrepaño ' + c.n + ' debe estar entre 0 y ' + red(X.idp) + ' mm (el fondo útil).'); return false; }
      c.r = r;
    }
    cruces.forEach(b => {
      const q = b.por, solape = red(t - Math.abs(p - q.p));
      if (ent) {
        const sobre = p >= q.p;
        X.av('error', 'cruce', 'El entrepaño ' + c.n + ' queda ' + (sobre ? 'sobre' : 'bajo') + ' el entrepaño ' + q.n + ': se cruzan ' + solape + ' mm' + (etq ? ' (espacio ' + etq + ')' : '') + '. ' +
          (sobre ? 'Sube el entrepaño ' + c.n + ' o baja el ' + q.n : 'Baja el entrepaño ' + c.n + ' o sube el ' + q.n) + '.',
          { x: red(t + S.x0.v), y: red(X.H - Math.max(p, q.p) - t), w: red(S.x1.v - S.x0.v), h: red(Math.abs(p - q.p) + t) });
      } else X.av('error', 'division_cruce', 'La división ' + c.n + ' se cruza con la división ' + q.n + ' (' + solape + ' mm).');
    });
    return true;
  }

  // ================= LECTOR v0.1 (permanente) =================
  // Convierte entrepanos + divisiones al árbol: primero la cadena de divisiones (columnas) y dentro de cada columna la cadena de entrepaños.
  function lectorV01(d, X) {
    const t = X.t, divs = [];
    (d.divisiones || []).forEach((v, i) => {
      const c = { tipo: 'division', pos: v && v.pos, n: i + 1 };
      if (revisar(c, X.S0, X, '')) divs.push(c);
    });
    divs.sort((a, b) => a.p - b.p);
    const cols = [];
    let desde = 0;
    divs.forEach((c, k) => { cols.push({ n: k + 1, x0: desde, x1: c.p }); desde = c.p + t; });
    cols.push({ n: cols.length + 1, x0: desde, x1: X.iw });
    const multi = cols.length > 1;

    const filas = [];
    (d.entrepanos || []).forEach((v, i) => {
      const c = { tipo: 'entrepano', pos: v && v.altura, retiro: v && v.retiro, n: i + 1 };
      if (!revisar(c, X.S0, X, '')) return;
      let cs = cols;
      const e = v.espacio;
      if (e != null && e !== '' && e !== 'todos') {
        const k = Math.floor(+e);
        if (!(k >= 1 && k <= cols.length)) { X.av('error', 'espacio_inexistente', 'El entrepaño ' + c.n + ' pide el espacio ' + e + ', que no existe (hay ' + cols.length + ').'); return; }
        cs = [cols[k - 1]];
      }
      filas.push({ c, cols: cs.filter(q => red(q.x1 - q.x0) > 0) });
    });

    const cadena = col => {                              // entrepaños de una columna, de abajo hacia arriba
      const etq = multi ? String(col.n) : '';
      const aqui = filas.filter(f => f.cols.indexOf(col) >= 0).sort((p, q) => p.c.p - q.c.p);
      let nodo = { corte: null, hijos: null, etq };
      for (let i = aqui.length - 1; i >= 0; i--) nodo = { corte: Object.assign({}, aqui[i].c, { orden: aqui[i].c.n * 1e4 + col.n }), hijos: [{ corte: null, hijos: null, etq }, nodo], etq };
      return nodo;
    };
    let nodo = cadena(cols[cols.length - 1]);
    for (let k = divs.length - 1; k >= 0; k--) nodo = { corte: Object.assign({}, divs[k], { orden: k }), hijos: [cadena(cols[k]), nodo], etq: '' };
    return nodo;
  }

  // ================= LECTOR B (lista plana de cortes) =================
  const presenteB = d => hay(d.cortes);
  function lectorB(d, X) {
    const porId = {}, ocupa = {}, cortes = [];
    d.cortes.forEach((q, i) => {
      q = q || {};
      const id = q.id == null ? '' : String(q.id);
      if (!id || id.indexOf('.') >= 0 || RESERVADOS.indexOf(id) >= 0) { X.av('error', 'corte_dato', 'El corte número ' + (i + 1) + ' necesita un identificador (id) sin puntos y distinto de ' + RESERVADOS.map(r => '"' + r + '"').join(', ') + '.'); return; }
      if (porId[id]) { X.av('error', 'id_repetido', 'El identificador ' + id + ' está repetido: se usa solo el primero.'); return; }
      if (q.tipo !== 'entrepano' && q.tipo !== 'division') { X.av('error', 'corte_dato', 'El corte ' + id + ' no tiene un tipo válido (usa "entrepano" o "division").'); return; }
      porId[id] = { id, tipo: q.tipo, pos: q.pos, retiro: q.retiro, n: id, en: q.en == null ? '' : String(q.en).trim(), orden: 0 };
      cortes.push(porId[id]);
    });
    cortes.forEach(c => {
      let clave = null;
      const m = /^(.+)\.([^.]+)$/.exec(c.en), padre = m && porId[m[1]];
      if (c.en === 'raiz') clave = 'raiz';
      else if (padre && LADOS[padre.tipo].indexOf(m[2]) >= 0) clave = c.en;
      if (!clave) { X.av('error', 'en_inexistente', 'El corte ' + c.id + ' dice que va en "' + c.en + '", y ese espacio no existe.'); return; }
      if (ocupa[clave]) { X.av('error', 'espacio_ocupado', 'El espacio ' + clave + ' ya tiene el corte ' + ocupa[clave].id + ': el corte ' + c.id + ' no se puede poner ahí (un espacio se parte con un solo corte).'); return; }
      ocupa[clave] = c;
    });
    let seq = 0;
    const visto = {};
    const construir = clave => {
      const c = ocupa[clave], nodo = { corte: null, hijos: null, etq: clave === 'raiz' ? '' : clave, id: clave };
      if (!c) return nodo;
      visto[c.id] = true;
      c.orden = ++seq;
      nodo.corte = c;
      nodo.hijos = LADOS[c.tipo].map(l => construir(c.id + '.' + l));
      return nodo;
    };
    const nodo = construir('raiz');
    Object.keys(ocupa).forEach(k => { if (!visto[ocupa[k].id]) X.av('error', 'corte_suelto', 'El corte ' + ocupa[k].id + ' no cuelga de la raíz (revisa su "en").'); });
    return nodo;
  }

  // Lectores: el primero (v0.1) es el que se usa cuando no hay cortes.
  const LECTORES = [
    { formato: 'v0.1', presente: d => hay(d.entrepanos) || hay(d.divisiones), leer: lectorV01 },
    { formato: 'B', presente: presenteB, leer: lectorB }
  ];

  // ================= CÁLCULO (único para los dos formatos) =================
  function calcular(datos, op) {
    op = op || {};
    const res = { ok: false, aplicable: false, avisos: [], piezas: [], interior: null, columnas: [], espacios: [], geometria: { frontal: [], lateral: [] }, cajas: [], cruce: [] };
    const av = (nivel, codigo, texto, marca) => { const a = { nivel, codigo, texto }; if (marca) a.marca = marca; res.avisos.push(a); };

    const d = datos || {}, c = d.caja || {};
    const W = num(c.ancho), H = num(c.alto), D = num(c.fondo), t = num(d.grosor);
    if (!(t > 0)) { av('error', 'grosor', 'Falta el grosor de la lámina.'); return res; }
    const tapa = d.tapa === 'entre' ? 'entre' : 'encima', base = d.base === 'fuera' ? 'fuera' : 'entre', fondo = d.fondo === 'fuera' ? 'fuera' : 'dentro';
    const hayGf = !(d.grosorFondo === undefined || d.grosorFondo === null || d.grosorFondo === ''), gf = hayGf ? num(d.grosorFondo) : t;   // v0.5
    if (!(gf > 0)) { av('error', 'grosor_fondo', 'El grosor del fondo debe ser un número mayor que 0 (o déjalo vacío para usar el de la lámina).'); return res; }

    const usados = LECTORES.filter(l => l.presente(d));
    if (usados.length > 1) { av('error', 'formato_mezclado', 'Llegaron dos formatos de cortes a la vez (' + usados.map(l => l.formato).join(' y ') + '): usa solo uno. No se calcula.'); return res; }

    // ---- caja: las 4 piezas salen de piezasCaja() (reglas propias, siempre con descuento de grosor)
    const g = piezasCaja(W, H, D, t, tapa, base, fondo, op.cantos, gf);
    if (!g.ok) { g.avisos.forEach(x => av('error', 'caja', x)); return res; }
    res.ok = true;
    const iw = red(W - 2 * t), ih = red(H - 2 * t), idp = red(D - gf);
    res.interior = { ancho: iw, alto: ih, fondo: idp };

    // ---- espacio raíz y árbol
    const S0 = { raiz: true, x0: { v: 0, por: null }, x1: { v: iw, por: null }, z0: { v: t, por: null }, z1: { v: red(H - t), por: null } };
    const X = { t, H, iw, ih, idp, av, S0, paneles: [], hojas: [] };
    const arbol = (usados[0] || LECTORES[0]).leer(d, X);

    // ---- recorrido: valida cada corte dentro de su espacio y reparte los espacios hijos
    const recorrer = (nodo, S, padre) => {
      const w = red(S.x1.v - S.x0.v), h = red(S.z1.v - S.z0.v), k = nodo.corte, etq = nodo.etq;
      if (k) {
        const ent = k.tipo === 'entrepano';
        if (ent ? w < 0 : h < 0) return;                       // un cruce ya lo avisó
        if (ent ? w === 0 : h === 0) { av('error', 'sin_medida', 'El espacio ' + (etq || 'raiz') + ' no tiene ' + (ent ? 'ancho' : 'alto') + ' útil, así que lo que hay adentro no se puede calcular.'); return; }
        if (!revisar(k, S, X, etq)) {                           // corte con error: se ignora y el espacio queda como hoja
          if (nodo.hijos.some(q => q.corte)) av('error', 'corte_ignorado', 'Los cortes que están dentro del corte ' + k.n + ' no se calculan porque ese corte tiene un error.');
          return recorrer({ corte: null, hijos: null, etq, id: nodo.id }, S, padre);
        }
        X.paneles.push({ c: k, x0: S.x0.v, z1: S.z1.v, w, h, orden: (ent ? 0 : 1e12) + k.orden, eid: nodo.id });
        const lados = LADOS[k.tipo], dentro = { v: k.p + X.t, por: k }, fuera = { v: k.p, por: k };
        if (ent) {
          recorrer(nodo.hijos[0], { raiz: false, x0: S.x0, x1: S.x1, z0: S.z0, z1: fuera }, { c: k, lado: lados[0] });
          recorrer(nodo.hijos[1], { raiz: false, x0: S.x0, x1: S.x1, z0: dentro, z1: S.z1 }, { c: k, lado: lados[1] });
        } else {
          recorrer(nodo.hijos[0], { raiz: false, x0: S.x0, x1: fuera, z0: S.z0, z1: S.z1 }, { c: k, lado: lados[0] });
          recorrer(nodo.hijos[1], { raiz: false, x0: dentro, x1: S.x1, z0: S.z0, z1: S.z1 }, { c: k, lado: lados[1] });
        }
        return;
      }
      // hoja
      if (w < 0 || h < 0) return;                              // un cruce ya lo avisó
      if (w === 0) { av('aviso', 'sin_ancho', 'El espacio ' + (etq || 'raiz') + ' no tiene ancho útil.'); return; }
      if (h === 0) {
        const en = etq ? 'del espacio ' + etq + ' ' : '';
        if (padre && padre.c.tipo === 'entrepano') av('aviso', 'sin_altura', 'El hueco ' + en + (padre.lado === 'abajo' ? 'bajo el entrepaño ' + padre.c.n : 'sobre el último entrepaño') + ' no tiene altura útil.');
        else av('aviso', 'sin_altura', 'El espacio ' + (etq || 'raiz') + ' no tiene altura útil.');
      }
      X.hojas.push({ id: nodo.id, x: red(t + S.x0.v), y: red(H - S.z1.v), w, h });
    };
    recorrer(arbol, S0, null);

    // ---- columnas: proyección en x de todas las divisiones
    const pan = X.paneles.slice().sort((a, b) => a.orden - b.orden);
    const divs = pan.filter(q => q.c.tipo === 'division').map(q => q.c).sort((a, b) => a.p - b.p);
    let desde = 0;
    divs.forEach((v, i) => { res.columnas.push({ n: i + 1, x: red(t + desde), w: red(v.p - desde) }); desde = v.p + t; });
    res.columnas.push({ n: res.columnas.length + 1, x: red(t + desde), w: red(iw - desde) });
    const colDe = x => { let n = 1; res.columnas.forEach(q => { if (q.x <= x + 1e-9) n = q.n; }); return n; };

    // ---- huecos (hojas)
    X.hojas.forEach(q => { const e = { col: colDe(q.x), x: q.x, y: q.y, w: q.w, h: q.h, altoLibre: q.h }; if (q.id) e.id = q.id; res.espacios.push(e); });

    // ---- piezas: caja + entrepaños + divisiones (las iguales se juntan)
    const juntar = {}, cruce = {};
    const suma = (rol, nombre, largo, ancho, id) => {
      const k = rol + '|' + red(largo) + '|' + red(ancho);
      if (juntar[k]) { juntar[k].cantidad++; cruce[k].cajas.push(id); return; }
      juntar[k] = { rol, matRol: 'principal', nombre, largo: red(largo), ancho: red(ancho), cantidad: 1, veta: 'respetar', canto: Object.assign({}, (op.cantos && op.cantos[rol]) || L1) };
      res.piezas.push(juntar[k]);
      cruce[k] = { pieza: res.piezas.length - 1, cajas: [id] };
      res.cruce.push(cruce[k]);
    };
    const DE_CAJA = { lateral: ['lat-izq', 'lat-der'], tapa: ['tapa'], base: ['base'], fondo: ['fondo'] };
    g.piezas.forEach(q => { res.piezas.push(q); res.cruce.push({ pieza: res.piezas.length - 1, cajas: (DE_CAJA[q.rol] || []).slice() }); });
    // id de cada panel: B = id del corte; v0.1 = e1 / d1 (y e1@columna si ese entrepaño se repite en varias columnas)
    const veces = {};
    pan.forEach(q => { const n = (q.c.tipo === 'entrepano' ? 'e' : 'd') + q.c.n; veces[n] = (veces[n] || 0) + 1; });
    pan.forEach(q => {
      const delV01 = typeof q.c.n === 'number', pre = (q.c.tipo === 'entrepano' ? 'e' : 'd') + q.c.n;
      q.id = !delV01 ? String(q.c.n) : (veces[pre] > 1 ? pre + '@' + colDe(red(t + q.x0)) : pre);
    });
    pan.forEach(q => { if (q.c.tipo === 'entrepano') suma('entrepano', 'Entrepaño', q.w, idp - q.c.r, q.id); else suma('division', 'División', q.h, idp, q.id); });

    // ---- geometría para dibujar (mm). Frontal: desde arriba a la izquierda. Lateral: desde el frente.
    const pega = fondo === 'fuera', top = tapa === 'encima' ? t : 0, bot = base === 'fuera' ? H - t : H, pf = pega ? D - gf : D;
    const F = res.geometria.frontal, Lt = res.geometria.lateral, R = (rol, x, y, w, h, extra) => Object.assign({ rol, x: red(x), y: red(y), w: red(w), h: red(h) }, extra);
    F.push(pega ? R('fondo', 0, 0, W, H, { atras: true }) : R('fondo', t, t, iw, ih, { atras: true }));
    F.push(R('lateral', 0, top, t, bot - top), R('lateral', W - t, top, t, bot - top));
    F.push(tapa === 'encima' ? R('tapa', 0, 0, W, t) : R('tapa', t, 0, iw, t));
    F.push(base === 'fuera' ? R('base', 0, H - t, W, t) : R('base', t, H - t, iw, t));
    pan.forEach(q => { if (q.c.tipo === 'entrepano') F.push(R('entrepano', t + q.x0, H - q.c.p - t, q.w, t, { n: q.c.n })); });
    pan.forEach(q => { if (q.c.tipo === 'division') F.push(R('division', t + q.c.p, H - q.z1, t, q.h, { n: q.c.n })); });

    Lt.push(R('lateral', 0, top, pf, bot - top, { atras: true }));
    Lt.push(R('tapa', 0, 0, pf, t), R('base', 0, H - t, pf, t));
    Lt.push(pega ? R('fondo', D - gf, 0, gf, H) : R('fondo', D - gf, t, gf, ih));
    const visto = {};
    pan.forEach(q => {
      if (q.c.tipo !== 'entrepano') return;
      const k = q.c.n + '|' + q.c.r + '|' + q.c.p;
      if (!visto[k]) { visto[k] = true; Lt.push(R('entrepano', q.c.r, H - q.c.p - t, idp - q.c.r, t, { n: q.c.n })); }   // el mismo entrepaño en varias columnas se dibuja una vez
    });

    // ---- cajas 3D (mm; y desde el piso, z desde el frente). La caja sale de las mismas variables (top, bot, pf) que la geometría.
    const K = (id, rol, x, y, z, w, h, d, extra) => Object.assign({ id, rol, x: red(x), y: red(y), z: red(z), w: red(w), h: red(h), d: red(d) }, extra);
    const yLat = H - bot, hLat = bot - top;
    res.cajas.push(K('lat-izq', 'lateral', 0, yLat, 0, t, hLat, pf), K('lat-der', 'lateral', W - t, yLat, 0, t, hLat, pf));
    res.cajas.push(K('base', 'base', base === 'fuera' ? 0 : t, 0, 0, base === 'fuera' ? W : iw, t, pf));
    res.cajas.push(K('tapa', 'tapa', tapa === 'encima' ? 0 : t, H - t, 0, tapa === 'encima' ? W : iw, t, pf));
    res.cajas.push(pega ? K('fondo', 'fondo', 0, 0, D - gf, W, H, gf) : K('fondo', 'fondo', t, t, D - gf, iw, ih, gf));
    pan.forEach(q => {
      const extra = q.eid != null ? { espacioId: q.eid } : null;
      if (q.c.tipo === 'entrepano') res.cajas.push(K(q.id, 'entrepano', t + q.x0, q.c.p, q.c.r, q.w, t, idp - q.c.r, extra));
      else res.cajas.push(K(q.id, 'division', t + q.c.p, q.z1 - q.h, 0, t, q.h, idp, extra));
    });

    res.avisos.sort((a, b) => (FASE[a.codigo] || 0) - (FASE[b.codigo] || 0));
    res.aplicable = !res.avisos.some(a => a.nivel === 'error');
    return res;
  }

  const api = { VERSION, calcular, medidasIniciales };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else raiz.DespieceEspacios = api;
})(typeof self !== 'undefined' ? self : this);
