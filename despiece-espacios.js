/* DESPIECE RH · despiece-espacios.js · v0.9
   CHANGELOG
   v0.9 (aprobado: «todo como propones», opción A + du/dv): GLOSARIO DE EJES. Se AGREGA la salida `ejes` con la convención de Marto; NADA de lo anterior cambia.
     - Convención nueva: x = ancho (izquierda → derecha), y = profundidad (frente → atrás), z = altura (piso → arriba). w va con x, d con y, h con z. En los dibujos 2D de pantalla: u (horizontal, desde la izquierda o desde el frente) y v (vertical, desde arriba); sus tamaños son du y dv.
     - res.ejes = { version:'xyz', cajas, geometria:{frontal, lateral}, espacios }:
         cajas      = las mismas de `cajas`, con y y z intercambiadas: y = profundidad (la z vieja), z = altura desde el piso (la y vieja). x, w, h y d no cambian; id, rol y espacioId tampoco.
         geometria  = los mismos rectángulos de `geometria`, con x → u, y → v, w → du, h → dv (rol, atras y n se conservan).
         espacios   = los mismos huecos de `espacios`, con x → u, y → v, w → du, h → dv (col, altoLibre e id se conservan).
       Los avisos con `marca` {x,y,w,h} llevan además `marcaUV` {u,v,du,dv}.
     - Se conservan SIN cambios `cajas`, `geometria`, `espacios`, `marca`, `piezas`, `cruce`, `columnas`, `interior`, `avisos` y todos los textos: despiece.html v2.15, despiece-vistas.js v1.16 y despiece-accesorios.js v0.1 siguen funcionando igual. Lo viejo se quitará en un paso final, cuando todo lo demás lea `ejes` (plan_despiece_rh_v2_15.md, sección 14).
     - El cálculo NO se tocó: `ejes` se arma al final, copiando lo ya calculado. Con la entrada igual, todo lo de la v0.8 sale idéntico (comprobado con una comparación v0.8 contra v0.9 y con prueba-ejes.js v0.1).
     - Formato de entrada y de lo guardado: sin cambios.
   v0.8 (aprobado: «dale» a «Sin fondo trasero»): tercera opción de fondo = 'sin' (la caja no lleva tapa trasera).
     - fondo: 'dentro' | 'fuera' | 'sin' (por defecto 'dentro'; cualquier otro valor sigue siendo 'dentro', igual que antes).
     - Con 'sin': NO hay pieza «Fondo trasero» (ni su caja 3D, ni su dibujo, ni su línea en cruce); laterales, tapa y base usan la profundidad completa (como con el fondo embutido);
       el fondo útil del interior es D completo (res.interior.fondo = D) y por eso entrepaños y divisiones salen más profundos (D − retiro y D).
     - grosorFondo se IGNORA con 'sin' (ni se valida: un valor inválido no da aviso). tapaBaja y baseSube siguen funcionando igual.
     - Con 'dentro' o 'fuera' el resultado es IDÉNTICO al de la v0.7 (prueba-espacios.js v0.8: los grupos 1 a 14 no se tocaron). despiece-plantillas.js NO cambia.
   v0.7 (aprobado: «dale a tapa y base»): dos campos nuevos y OPCIONALES en la caja, para que la tapa no quede siempre a ras del borde superior ni la base a ras del piso.
     - tapaBaja (mm, por defecto 0): con tapa = 'entre', la tapa queda hundida esa distancia bajo el borde superior de los laterales (los laterales sobresalen). Con tapa = 'encima' se ignora.
     - baseSube (mm, por defecto 0): con base = 'entre', la base queda levantada esa distancia sobre el piso (los laterales llegan al piso: zócalo). Con base = 'fuera' se ignora.
     - Efecto: los laterales y la tapa/base NO cambian de medidas. El interior pierde tapaBaja + baseSube de alto (res.interior.alto) y el espacio raíz arranca baseSube más arriba y termina tapaBaja más abajo
       (por eso entrepaños, divisiones, espacios libres y cotas se ajustan solos). El fondo trasero 'dentro' pierde ese alto; 'fuera' (pegado atrás) no cambia. Geometría frontal/lateral y cajas 3D usan las mismas variables.
     - Avisos nuevos: código 'tapa_baja' / 'base_sube' si el valor no es un número mayor o igual que 0 (vacío = 0), y código 'caja' si entre los dos dejan el interior sin altura.
     - Con ambos campos en 0, vacíos o ausentes el resultado es IDÉNTICO al de la v0.6 (prueba-espacios.js v0.7, grupo 14). Formato de entrada y de lo guardado: solo se agregan esos dos campos opcionales.
     - despiece-plantillas.js NO cambia (la pantalla «Desde plantilla» sigue como estaba). Los 5 ids de caja y los ids de cortes no cambian.
   v0.6 (plan v1.9, paso 2a del formato B; aprobado con «dale»): API nueva aFormatoB(datos) = CONVERSIÓN de un diseño v0.1 (entrepanos + divisiones) a la lista de cortes del formato B.
     - NO cambia el cálculo: calcular() y el lector v0.1 salen idénticos a los de la v0.5 (el lector v0.1 sigue vivo y se retira más adelante, paso 2c). Solo se agrega la función y se exporta.
     - Devuelve { cortes, sig }: cortes = [{ id, tipo, pos, retiro?, en }] y sig = el siguiente número de id libre (los ids c1, c2... no se reutilizan).
     - Orden de los ids: primero las divisiones, de izquierda a derecha (c1 = la primera, en 'raiz'; la siguiente va en 'c1.derecha', etc.); después los entrepaños en el orden en que venían, y un entrepaño
       «para todos los espacios» se convierte en UNO POR COLUMNA (copias seguidas). En cada columna se encadenan de abajo hacia arriba: el más bajo va en la columna y el siguiente en 'cK.arriba'.
     - Las medidas no cambian (siguen absolutas: altura desde el piso, posición desde la cara interior del lateral izquierdo). Un entrepaño en una columna sin ancho (como en v0.1) no se convierte.
     - Una fila con datos que no sirven NO se pierde: una división con posición no numérica o un entrepaño que pide un espacio que no existe pasa con en: '' (el motor avisa «en_inexistente»);
       un entrepaño con altura no numérica pasa con su altura tal cual y el motor avisa «entrepano_dato». Así un borrador a medio escribir se puede convertir sin perder lo escrito.
     - Cambios que verá el usuario al convertir (por diseño): los números cambian (c1, c2... en vez de «División 1» y «Entrepaño 1»); el orden de las líneas de la lista de corte puede cambiar (por columna y no por entrepaño);
       las medidas, piezas, huecos, columnas, interior, cajas y dibujo son los mismos (prueba-espacios.js v0.6, grupo 13: diseños a mano y 400 diseños al azar).
     - Necesita datos.grosor y datos.caja.ancho solo para decidir qué columnas tienen ancho; sin ellos convierte todas.
   v0.5 (grosor del fondo trasero, aprobado con «dale como propones»):   v0.5 (grosor del fondo trasero, aprobado con «dale como propones»): entrada nueva y OPCIONAL datos.grosorFondo (mm). Si falta, es null o está vacía, vale lo mismo que `grosor`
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
     DespieceEspacios.aFormatoB(datos)
        -> { cortes:[{ id, tipo:'entrepano'|'division', pos, retiro?, en }], sig }   convierte entrepanos + divisiones (v0.1) a cortes (B); ver el changelog v0.6
     DespieceEspacios.medidasIniciales()
        -> [{ id:'ancho'|'alto'|'fondo', etiqueta, valor }]   medidas con que abre el constructor en blanco (mm, ESTIMADO)
     DespieceEspacios.calcular(datos, op)
        datos: {
          caja: { ancho, alto, fondo },                        mm
          grosor,                                              mm (espesor de la lámina)
          tapa: 'encima'|'entre', base: 'entre'|'fuera', fondo: 'dentro'|'fuera'|'sin',     (por defecto encima, entre, dentro; 'sin' = sin fondo trasero)
          grosorFondo,                                         mm, OPCIONAL: espesor del fondo trasero (vacío = igual a grosor)
          tapaBaja, baseSube,                                  mm, OPCIONALES (vacío = 0): tapa hundida (solo con tapa 'entre') y base levantada (solo con base 'entre')
          ...y UNO solo de estos dos formatos de cortes (los arreglos vacíos no cuentan):

          v0.1:  entrepanos: [{ altura, retiro, espacio }]     altura = desde el piso hasta la cara de ABAJO del entrepaño (ESTIMADO)
                                                               retiro = del frente (por defecto 0) · espacio = 'todos' (por defecto) o 1, 2, 3...
                 divisiones: [{ pos }]                         pos = desde la cara interior del lateral izquierdo hasta la cara
                                                               izquierda de la división (ESTIMADO). De piso a tapa.

          B:     cortes: [{ id, tipo, pos, retiro, en }]       id fijo ('c1', 'c2'... sin puntos; no se reutiliza al borrar)
                        en = 'raiz' o 'cK.lado' (ej. 'c1.arriba', 'c2.derecha'); el orden de la lista no importa
        }
        op (opcional): { cantos: {rol:{l1,l2,a1,a2}} }
        -> { ok, aplicable, avisos, piezas, interior, columnas, espacios, geometria, cajas, cruce, ejes }
           ejes        (v0.9) { version:'xyz', cajas, geometria:{frontal,lateral}, espacios }: lo mismo de cajas / geometria / espacios con la convención x ancho, y profundidad, z altura; 2D en u, v, du, dv
           ok          false si la caja no se puede calcular (medidas inválidas) o llegaron dos formatos: entonces solo trae avisos
           aplicable   true si ok y ningún aviso es de nivel 'error' (para habilitar "Aplicar al proyecto")
           avisos      [{ nivel:'error'|'aviso', codigo, texto, marca?:{x,y,w,h}, marcaUV?:{u,v,du,dv} }]  marca = zona a señalar con aro rojo (corte frontal); marcaUV = la misma en el glosario nuevo (v0.9)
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

  const VERSION = '0.9';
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
  function validarCaja(m, t, tf, dT, dB) {
    const a = [];
    if (!(m.ancho > 0) || !(m.alto > 0) || !(m.fondo > 0)) { a.push('Escribe el ancho, el alto y el fondo.'); return a; }
    if (m.ancho <= 2 * t) a.push('El ancho debe ser mayor que dos veces el grosor de la lámina (' + red(2 * t) + ' mm).');
    if (m.alto <= 2 * t) a.push('El alto debe ser mayor que dos veces el grosor de la lámina (' + red(2 * t) + ' mm).');
    else if ((dT > 0 || dB > 0) && red(m.alto - 2 * t - (dT || 0) - (dB || 0)) <= 0) a.push('Bajar la tapa y subir la base dejan el interior sin altura: entre los dos deben sumar menos de ' + red(m.alto - 2 * t) + ' mm.');   // v0.7
    if (m.fondo <= tf) a.push(tf === t ? 'El fondo debe ser mayor que el grosor de la lámina (' + red(t) + ' mm).' : 'El fondo debe ser mayor que el grosor del fondo trasero (' + red(tf) + ' mm).');
    return a;
  }

  // Las 4 piezas de la caja. W, H, D, t en mm; tapa 'encima'|'entre', base 'entre'|'fuera', fondo 'dentro'|'fuera'; cantos: reemplazo opcional por rol.
  // -> { ok, avisos:[texto], piezas }   (mismo formato que despiece-plantillas.js generar() con descontar = true)
  function piezasCaja(W, H, D, t, tapa, base, fondo, cantos, tf, dT, dB) {
    tf = tf > 0 ? tf : t;   // v0.5: grosor del fondo trasero (por defecto, el de la lámina)
    if (fondo === 'sin') tf = 0;   // v0.8: sin fondo trasero no hay grosor que descontar
    dT = dT > 0 ? dT : 0; dB = dB > 0 ? dB : 0;   // v0.7: tapa hundida y base levantada (ya llegan en 0 si no aplican)
    const lim = v => (isFinite(+v) && +v > 0) ? +v : 0;
    const m = { ancho: lim(W), alto: lim(H), fondo: lim(D) };
    const avisos = validarCaja(m, t, tf, dT, dB);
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
        largo: !pega ? m.ancho - 2 * t : m.ancho, ancho: !pega ? m.alto - 2 * t - dT - dB : m.alto, canto: cant({}) }
    ].filter(q => fondo !== 'sin' || q.rol !== 'fondo').map(q => {   // v0.8: sin fondo trasero no hay esa pieza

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

  // ================= CONVERSIÓN v0.1 → B (permanente: sirve para abrir diseños guardados con el formato anterior) =================
  function aFormatoB(datos) {
    const d = datos || {}, t = num(d.grosor), W = num((d.caja || {}).ancho), iw = (t > 0 && isFinite(W)) ? red(W - 2 * t) : Infinity, tt = t > 0 ? t : 0;
    const buenas = [], malas = [];
    (d.divisiones || []).forEach(v => { const p = num(v && v.pos); (isFinite(p) ? buenas : malas).push({ v: v || {}, p }); });
    buenas.sort((a, b) => a.p - b.p);
    const cortes = [];
    let seq = 0;
    const nuevo = (tipo, pos, retiro, en) => { const c = { id: 'c' + (++seq), tipo, pos, en }; if (tipo === 'entrepano' && retiro !== undefined) c.retiro = retiro; cortes.push(c); return c; };
    // divisiones: cadena de izquierda a derecha; cada columna es el lado izquierdo de su división (la última, el lado derecho de la última)
    const cols = [];
    let desde = 0, previa = null;
    buenas.forEach(q => {
      const c = nuevo('division', q.v.pos, undefined, previa ? previa.id + '.derecha' : 'raiz');
      cols.push({ esp: c.id + '.izquierda', x0: desde, x1: q.p });
      desde = q.p + tt; previa = c;
    });
    cols.push({ esp: previa ? previa.id + '.derecha' : 'raiz', x0: desde, x1: iw });
    malas.forEach(q => nuevo('division', q.v.pos, undefined, ''));
    // entrepaños: una copia por columna donde caen; luego se encadenan por columna de abajo hacia arriba
    const porCol = cols.map(() => []);
    (d.entrepanos || []).forEach(v => {
      v = v || {};
      const e = v.espacio;
      let ks = cols.map((_, k) => k);
      if (e != null && e !== '' && e !== 'todos') {
        const k = Math.floor(+e);
        if (!(k >= 1 && k <= cols.length)) { nuevo('entrepano', v.altura, v.retiro, ''); return; }
        ks = [k - 1];
      }
      ks.filter(k => red(cols[k].x1 - cols[k].x0) > 0).forEach(k => { const c = nuevo('entrepano', v.altura, v.retiro, ''); porCol[k].push({ c, p: num(v.altura) }); });
    });
    porCol.forEach((lista, k) => {
      const buenos = lista.filter(q => isFinite(q.p)).sort((a, b) => a.p - b.p), otros = lista.filter(q => !isFinite(q.p));
      let prev = null;
      buenos.concat(otros).forEach(q => { q.c.en = prev ? prev.id + '.arriba' : cols[k].esp; prev = q.c; });
    });
    return { cortes, sig: seq + 1 };
  }

  // Lectores: el primero (v0.1) es el que se usa cuando no hay cortes.
  const LECTORES = [
    { formato: 'v0.1', presente: d => hay(d.entrepanos) || hay(d.divisiones), leer: lectorV01 },
    { formato: 'B', presente: presenteB, leer: lectorB }
  ];

  // ================= CÁLCULO (único para los dos formatos) =================
  function calcular(datos, op) {
    op = op || {};
    const res = { ok: false, aplicable: false, avisos: [], piezas: [], interior: null, columnas: [], espacios: [], geometria: { frontal: [], lateral: [] }, cajas: [], cruce: [], ejes: { version: 'xyz', cajas: [], geometria: { frontal: [], lateral: [] }, espacios: [] } };
    const av = (nivel, codigo, texto, marca) => { const a = { nivel, codigo, texto }; if (marca) a.marca = marca; res.avisos.push(a); };

    const d = datos || {}, c = d.caja || {};
    const W = num(c.ancho), H = num(c.alto), D = num(c.fondo), t = num(d.grosor);
    if (!(t > 0)) { av('error', 'grosor', 'Falta el grosor de la lámina.'); return res; }
    const tapa = d.tapa === 'entre' ? 'entre' : 'encima', base = d.base === 'fuera' ? 'fuera' : 'entre', fondo = d.fondo === 'fuera' ? 'fuera' : d.fondo === 'sin' ? 'sin' : 'dentro', sinF = fondo === 'sin';
    const hayGf = !sinF && !(d.grosorFondo === undefined || d.grosorFondo === null || d.grosorFondo === ''), gf = sinF ? 0 : (hayGf ? num(d.grosorFondo) : t);   // v0.5 · v0.8: sin fondo trasero gf = 0 y no se valida
    if (!sinF && !(gf > 0)) { av('error', 'grosor_fondo', 'El grosor del fondo debe ser un número mayor que 0 (o déjalo vacío para usar el de la lámina).'); return res; }
    // v0.7: tapa hundida y base levantada (opcionales; vacío = 0). Solo cuentan con tapa 'entre' / base 'entre'.
    const vacio = v => (v === undefined || v === null || v === ''), tb = vacio(d.tapaBaja) ? 0 : num(d.tapaBaja), bs = vacio(d.baseSube) ? 0 : num(d.baseSube);
    if (!(tb >= 0)) { av('error', 'tapa_baja', 'Bajar la tapa debe ser un número mayor o igual que 0 mm (o déjalo vacío).'); return res; }
    if (!(bs >= 0)) { av('error', 'base_sube', 'Subir la base debe ser un número mayor o igual que 0 mm (o déjalo vacío).'); return res; }
    const dT = tapa === 'entre' ? tb : 0, dB = base === 'entre' ? bs : 0;

    const usados = LECTORES.filter(l => l.presente(d));
    if (usados.length > 1) { av('error', 'formato_mezclado', 'Llegaron dos formatos de cortes a la vez (' + usados.map(l => l.formato).join(' y ') + '): usa solo uno. No se calcula.'); return res; }

    // ---- caja: las 4 piezas salen de piezasCaja() (reglas propias, siempre con descuento de grosor)
    const g = piezasCaja(W, H, D, t, tapa, base, fondo, op.cantos, gf, dT, dB);
    if (!g.ok) { g.avisos.forEach(x => av('error', 'caja', x)); return res; }
    res.ok = true;
    const iw = red(W - 2 * t), ih = red(H - 2 * t - dT - dB), idp = red(D - gf);
    res.interior = { ancho: iw, alto: ih, fondo: idp };

    // ---- espacio raíz y árbol
    const S0 = { raiz: true, x0: { v: 0, por: null }, x1: { v: iw, por: null }, z0: { v: red(t + dB), por: null }, z1: { v: red(H - t - dT), por: null } };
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
    if (fondo !== 'sin') F.push(pega ? R('fondo', 0, 0, W, H, { atras: true }) : R('fondo', t, t + dT, iw, ih, { atras: true }));
    F.push(R('lateral', 0, top, t, bot - top), R('lateral', W - t, top, t, bot - top));
    F.push(tapa === 'encima' ? R('tapa', 0, 0, W, t) : R('tapa', t, dT, iw, t));
    F.push(base === 'fuera' ? R('base', 0, H - t, W, t) : R('base', t, H - t - dB, iw, t));
    pan.forEach(q => { if (q.c.tipo === 'entrepano') F.push(R('entrepano', t + q.x0, H - q.c.p - t, q.w, t, { n: q.c.n })); });
    pan.forEach(q => { if (q.c.tipo === 'division') F.push(R('division', t + q.c.p, H - q.z1, t, q.h, { n: q.c.n })); });

    Lt.push(R('lateral', 0, top, pf, bot - top, { atras: true }));
    Lt.push(R('tapa', 0, dT, pf, t), R('base', 0, H - t - dB, pf, t));
    if (fondo !== 'sin') Lt.push(pega ? R('fondo', D - gf, 0, gf, H) : R('fondo', D - gf, t + dT, gf, ih));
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
    res.cajas.push(K('base', 'base', base === 'fuera' ? 0 : t, dB, 0, base === 'fuera' ? W : iw, t, pf));
    res.cajas.push(K('tapa', 'tapa', tapa === 'encima' ? 0 : t, H - t - dT, 0, tapa === 'encima' ? W : iw, t, pf));
    if (fondo !== 'sin') res.cajas.push(pega ? K('fondo', 'fondo', 0, 0, D - gf, W, H, gf) : K('fondo', 'fondo', t, t + dB, D - gf, iw, ih, gf));
    pan.forEach(q => {
      const extra = q.eid != null ? { espacioId: q.eid } : null;
      if (q.c.tipo === 'entrepano') res.cajas.push(K(q.id, 'entrepano', t + q.x0, q.c.p, q.c.r, q.w, t, idp - q.c.r, extra));
      else res.cajas.push(K(q.id, 'division', t + q.c.p, q.z1 - q.h, 0, t, q.h, idp, extra));
    });

    // ---- glosario de ejes (v0.9): copia de lo ya calculado. x ancho, y profundidad, z altura; 2D en u, v, du, dv.
    const aUV = r => { const o = {}; Object.keys(r).forEach(k => { o[k === 'x' ? 'u' : k === 'y' ? 'v' : k === 'w' ? 'du' : k === 'h' ? 'dv' : k] = r[k]; }); return o; };
    res.ejes.cajas = res.cajas.map(c => { const o = Object.assign({}, c); o.y = c.z; o.z = c.y; return o; });
    res.ejes.geometria.frontal = res.geometria.frontal.map(aUV);
    res.ejes.geometria.lateral = res.geometria.lateral.map(aUV);
    res.ejes.espacios = res.espacios.map(aUV);
    res.avisos.forEach(a => { if (a.marca) a.marcaUV = { u: a.marca.x, v: a.marca.y, du: a.marca.w, dv: a.marca.h }; });

    res.avisos.sort((a, b) => (FASE[a.codigo] || 0) - (FASE[b.codigo] || 0));
    res.aplicable = !res.avisos.some(a => a.nivel === 'error');
    return res;
  }

  const api = { VERSION, calcular, medidasIniciales, aFormatoB };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else raiz.DespieceEspacios = api;
})(typeof self !== 'undefined' ? self : this);
