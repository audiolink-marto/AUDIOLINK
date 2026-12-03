/* DESPIECE RH · despiece-vistas.js · v1.7
   CHANGELOG
   v1.7 · VISOR ADAPTABLE: ESPACIO DE TRABAJO EN ESCRITORIO E ISOMETRICA FIJA EN TELEFONO (aprobado con «dale como propones»). El dibujo, el orden de caras, el giro, el zoom, la perspectiva, la selección,
          el color por pieza, la ventana aparte, el mini y la API NO cambian. Solo cambian la estructura de la pantalla del visor y su estilo:
          A) EL VISOR SE ADAPTA AL ANCHO DEL PROPIO VISOR (container queries), no al de la pantalla; así sirve igual dentro de la página y en la ventana aparte.
             Visor de 520 px o más // ESTIMADO: isométrica a la izquierda y RIEL de 190 px // ESTIMADO a la derecha con las 4 miniaturas en 2×2 y los botones de pieza en columna
             (el riel se desplaza solo si no cabe). Visor de menos de 520 px: la isométrica queda FIJA arriba (sticky, bajo la barra de la app, a la distancia --vv-top) junto con la fila de controles;
             debajo se desplazan las miniaturas (una fila de 4), los botones de pieza y el resto. Con la isométrica fija el dedo gira el dibujo y la página se desplaza tocando debajo
             (ya no hay «trampa de desplazamiento» de la v1.6). Alto de la isométrica fija: 40 % del alto de pantalla o el ancho del visor, lo que sea menor // ESTIMADO;
          B) UNA SOLA BARRA DE CONTROLES (antes eran dos): Frente, L. Izq, L. Der, Planta, Isométrica | ▲ ▼ | Sólido, Alambre | − zoom + | Ajustes. En el teléfono la barra se desplaza de lado
             (una sola fila); en visores anchos se envuelve solo si hace falta. Botones de 44 px en todos los anchos (antes 48 px en pantalla ancha);
          C) AJUSTES (Desarmar, Color por lado, Color por pieza, Perspectiva) pasan a un DESPLEGABLE bajo la barra en todos los anchos (antes en pantalla ancha iban siempre a la vista). Se cierra al
             tocar fuera, en el dibujo o al volver a pulsar «Ajustes»;
          D) VARIABLES DE ALTO que pone quien monta el visor: --vv-alto (alto máximo de la isométrica cuando el visor es ancho; sin ella: 62 % del alto de pantalla, máximo 720 px // ESTIMADO) y
             --vv-top (separación de la isométrica fija arriba en el teléfono; sin ella: 0). En la ventana aparte el alto sigue el de la ventana (alto de la ventana − 170 px, mínimo 300 px // ESTIMADO);
          E) la línea de información de la pieza seleccionada sube dentro del bloque fijo (se ve mientras se gira);
          F) botones de pieza de 44 px en pantallas táctiles (antes 36 px);
          G) navegadores sin container queries: se ve la disposición angosta (isométrica fija arriba) también en pantalla ancha. Nada se rompe. // POR VERIFICAR en el teléfono y en escritorio.
          Sin otros cambios (dibujante, orden de caras, perspectiva, selección, color por pieza, ventana aparte, mini, API).
   v1.6 · GIRO LIBRE TRAS UNA CARA, ZOOM QUE NO SE CORTA Y ZOOM BAJO 1× (visto en teléfono, aprobado con ★ en la conversación):
          A) ALTURA SIN SALTO Y CON BOTONES ▲ ▼: dos botones cuadrados nuevos (junto a «Restablecer vista», antes de Ajustes) suben o bajan la altura de la cámara de 10° en 10° (mantenerlos
             presionados repite). Sirven con dedo y con ratón y salen de Frente / L. Izq / L. Der / Planta a la vista libre sin soltar nada. Antes, con el dedo la altura nunca cambiaba y tras una cara
             la vista quedaba «pegada» en esos ejes. Con el ratón el arrastre vertical sigue cambiando la altura, pero ahora de 0° a 90° (antes 5°-85°, lo que daba un brinco al salir de Frente o Planta);
          B) EL PELLIZCO YA NO SE CORTA: la isométrica pasa de touch-action:pan-y a touch-action:none. Antes, si los dos dedos se movían un poco en vertical, el navegador tomaba el gesto para desplazar
             la página y cancelaba el pellizco. COSTO ACEPTADO: con el dedo sobre el dibujo la página ya no se desplaza; se desplaza desde cualquier otra parte de la pantalla. El giro con un dedo
             (horizontal) y el pellizco / desplazamiento con dos dedos siguen igual;
          C) ZOOM ENTRE 0,6× Y 1× SIGUE LOS DEDOS: antes, con zoom ≤ 1× el dibujo se centraba siempre y al pasar de 1× hacia arriba el encuadre saltaba. Ahora el punto bajo los dedos (o bajo el cursor con
             Ctrl + rueda) queda fijo también al alejar; el desplazamiento del encuadre se limita a lo que deja el dibujo dentro de la vista (|1 − 1/zoom| radios; vale 0 en 1× // ESTIMADO, solo estética).
             Efecto lateral: el desplazamiento con dos dedos o con el botón central del ratón ahora también funciona entre 0,6× y 1×.
          Sin otros cambios (dibujante, orden de caras, perspectiva, selección, color por pieza, ventana aparte, mini, ajustes, API). despiece.html no necesita cambios.
   v1.5 · ARREGLO DEL GIRO CON EL DEDO QUE SE QUEDA «PEGADO» (visto en teléfono tras usar el botón de zoom): el seguimiento de punteros podía conservar un dedo que ya no estaba (si el navegador
          se quedaba con el gesto para desplazar la página o el evento de soltar no llegaba), y con un dedo fantasma el siguiente toque se leía como pellizco y ya no giraba. Ahora:
          (1) cada gesto nuevo (puntero primario) limpia cualquier puntero que haya quedado guardado; (2) el visor captura el puntero al tocar, así el soltar o cancelar siempre llega aunque se
          redibuje el SVG; (3) si se pierde la captura se cierra ese puntero. No cambia el dibujo, el zoom, la selección ni la ventana aparte. // POR VERIFICAR en el teléfono: no pude reproducir
          el fallo en simulación, solo probar que un dedo fantasma ya no bloquea el giro.
   v1.4 · A) la ventana aparte YA NO se cierra cuando la app redibuja la pantalla: limpiar() la deja abierta y el siguiente montar() le pasa el visor nuevo (antes limpiar() la cerraba y cualquier
             redibujado de la app la cerraba). Para cerrarla a propósito hay API nueva cerrar() (la app la llama cuando el constructor desaparece: cerrar el constructor, aplicar, cambiar de pantalla);
          B) cada cierre de la ventana deja en la consola un renglón «[vistas] ventana cerrada: motivo» (ventana, revisión, traer, app, principal) para saber qué la cerró;
          C) la rueda con Ctrl/⌘ sobre la isométrica SIEMPRE cancela el zoom del navegador, también cuando el zoom del dibujo ya llegó al tope (antes, al llegar a 0,6× el evento se soltaba y seguía
             el zoom del navegador). Sin Ctrl la rueda sigue desplazando la página. Sin otros cambios.
   v1.3 · VENTANA APARTE (solo ratón): API nueva sacar(alCerrar) / traer() / afuera() / ventanaOk(). sacar abre una ventana emergente y le pasa el MISMO visor (el elemento, con sus eventos de
          rueda, arrastre y botones; no una copia): copia los estilos y el tema de la página (y sigue el cambio de tema), registra los eventos de arrastre, zoom y Esc en la ventana donde está el
          dibujo y repinta con el temporizador de esa ventana (así Chrome no lo pausa). El dibujo se actualiza con datos() aunque la página principal esté en otra pestaña. Al cerrar la ventana
          (o traer()) el visor vuelve a su sitio y se llama alCerrar(). limpiar() cierra la ventana sin devolver el visor (la app lo llama antes de redibujar la pantalla) y la página principal
          cierra la ventana al cerrarse. ventanaOk() es true solo con ratón (hover y puntero fino): en táctil la app no ofrece la ventana. sacar devuelve false si el navegador la bloqueó.
          En la ventana la isométrica puede llegar al 62 % del alto de la ventana. Sin otros cambios (dibujo, selección, zoom, giro, ajustes, íconos, mini).
   v1.2 · A) íconos de Frente, L. Izq, L. Der y Planta: el cubo pasa a CAJA con proporciones de mueble (cara frontal ancha y cara lateral angosta); la cara que se mira va en ámbar (var(--gold));
             Frente = cara ancha; L. Der = cara angosta a la derecha; L. Izq = la misma caja en espejo (cara angosta a la izquierda); Planta = la tapa. Se quita el punto (ya no hace falta).
             Isométrica, Sólido, Alambre y lupas: SIN CAMBIOS;
          B) la rueda hace zoom en la isométrica SOLO con Ctrl (o ⌘) presionado; sin Ctrl la página se desplaza normal (el pellizco del touchpad llega como Ctrl+rueda y sigue funcionando);
          C) alto máximo de la isométrica en escritorio: 360 px // ESTIMADO (antes 56 vh); en teléfono sigue 46 vh;
          D) escritorio: miniaturas en UNA fila de 4 (en teléfono siguen 2×2) y botones de pieza en una fila que se desplaza de lado (antes solo en teléfono; en la v1.1 la regla de teléfono quedaba anulada por el estilo general y los botones se envolvían: corregido);
          E) teléfono: la isométrica deja pasar el desplazamiento vertical de la página (touch-action: pan-y); con el dedo, el arrastre horizontal gira y el vertical desplaza la página
             (con el dedo ya no cambia la altura de la cámara; con ratón sí, y quedan los botones de vista). Pellizco de dos dedos: sin cambios en el código // por verificar en un teléfono real;
          F) API nueva mini(host): dibuja una isométrica pequeña EN VIVO (misma cámara, zoom, aspecto y selección que el visor) dentro de `host`; mini(null) la quita. Solo dibuja si el host está visible.
             despiece.html la usa como mini fijo del teléfono en la pestaña Vistas.
          Sin otros cambios (dibujante, orden de caras, giro, zoom, pan, perspectiva, selección, color por pieza, resto de la API).
   v1.1 · A) botones de vista, aspecto y zoom pasan a BOTONES CUADRADOS con íconos SVG propios (cubo isométrico con la cara que se mira resaltada y un punto en la cara frontal para distinguir Frente de L. Izq: Frente, L. Izq, L. Der, Planta;
             Isométrica = cubo con flecha de restablecer; Sólido = cubo relleno; Alambre = cubo con sus 6 aristas internas; lupas − y +), 44 px en teléfono y 48 px en pantalla ancha,
             con nombre al mantener presionado (title) y para el lector de pantalla (aria-label); el estilo sigue el de los botones cuadrados de la pantalla de ensayo;
          B) casilla nueva "Color por pieza" (apagada por defecto, se guarda como preferencia de vista): cada tipo de pieza de la lista de corte lleva su color en Sólido (relleno) y
             en Alambre (trazo); el color lo da quien monta con op.color(id) (en despiece.html es DespieceVisual.color(índice de la fila), el mismo de la pestaña Piezas); sin op.color la casilla no aparece;
             con una selección activa la pieza seleccionada conserva su color (con su marco dorado) y las demás se atenúan como siempre; sin la casilla encendida el dibujo es IDÉNTICO al de la v1.0 (comparado contra el boceto v0.9.1);
          C) datos(cajas, aviso): segundo parámetro opcional; si trae texto se muestra arriba del visor como aviso (despiece.html lo usa cuando el motor devuelve avisos de error);
          D) optimización de teléfono: Desarmar, Color por lado, Color por pieza y Perspectiva quedan tras un botón "Ajustes" (en pantalla ancha siguen a la vista, sin botón); botones de pieza en una sola
             fila que se desplaza de lado; la isométrica baja su alto máximo a 46 vh // ESTIMADO (56 vh en pantalla ancha).
          Sin otros cambios (dibujante, orden de caras, giro, zoom, pan, perspectiva, selección, API).
   v1.0 (archivo nuevo, plan de vistas v0.4, pantalla v1.7): visor de vistas simultáneas para despiece.html. Sale del boceto
     despiece-vistas-boceto_v0_9_1.html SIN cambiar su dibujo: mismo dibujante (proyección, perspectiva, encuadre fijo, orden de caras por pares,
     giro, zoom 0,6×-4×, pan, Sólido / Alambre, Color por lado, Desarmar, botones de vista, miniaturas Frente / L. Izq / L. Der / Planta).
     Lo que NO pasa del boceto (era solo del boceto): campos W, H, D, t y selectores de tapa/base/fondo, la mesa de noche de ejemplo, el botón
     de cargar .json, la validación de medidas, ULT, el panel de reglas, la tabla de cajas y el botón de tema. El visor dibuja la lista de cajas
     que recibe (despiece-espacios.js v0.3, campo `cajas`) y no copia reglas.
     Cambios respecto al boceto (a revisar):
       - Selección con VARIAS cajas a la vez (para marcar una fila de la lista de corte que junta varias piezas iguales, p. ej. los dos laterales).
         Tocar una pieza sigue seleccionando UNA; tocar otra vez la suelta.
       - Las 4 miniaturas van siempre en cuadrícula de 2×2 (antes solo en teléfono), debajo de la isométrica.
       - El módulo trae su propio estilo (clases `.vv`), con los mismos colores del boceto // ESTIMADO hasta verlos en la app.
       - Las preferencias de vista (zoom, aspecto, giro, perspectiva, Desarmar, Color por lado) se conservan entre montajes; la selección no (la lleva quien monta).
   USO (navegador): <script src="despiece-vistas.js"></script>   (solo dibujo: sin Firebase, sin librerías; no necesita el motor, solo la lista de cajas)
   API  DespieceVistas
     montar(host, op)   dibuja los controles y el visor dentro de `host`. op = { fmt(mm) → texto del número, unid() → 'mm'|'cm', sel: [ids], alSeleccionar(ids, origen) }
                        `alSeleccionar` se llama cuando la selección cambia por toque del usuario (origen 'toque'), por Esc ('esc') o porque una caja ya no existe ('datos')
     datos(cajas, aviso) recibe [{ id, rol, x, y, z, w, h, d }] en mm (origen: esquina frontal inferior izquierda; x derecha, y arriba, z atrás) y redibuja;
                        devuelve false (sin cambiar nada) si la lista no es válida (ids únicos, números finitos, w/h/d > 0)
     seleccionar(ids)   marca desde fuera (un id, una lista o null); no llama a alSeleccionar
     montado(host)      true si el visor vivo está en ese `host`
     limpiar()          quita eventos y animación (la app lo llama antes de redibujar la pantalla)
     colorPieza()       true si "Color por pieza" está encendido (preferencia de vista)
   op.color(id) → color CSS de la caja (o null) y op.alColor(on) → avisa cuando se enciende o apaga la casilla.
   Variables CSS opcionales que puede poner quien monta (en `host` o en un ancestro): --vv-alto (alto máximo de la isométrica con visor ancho) y --vv-top (separación de la isométrica fija con visor angosto).
   Todo en milímetros. Valores marcados // ESTIMADO sin medir. */
(function (root) {
  'use strict';
  const VERSION = '1.7', NS = 'http://www.w3.org/2000/svg';
  const ZMIN = .6, ZMAX = 4;
  /* preferencias de vista: sobreviven entre montajes */
  let ZOOM = 1, ASP = 'sol', PAN = [0, 0], COL = false, DES = false, COLP = false, PER = 66, VISTA = 'is'; /* zoom 0,6×-4× // ESTIMADO · aspecto sol/alm · pan en radios de la esfera · perspectiva 0-100 % (66 // ESTIMADO) */
  const CAM = { is: { yaw: 40, pitch: 28 }, fr: { yaw: 0, pitch: 0 }, li: { yaw: -90, pitch: 0 }, la: { yaw: 90, pitch: 0 }, pl: { yaw: 0, pitch: 90 } }; /* isométrica 40°/28° // ESTIMADO (solo estética) */
  const PRE = { is: { yaw: 40, pitch: 28 }, fr: { yaw: 0, pitch: 0 }, li: { yaw: -90, pitch: 0 }, la: { yaw: 90, pitch: 0 }, pl: { yaw: 0, pitch: 90 } };
  const TIT = { is: 'Isométrica', fr: 'Frente', li: 'Lateral izquierdo', la: 'Lateral derecho', pl: 'Planta' };
  const NOM = { 'lat-izq': 'Lateral izquierdo', 'lat-der': 'Lateral derecho', base: 'Base', tapa: 'Tapa', fondo: 'Fondo trasero' };
  const ROLNOM = { entrepano: 'Entrepaño', division: 'División' };
  /* estado del montaje vivo */
  let H = null, SELS = [], ARM = null, VIS = [], CAJ = [], RAF = 0, OFF = [], COLF = null, MI = null, RW = window, PW = null, PR = null, PT = 0, PMO = null, PCB = null; /* RW: ventana que repinta; PW/PR/PT/PMO/PCB: ventana aparte, el visor que lleva, su vigilante, observador de tema y aviso al cerrar */ /* MI: host de la isométrica pequeña (mini) */ /* COLF: función id → color de la pieza, o null con "Color por pieza" apagado */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const esSel = id => SELS.indexOf(id) >= 0;
  const nom = b => { if (NOM[b.id]) return NOM[b.id]; const r = ROLNOM[b.rol] || b.rol, m = /(\d+)(?:@(\d+))?$/.exec(b.id); return r + (m ? ' ' + m[1] + (m[2] ? ' (col ' + m[2] + ')' : '') : ' (' + b.id + ')'); };
  const setZ = z => { ZOOM = Math.min(ZMAX, Math.max(ZMIN, z)); if (H) H.zv.textContent = ZOOM.toFixed(1).replace('.', ',') + '×'; };
  const isoSvg = () => H && H.is.querySelector('svg');

  /* Zoom centrado en (cx,cy) de pantalla; sin punto, en el centro de la vista. La esfera de encuadre se muestra con medio lado 1/Z y margen 12 % (total 2,24/Z, en radios) */
  function zoomEn(z, cx, cy) {
    const z0 = ZOOM; setZ(z);
    let g = 0, gy = 0; /* v1.6: ya no se reinicia el encuadre con zoom ≤ 1× */ const sv = isoSvg();
    if (cx != null && sv) {
      const r = sv.getBoundingClientRect(), sd = Math.min(r.width, r.height) || 1; /* el dibujo es cuadrado y va centrado en su caja */
      g = 2.24 * ((cx - r.left - (r.width - sd) / 2) / sd) - 1.12; gy = 2.24 * ((cy - r.top - (r.height - sd) / 2) / sd) - 1.12;
    }
    const k = 1 / z0 - 1 / ZOOM, lim = Math.abs(1 - 1 / ZOOM); /* v1.6: |1 − 1/zoom| sirve para acercar (la vista queda dentro de la esfera) y para alejar (la esfera queda dentro de la vista) */
    PAN = [Math.max(-lim, Math.min(lim, PAN[0] + g * k)), Math.max(-lim, Math.min(lim, PAN[1] - gy * k))];
  }
  /* Pan: desplaza el encuadre (dx, dy en píxeles de pantalla); v1.6: con zoom ≠ 1×. Un píxel = 2,24/(zoom × lado) radios de la esfera de encuadre */
  function panPx(dx, dy) {
    const sv = isoSvg(); if (!sv) return; /* v1.6: también entre 0,6× y 1× (el límite vale 0 justo en 1×) */
    const r = sv.getBoundingClientRect(), sd = Math.min(r.width, r.height) || 1, k = 2.24 / (ZOOM * sd), lim = Math.abs(1 - 1 / ZOOM), cl = v => Math.max(-lim, Math.min(lim, v));
    PAN = [cl(PAN[0] - dx * k), cl(PAN[1] + dy * k)];
  }

  /* Desarmado: solo desplaza lo que se dibuja, no cambia la lista */
  function desarmar(c, p) {
    const e = Math.max(p.W, p.H, p.D) * .18;
    return c.map(b => { const o = { ...b };
      if (b.id === 'lat-izq') o.x -= e; if (b.id === 'lat-der') o.x += e;
      if (b.id === 'base') o.y -= e; if (b.id === 'tapa') o.y += e; if (b.id === 'fondo') o.z += e; return o; });
  }
  /* Color por lado: la cara de una caja es exterior si queda en el límite del mueble ARMADO; devuelve fr/at/iz/de/pl/ba o null */
  function armado(c) { return { m: new Map(c.map(b => [b.id, b])), X0: Math.min(...c.map(b => b.x)), X1: Math.max(...c.map(b => b.x + b.w)), Y0: Math.min(...c.map(b => b.y)), Y1: Math.max(...c.map(b => b.y + b.h)), Z0: Math.min(...c.map(b => b.z)), Z1: Math.max(...c.map(b => b.z + b.d)) }; }
  function lado(b, n) {
    if (!COL || !ARM) return null; const a = ARM.m.get(b.id); if (!a) return null;
    const E = 1e-6, ig = (u, v) => Math.abs(u - v) < E;
    if (n[2] < 0) return ig(a.z, ARM.Z0) ? 'fr' : null; if (n[2] > 0) return ig(a.z + a.d, ARM.Z1) ? 'at' : null;
    if (n[0] < 0) return ig(a.x, ARM.X0) ? 'iz' : null; if (n[0] > 0) return ig(a.x + a.w, ARM.X1) ? 'de' : null;
    if (n[1] > 0) return ig(a.y + a.h, ARM.Y1) ? 'pl' : null; return ig(a.y, ARM.Y0) ? 'ba' : null;
  }

  /* ---- Un solo dibujante: proyección con giro (yaw) y altura (pitch); perspectiva solo en la vista principal ---- */
  const el = (n, a, p) => { const e = (p ? p.ownerDocument : document).createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); p && p.appendChild(e); return e; };
  function rot(c) {
    const y = c.yaw * Math.PI / 180, p = c.pitch * Math.PI / 180, cy = Math.cos(y), sy = Math.sin(y), cp = Math.cos(p), sp = Math.sin(p);
    return (x, yy, z) => { const u = x * cy + z * sy, w = -x * sy + z * cy; return [u, yy * cp + w * sp, w * cp - yy * sp]; }; /* [u, v(arriba), profundidad(lejos=+)] */
  }
  function vista(host, cam, list, hit, fijo, kper, zoom, asp, pan) {
    const Z = fijo ? (zoom || 1) : 1, PN = fijo && pan ? pan : [0, 0], alm = !!fijo && asp === 'alm', R = rot(cam), kk = fijo && kper > 0 ? kper : 0; /* kk = 1/(distancia de cámara en radios); 0 = ortogonal */
    const X0 = Math.min(...list.map(b => b.x)), X1 = Math.max(...list.map(b => b.x + b.w)), Y0 = Math.min(...list.map(b => b.y)), Y1 = Math.max(...list.map(b => b.y + b.h)),
      Z0 = Math.min(...list.map(b => b.z)), Z1 = Math.max(...list.map(b => b.z + b.d)), cx = (X0 + X1) / 2, cy = (Y0 + Y1) / 2, cz = (Z0 + Z1) / 2, r = Math.hypot(X1 - X0, Y1 - Y0, Z1 - Z0) / 2, L = kk ? r / kk : 0;
    const Pj = (x, y, z) => { const a = R(x - cx, y - cy, z - cz); if (!kk) return a; const s = 1 / (1 + kk * a[2] / r); return [a[0] * s, a[1] * s, a[2]]; };
    const HS = SELS.length > 0,
      cpz = (id, k) => { const c = COLF && (!HS || (k === 'f' && esSel(id))) ? COLF(id) : null; return c ? { style: k === 'f' ? 'fill:' + c : 'stroke:' + c + ';stroke-opacity:1' } : {}; }; /* color por pieza: con selección activa solo la seleccionada lo conserva (las demás se atenúan) */
    let F = [];
    list.forEach(b => { const x0 = b.x, x1 = b.x + b.w, y0 = b.y, y1 = b.y + b.h, z0 = b.z, z1 = b.z + b.d,
      C = [[[0, 0, -1], [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]]], [[0, 0, 1], [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]],
        [[-1, 0, 0], [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]]], [[1, 0, 0], [[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]]],
        [[0, -1, 0], [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]]], [[0, 1, 0], [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]]]];
      C.forEach(([n, V]) => { const nc = R(...n); let ve; /* ve: la cara mira a la cámara */
        if (!kk) ve = nc[2] <= -1e-6; else { const a = R(V[0][0] - cx, V[0][1] - cy, V[0][2] - cz); ve = (-a[0] * nc[0] - a[1] * nc[1] + (-L - a[2]) * nc[2]) > 1e-6; }
        if (!ve && !alm) return; /* cara de espaldas o de canto: no se dibuja (en Alambre sí) */
        const P = V.map(q => Pj(...q)); F.push({ b, n, P, W: V, d: P.reduce((s, q) => s + q[2], 0) / 4 }); }); });
    F = alm ? F.sort((a, b) => b.d - a.d) : orden(F); /* lejos primero */
    if (alm && HS) F = [...F.filter(f => !esSel(f.b.id)), ...F.filter(f => esSel(f.b.id))]; /* las piezas seleccionadas al final */
    let u0, v1, m, AN, AL;
    if (fijo) { /* encuadre fijo: esfera que envuelve la lista, independiente del giro */
      const Rr = r / Math.sqrt(1 - kk * kk); /* radio de la esfera vista desde la cámara (con kk=0 = r) */
      u0 = (PN[0] - 1 / Z) * Rr; v1 = (PN[1] + 1 / Z) * Rr; m = 2 * Rr * .06 / Z; AN = AL = 2 * Rr / Z; /* zoom: se muestra la parte central de la esfera */
    } else {
      const U = F.flatMap(f => f.P.map(q => q[0])), V = F.flatMap(f => f.P.map(q => q[1])),
        mu = Math.min(...U), Mu = Math.max(...U), mv = Math.min(...V), Mv = Math.max(...V);
      u0 = mu; v1 = Mv; m = Math.max(Mu - mu, Mv - mv) * .06; AN = Mu - mu; AL = Mv - mv;
    }
    host.textContent = '';
    const s = el('svg', { viewBox: `0 0 ${AN + 2 * m} ${AL + 2 * m}`, role: 'img' }, host),
      pt = f => f.P.map(q => (q[0] - u0 + m) + ',' + (v1 - q[1] + m)).join(' '),
      bd = f => { const ld = lado(f.b, f.n); if (ld && !esSel(f.b.id)) el('polygon', { class: 'lado l-' + ld + (HS ? ' dim' : ''), points: pt(f) }, s); }; /* trazo de color: no va en la pieza seleccionada (dorado) */
    F.forEach(f => { const id = f.b.id;
      if (alm) { el('polygon', Object.assign({ class: 'alm' + (esSel(id) ? ' sel' : (HS ? ' dim' : '')), points: pt(f), 'data-id': id }, cpz(id, 'a')), s); bd(f); return; }
      el('polygon', Object.assign({ class: 'r-' + f.b.rol + (HS && !esSel(id) ? ' dim' : ''), points: pt(f), 'data-id': id }, cpz(id, 'f')), s);
      if (!HS || esSel(id)) { if (f.n[1] > 0) el('polygon', { class: 'luz', points: pt(f) }, s); else if (f.n[0]) el('polygon', { class: 'sombra', points: pt(f) }, s); }
      bd(f);
      if (hit) el('polygon', { class: 'hit', points: pt(f), 'data-id': id }, s); });
    F.filter(f => esSel(f.b.id)).forEach(f => el('polygon', { class: 'selo', points: pt(f) }, s));
  }
  /* ---- Orden de caras (lejos primero): por pares con las caras que se tapan en pantalla ---- */
  const EPS = 1e-3;
  function solapa(A, B) { /* SAT entre dos cuadriláteros convexos en pantalla; solo borde compartido no cuenta */
    for (const Q of [A, B]) for (let i = 0; i < 4; i++) { const p = Q[i], q = Q[(i + 1) % 4], ax = p[1] - q[1], ay = q[0] - p[0], L = Math.hypot(ax, ay); if (L < 1e-9) continue;
      const pr = T => { let lo = 1e9, hi = -1e9; T.forEach(r => { const w = (r[0] * ax + r[1] * ay) / L; lo = Math.min(lo, w); hi = Math.max(hi, w); }); return [lo, hi]; }, a = pr(A), b = pr(B);
      if (a[1] <= b[0] + EPS || b[1] <= a[0] + EPS) return false; }
    return true;
  }
  function orden(F) {
    const n = F.length, sig = F.map(() => new Set()), pre = F.map(() => 0),
      lado = (f, q) => { const p = f.W[0]; return (q[0] - p[0]) * f.n[0] + (q[1] - p[1]) * f.n[1] + (q[2] - p[2]) * f.n[2]; },
      delante = (A, B) => A.W.every(q => lado(B, q) >= -EPS) || B.W.every(q => lado(A, q) <= EPS); /* A tapa a B */
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      if (!solapa(F[i].P, F[j].P)) continue;
      const ai = delante(F[i], F[j]), aj = delante(F[j], F[i]); let a, b; /* a se dibuja antes que b */
      if (ai && !aj) { a = j; b = i; } else if (aj && !ai) { a = i; b = j; } else if (F[i].d >= F[j].d) { a = i; b = j; } else { a = j; b = i; }
      if (!sig[a].has(b)) { sig[a].add(b); pre[b]++; } }
    const out = [], hecho = new Array(n).fill(false);
    for (let k = 0; k < n; k++) { let m = -1;
      for (let i = 0; i < n; i++) if (!hecho[i] && pre[i] === 0 && (m < 0 || F[i].d > F[m].d)) m = i;
      if (m < 0) for (let i = 0; i < n; i++) if (!hecho[i] && (m < 0 || F[i].d > F[m].d)) m = i; /* ciclo: respaldo por distancia */
      hecho[m] = true; out.push(F[m]); sig[m].forEach(x => pre[x]--); }
    return out;
  }

  /* ---- Pantalla ---- */
  const kPer = () => PER / 100 * .5; /* 100 % = cámara a 2 radios // ESTIMADO */
  const kEf = () => VISTA && VISTA !== 'is' ? 0 : kPer(); /* frente, laterales y planta: ortogonales */
  const angTxt = () => 'giro ' + Math.round(((CAM.is.yaw % 360) + 360) % 360) + '° · altura ' + Math.round(CAM.is.pitch) + '°';
  const cb = (ids, o) => { if (H && H.op.alSeleccionar) H.op.alSeleccionar(ids.slice(), o); };
  const sel = id => { SELS = (SELS.length === 1 && SELS[0] === id) ? [] : [id]; dibuja(); cb(SELS, 'toque'); };
  function medidasDe(c) { const mx = (k, l) => Math.max(...c.map(b => b[k] + b[l])), mn = k => Math.min(...c.map(b => b[k])), L = c.find(b => b.id === 'lat-izq') || c[0];
    return { W: mx('x', 'w') - mn('x'), H: mx('y', 'h') - mn('y'), D: mx('z', 'd') - mn('z'), t: L.w }; }
  const cajasOk = c => Array.isArray(c) && c.length > 0 && c.every(b => b && typeof b.id === 'string' && typeof b.rol === 'string' && ['x', 'y', 'z', 'w', 'h', 'd'].every(k => isFinite(b[k])) && b.w > 0 && b.h > 0 && b.d > 0) && new Set(c.map(b => b.id)).size === c.length;
  function rotulo() { if (!H) return; H.tit.textContent = TIT[VISTA || 'is']; H.host.querySelectorAll('[data-v]').forEach(b => b.classList.toggle('on', b.dataset.v === VISTA)); }
  function pintaMini() { if (MI && MI.isConnected && VIS.length && MI.getClientRects().length) vista(MI, CAM.is, VIS, false, true, kEf(), ZOOM, ASP, PAN); }
  function dibuja() {
    if (!H || !CAJ.length) return;
    const c = CAJ, p = medidasDe(c), f = H.op.fmt || (v => String(Math.round(v * 100) / 100)), u = H.op.unid ? H.op.unid() : 'mm';
    COLF = COLP && H.op.color ? H.op.color : null;
    const v = DES ? desarmar(c, p) : c; VIS = v; ARM = armado(c); H.ley.hidden = !COL;
    vista(H.is, CAM.is, v, false, true, kEf(), ZOOM, ASP, PAN); pintaMini(); rotulo();
    vista(H.fr, CAM.fr, v, true); vista(H.li, CAM.li, v, true); vista(H.la, CAM.la, v, true); vista(H.pl, CAM.pl, v, true);
    H.c_is.textContent = f(p.W) + '×' + f(p.H) + '×' + f(p.D) + ' ' + u + ' · ' + angTxt();
    H.c_fr.textContent = f(p.W) + '×' + f(p.H); H.c_li.textContent = f(p.D) + '×' + f(p.H); H.c_la.textContent = f(p.D) + '×' + f(p.H); H.c_pl.textContent = f(p.W) + '×' + f(p.D);
    H.chips.innerHTML = c.map(b => '<button type="button" class="b' + (esSel(b.id) ? ' on' : '') + '" data-id="' + esc(b.id) + '">' + esc(nom(b)) + '</button>').join('');
    const b = SELS.length === 1 ? c.find(q => q.id === SELS[0]) : null;
    if (b) { const a = [b.w, b.h, b.d].sort((x, y) => y - x); H.info.textContent = nom(b) + ' · corte ' + f(a[0]) + ' × ' + f(a[1]) + ' ' + u + ' · grosor ' + f(a[2]); }
    else H.info.textContent = SELS.length > 1 ? SELS.length + ' piezas seleccionadas' : 'Toca una pieza en cualquier vista o en los botones.';
  }
  const colorPieza = () => COLP;
  function redib() { if (RAF) return; RW = (PW && !PW.closed) ? PW : window; RAF = RW.requestAnimationFrame(() => { RAF = 0; if (!H || !CAJ.length) return; vista(H.is, CAM.is, VIS, false, true, kEf(), ZOOM, ASP, PAN); pintaMini(); H.c_is.textContent = H.c_is.textContent.split(' · ')[0] + ' · ' + angTxt(); }); }

  const CSS = '.vv{--neutro:#85827b;--c-fr:#4c8dff;--c-iz:#3ecf6e;--c-de:#f472b6;--c-at:#a78bfa;--c-pl:#22d3ee;--c-ba:#94a3b8}' +
    ':root[data-tema="light"] .vv{--neutro:#b9b4a8;--c-fr:#1d4ed8;--c-iz:#15803d;--c-de:#be185d;--c-at:#6d28d9;--c-pl:#0e7490;--c-ba:#475569}' +
    '.vv-root{container-type:inline-size;container-name:vv}' + /* v1.7: el visor se adapta a SU ancho */
    '.vv-aj .chk{min-height:40px}' +
    '.vv-ic{width:44px;min-width:44px;height:44px;min-height:44px;padding:0;display:inline-flex;align-items:center;justify-content:center;border-radius:8px;flex:none}.vv-ic svg{width:24px;height:24px;display:block}' +
    '.vv-ic[data-asp].on,.vv-ic[data-v].on,.vv-ajbtn.on{border-color:var(--gold);background:var(--gold-bg);color:var(--gold)}' +
    '.vv-av{font-size:.85rem;color:var(--err,#d4574a);border-left:3px solid currentColor;padding-left:8px;margin-bottom:8px}.vv-av[hidden]{display:none}' +
    /* v1.7 · estructura: bloque (barra + isométrica) y riel (miniaturas + botones de pieza). Base = visor angosto: el bloque queda fijo arriba */
    '.vv-main{display:block}' +
    '.vv-stage{position:sticky;top:var(--vv-top,0px);z-index:3;background:var(--bg);padding:4px 0 6px;border-bottom:1px solid var(--brd)}' +
    '.vv-tool{display:flex;flex-wrap:nowrap;gap:6px;align-items:center;overflow-x:auto;padding-bottom:4px;scrollbar-width:none}.vv-tool::-webkit-scrollbar{display:none}' +
    '.vv-sep{flex:none;width:1px;height:28px;background:var(--brd);margin:0 2px}' +
    '.vv-aj{display:none;position:absolute;top:52px;right:0;z-index:6;min-width:230px;flex-direction:column;gap:2px;background:var(--surf,#151517);border:1px solid var(--brd);border-radius:10px;padding:8px 12px;box-shadow:0 6px 18px rgba(0,0,0,.35)}.vv-aj.open{display:flex}' +
    '.vv-alt{touch-action:manipulation;-webkit-touch-callout:none;user-select:none;-webkit-user-select:none}' + /* v1.6: ▲ ▼ sin zoom por doble toque ni menú de mantener presionado */
    '.vv-zv{flex:none;font:500 .85rem var(--M);color:var(--muted);min-width:3.4em;text-align:center}' +
    '.vv-per{display:flex;align-items:center;gap:8px;font-size:.78rem;color:var(--muted)}.vv-per input{width:120px;min-height:0;padding:0;border:0;background:none;accent-color:var(--gold)}' +
    '.vv-ley{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:.78rem;color:var(--muted);margin:4px 0 6px}.vv-ley[hidden]{display:none}' +
    '.vv-ley i{display:inline-block;width:16px;height:0;border-top:3px solid;vertical-align:middle;margin-right:5px}' +
    '.k-fr{border-color:var(--c-fr)}.k-iz{border-color:var(--c-iz)}.k-de{border-color:var(--c-de)}.k-at{border-color:var(--c-at)}.k-pl{border-color:var(--c-pl)}.k-ba{border-color:var(--c-ba)}' +
    '.vv-is{touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none}.vv-is:active{cursor:grabbing}' +
    '.vv-is svg{width:100%;height:auto;display:block;max-height:360px;max-height:min(40vh,100cqw)}' + /* angosto: 40 % del alto de pantalla o el ancho del visor // ESTIMADO (la primera línea es el respaldo sin container queries) */
    '.vv-cap{font-size:.78rem;color:var(--muted);margin-top:4px;display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap}.vv-cap b{color:var(--gold);font-weight:500}' +
    '.vv-mini{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:10px}.vv-mini figure{border:1px solid var(--brd);border-radius:10px;padding:4px;margin:0}' +
    '.vv-mini .vv-cap{display:block;font-size:.68rem;line-height:1.25}.vv-mini .vv-cap span{display:block}' +
    '.vv-v{aspect-ratio:1}.vv-v svg{width:100%;height:100%;display:block}' +
    '.vv-chips{display:flex;flex-wrap:nowrap;overflow-x:auto;gap:6px;margin-top:10px;padding-bottom:4px}.vv-chips .b{flex:none;min-height:36px;padding:0 10px;font-size:.82rem}' +
    '@media(pointer:coarse){.vv-chips .b{min-height:44px}}' + /* v1.7: botones de pieza táctiles de 44 px */
    '.vv-info{font-size:.82rem;color:var(--muted);margin-top:4px}.vv-msg{font-size:.85rem;color:var(--err,#d4574a);margin-top:8px}' +
    /* v1.7 · visor ancho (520 px o más // ESTIMADO): isométrica a la izquierda y riel de 190 px a la derecha */
    '@container vv (min-width:520px){' +
    '.vv-main{display:grid;grid-template-columns:minmax(0,1fr) 190px;gap:12px;align-items:start}' +
    '.vv-stage{position:relative;top:auto;z-index:auto;background:none;border:0;padding:0}' +
    '.vv-tool{flex-wrap:wrap;overflow:visible;padding-bottom:6px}' +
    '.vv-is svg{max-height:var(--vv-alto,min(62vh,720px))}' +
    '.vv-info{margin-top:8px}' +
    '.vv-rail{display:flex;flex-direction:column;gap:10px;max-height:calc(var(--vv-alto,min(62vh,720px)) + 34px);overflow-y:auto;padding-right:2px}' +
    '.vv-mini{grid-template-columns:repeat(2,1fr);gap:8px;margin-top:0}' +
    '.vv-chips{flex-direction:column;flex-wrap:nowrap;overflow:visible;margin-top:0;padding-bottom:0}.vv-chips .b{width:100%;text-align:left}' +
    '}' +
    '.vv svg polygon{fill:var(--neutro);stroke:var(--txt);stroke-opacity:.5;stroke-width:1;vector-effect:non-scaling-stroke;cursor:pointer}' +
    '.vv .r-lateral,.vv .r-entrepano,.vv .r-division,.vv .r-tapa{fill:var(--wood2)}.vv .r-base{fill:var(--wood)}.vv .r-fondo{fill:color-mix(in srgb,var(--wood) 55%,var(--bg))}' +
    '.vv svg polygon.dim{fill:var(--surf-light);fill-opacity:1;stroke-opacity:.25}' +
    '.vv svg polygon.luz{fill:#fff;fill-opacity:.16;stroke:none;pointer-events:none}.vv svg polygon.sombra{fill:#000;fill-opacity:.28;stroke:none;pointer-events:none}' +
    '.vv svg polygon.selo{fill:none;stroke:var(--gold);stroke-opacity:1;stroke-width:2.5px;pointer-events:none}' +
    '.vv svg polygon.alm{fill:transparent;stroke:var(--txt);stroke-opacity:.7}.vv svg polygon.alm.dim{stroke-opacity:.2}' +
    '.vv svg polygon.alm.sel{fill:var(--gold);fill-opacity:.22;stroke:var(--gold);stroke-opacity:1;stroke-width:1.5px;pointer-events:stroke}' +
    '.vv svg polygon.hit{fill:none;stroke:transparent;stroke-width:16px;pointer-events:stroke}' +
    '.vv svg polygon.lado{fill:none;stroke-opacity:1;stroke-width:2.2px;stroke-linejoin:round;pointer-events:none}.vv svg polygon.lado.dim{fill:none;stroke-opacity:.3}' +
    '.vv-mini svg polygon.lado{stroke-width:1.6px}' +
    '.vv svg polygon.l-fr{stroke:var(--c-fr)}.vv svg polygon.l-iz{stroke:var(--c-iz)}.vv svg polygon.l-de{stroke:var(--c-de)}.vv svg polygon.l-at{stroke:var(--c-at)}.vv svg polygon.l-pl{stroke:var(--c-pl)}.vv svg polygon.l-ba{stroke:var(--c-ba)}';
  const inyectaCss = () => { if (document.getElementById('vv-css')) return; const s = document.createElement('style'); s.id = 'vv-css'; s.textContent = CSS; document.head.appendChild(s); };
  /* ---- Íconos propios (cubo isométrico 24×24; la cara resaltada es la que se mira) ---- */
  const CU = { top: '12,3 20,7.5 12,12 4,7.5', izq: '4,7.5 12,12 12,21 4,16.5', der: '12,12 20,7.5 20,16.5 12,21' };
  const cubo = (o) => ['top', 'izq', 'der'].map(k => '<polygon points="' + CU[k] + '"' + (o[k] ? ' fill="currentColor" fill-opacity="' + o[k] + '"' : '') + '/>').join('');
  /* v1.2 · caja con proporciones de mueble (frente ancho 12, lado angosto 6, alto 9); la cara que se mira va en ámbar */
  const CJ = { top: '3,7 15,13 21,10 9,4', fr: '3,7 15,13 15,22 3,16', la: '15,13 21,10 21,19 15,22' };
  const AMB = 'var(--gold,#c9a24b)';
  const caja = cara => ['top', 'fr', 'la'].map(k => '<polygon points="' + CJ[k] + '"' + (k === cara ? ' style="fill:' + AMB + ';fill-opacity:.9"' : '') + '/>').join('');
  const SV = c => '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">' + c + '</svg>';
  const lupa = m => SV('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/><path d="M7.5 10.5h6' + (m ? '' : 'M10.5 7.5v6') + '"/>');
  const ICO = {
    fr: SV(caja('fr')), la: SV(caja('la')), li: SV('<g transform="translate(24 0) scale(-1 1)">' + caja('la') + '</g>'), pl: SV(caja('top')),
    is: SV('<g transform="translate(12 12) scale(.6) translate(-12 -12)">' + cubo({ top: .3, izq: .15, der: .22 }) + '</g><path d="M20.6 9.6A9.2 9.2 0 1 0 21.2 14"/><path d="M21 4.6v5h-5"/>'),
    sol: SV(cubo({ top: .75, izq: .35, der: .55 })),
    alm: SV('<polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5"/><path d="M12 12L4 7.5M12 12L20 7.5M12 12L12 21"/><path d="M12 12L12 3M12 12L4 16.5M12 12L20 16.5" stroke-dasharray="1.6 2.2"/>'),
    menos: lupa(true), mas: lupa(false),
    sube: SV('<path d="M5 15l7-7 7 7"/>'), baja: SV('<path d="M5 9l7 7 7-7"/>'), /* v1.6: ▲ ▼ de altura de cámara */
    aj: SV('<path d="M4 7h16M4 12h16M4 17h16"/><circle cx="9" cy="7" r="2" fill="var(--surf-light,#222)"/><circle cx="15" cy="12" r="2" fill="var(--surf-light,#222)"/><circle cx="8" cy="17" r="2" fill="var(--surf-light,#222)"/>')
  };
  const BI = (att, ico, tit) => '<button class="b vv-ic" type="button" ' + att + ' title="' + tit + '" aria-label="' + tit + '">' + ICO[ico] + '</button>';
  const SEP = '<span class="vv-sep" aria-hidden="true"></span>';
  const HTML = '<div class="vv vv-root">' +
    '<p class="vv-av" data-vv="av" role="alert" hidden></p>' +
    '<div class="vv-main"><div class="vv-stage">' +
    '<div class="vv-tool">' + BI('data-v="fr"', 'fr', 'Frente') + BI('data-v="li"', 'li', 'Lateral izquierdo') + BI('data-v="la"', 'la', 'Lateral derecho') + BI('data-v="pl"', 'pl', 'Planta') + BI('data-v="is"', 'is', 'Restablecer vista (isométrica)') + SEP +
    BI('data-h="+"', 'sube', 'Subir la cámara (mantén para repetir)').replace('vv-ic', 'vv-ic vv-alt') + BI('data-h="-"', 'baja', 'Bajar la cámara (mantén para repetir)').replace('vv-ic', 'vv-ic vv-alt') + SEP +
    BI('data-asp="sol"', 'sol', 'Sólido') + BI('data-asp="alm"', 'alm', 'Alambre') + SEP +
    BI('data-z="-"', 'menos', 'Alejar') + '<span class="vv-zv" data-vv="zv">1,0×</span>' + BI('data-z="+"', 'mas', 'Acercar') + SEP +
    BI('data-vv="ajb" aria-expanded="false"', 'aj', 'Ajustes').replace('vv-ic', 'vv-ic vv-ajbtn') + '</div>' +
    '<div class="vv-aj" data-vv="aj"><label class="chk"><input type="checkbox" class="al-chk" data-vv="des">Desarmar</label><label class="chk"><input type="checkbox" class="al-chk" data-vv="col">Color por lado</label><label class="chk" data-vv="colpl"><input type="checkbox" class="al-chk" data-vv="colp">Color por pieza</label><label class="vv-per">Perspectiva <span data-vv="perv"></span> %<input type="range" data-vv="per" min="0" max="100" step="1"></label></div>' +
    '<div class="vv-ley" data-vv="ley" hidden><span><i class="k-fr"></i>Frente</span><span><i class="k-iz"></i>L. Izq</span><span><i class="k-de"></i>L. Der</span><span><i class="k-at"></i>Atrás</span><span><i class="k-pl"></i>Planta</span><span><i class="k-ba"></i>Base</span></div>' +
    '<div class="vv-is" data-vv="is"></div><div class="vv-cap"><span><b data-vv="tit">Isométrica</b> · arrastra para girar</span><span data-vv="c_is"></span></div>' +
    '<p class="vv-info" data-vv="info"></p></div>' +
    '<div class="vv-rail"><div class="vv-mini">' + [['fr', 'Frente'], ['li', 'L. Izq'], ['la', 'L. Der'], ['pl', 'Planta']].map(a => '<figure><div class="vv-v" data-vv="' + a[0] + '"></div><div class="vv-cap"><b>' + a[1] + '</b><span data-vv="c_' + a[0] + '"></span></div></figure>').join('') + '</div>' +
    '<div class="vv-chips" data-vv="chips"></div></div></div>' +
    '<p class="vv-msg" data-vv="msg" role="alert" hidden></p></div>';

  function limpiar() {
    OFF.forEach(f => f()); OFF = []; if (RAF) { try { RW.cancelAnimationFrame(RAF); } catch (e) { } RAF = 0; } RW = window; H = null;
  }
  function montar(host, op) {
    limpiar(); inyectaCss(); host.innerHTML = HTML;
    const g = k => host.querySelector('[data-vv="' + k + '"]');
    H = { host, op: op || {}, is: g('is'), fr: g('fr'), li: g('li'), la: g('la'), pl: g('pl'), zv: g('zv'), tit: g('tit'), ley: g('ley'), chips: g('chips'), info: g('info'), msg: g('msg'), av: g('av'),
      c_is: g('c_is'), c_fr: g('c_fr'), c_li: g('c_li'), c_la: g('c_la'), c_pl: g('c_pl') };
    SELS = Array.isArray(op && op.sel) ? op.sel.slice() : [];
    const des = g('des'), col = g('col'), colp = g('colp'), per = g('per'), perv = g('perv'), aj = g('aj'), ajb = g('ajb');
    des.checked = DES; col.checked = COL; colp.checked = COLP && !!H.op.color; per.value = PER; perv.textContent = PER; setZ(ZOOM);
    if (!H.op.color) g('colpl').hidden = true;
    host.querySelectorAll('[data-asp]').forEach(b => b.classList.toggle('on', b.dataset.asp === ASP));
    const cierraAj = () => { aj.classList.remove('open'); ajb.classList.remove('on'); ajb.setAttribute('aria-expanded', 'false'); };
    host.firstElementChild.addEventListener('click', e => { /* en el visor mismo (no en `host`) para que siga funcionando en la ventana aparte */
      if (aj.classList.contains('open') && !e.target.closest('.vv-aj') && !e.target.closest('[data-vv="ajb"]')) cierraAj(); /* v1.7: el desplegable de Ajustes se cierra al tocar fuera */
      const a = e.target.closest('[data-asp]'); if (a) { ASP = a.dataset.asp; host.querySelectorAll('[data-asp]').forEach(x => x.classList.toggle('on', x === a)); dibuja(); return; }
      if (e.target.closest('[data-vv="ajb"]')) { const o = aj.classList.toggle('open'); ajb.classList.toggle('on', o); ajb.setAttribute('aria-expanded', o); return; }
      const hb = e.target.closest('[data-h]'); if (hb) { if (e.detail === 0) alt(hb.dataset.h === '+' ? 10 : -10); return; } /* v1.6: con ratón o dedo ya actuó pointerdown; el clic sin ratón (teclado) da un paso */
      const z = e.target.closest('[data-z]'); if (z) { zoomEn(z.dataset.z === '+' ? ZOOM * 1.25 : ZOOM / 1.25); dibuja(); return; }
      const v = e.target.closest('[data-v]'); if (v) { VISTA = v.dataset.v; if (VISTA === 'is') { setZ(1); PAN = [0, 0]; } CAM.is.yaw = PRE[VISTA].yaw; CAM.is.pitch = PRE[VISTA].pitch; dibuja(); return; }
      if (e.target.closest('.vv-is')) return; /* en la isométrica la selección va por el puntero */
      const d = e.target.closest('[data-id]'); if (d) sel(d.dataset.id);
    });
    des.addEventListener('input', () => { DES = des.checked; dibuja(); });
    col.addEventListener('input', () => { COL = col.checked; dibuja(); });
    colp.addEventListener('input', () => { COLP = colp.checked; dibuja(); if (H.op.alColor) H.op.alColor(COLP); });
    per.addEventListener('input', () => { PER = +per.value; perv.textContent = PER; dibuja(); });
    /* v1.6 · ▲ ▼: altura de la cámara de 10° en 10° (0°-90°); mantener presionado repite. Sale de la cara elegida a la vista libre */
    function alt(dp) { if (!H) return; if (VISTA) { VISTA = null; rotulo(); } CAM.is.pitch = Math.min(90, Math.max(0, CAM.is.pitch + dp)); redib(); }
    host.querySelectorAll('[data-h]').forEach(b => { let t1 = 0, t2 = 0; const dp = b.dataset.h === '+' ? 10 : -10, W = () => b.ownerDocument.defaultView || window,
      para = () => { if (t1) { W().clearTimeout(t1); t1 = 0; } if (t2) { W().clearInterval(t2); t2 = 0; } };
      b.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button > 0) return; para(); alt(dp); t1 = W().setTimeout(() => { t1 = 0; t2 = W().setInterval(() => alt(dp), 90); }, 400); }); /* 400 ms y 90 ms // ESTIMADO */
      ['pointerup', 'pointercancel', 'pointerleave', 'lostpointercapture', 'blur'].forEach(n => b.addEventListener(n, para));
      b.addEventListener('contextmenu', e => e.preventDefault()); OFF.push(para); });
    /* Giro: arrastre en la isométrica; un toque sin mover (menos de 5 px) selecciona la pieza. Dos dedos: zoom (pellizco) y desplazamiento. Rueda: zoom. Botón central del mouse: desplazamiento */
    const h = H.is, P = new Map(); let d = null, pz = null, pn = null; /* pn: arrastre de desplazamiento con el botón central */
    h.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse' && e.button === 1) { e.preventDefault(); pn = { id: e.pointerId, x: e.clientX, y: e.clientY }; return; }
      if (e.pointerType === 'mouse' && e.button > 0) return;
      if (e.isPrimary) { P.clear(); pz = null; d = null; } /* gesto nuevo: se descarta cualquier puntero que haya quedado pegado */
      try { h.setPointerCapture(e.pointerId); } catch (_) { } /* el soltar/cancelar llega siempre al visor aunque se redibuje el SVG */
      P.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (P.size === 1) d = { x: e.clientX, y: e.clientY, mov: false };
      else if (P.size === 2) { const [a, b] = [...P.values()]; pz = { dist: Math.hypot(a.x - b.x, a.y - b.y) || 1, z: ZOOM, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; d = null; } /* pellizco: no gira ni selecciona */
    });
    const mueve = e => {
      if (pn && e.pointerId === pn.id) { panPx(e.clientX - pn.x, e.clientY - pn.y); pn.x = e.clientX; pn.y = e.clientY; redib(); return; }
      if (!P.has(e.pointerId)) return; P.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (P.size >= 2) { if (pz) { const [a, b] = [...P.values()], mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2; panPx(mx - pz.mx, my - pz.my); pz.mx = mx; pz.my = my; zoomEn(pz.z * Math.hypot(a.x - b.x, a.y - b.y) / pz.dist, mx, my); redib(); } return; } /* primero se traslada con el punto medio y luego se hace zoom sobre él */
      if (!d) return; const dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (!d.mov && Math.hypot(dx, dy) < 5) return; d.mov = true; if (VISTA) { VISTA = null; rotulo(); }
      CAM.is.yaw -= dx * .5; if (e.pointerType !== 'touch') CAM.is.pitch = Math.min(90, Math.max(0, CAM.is.pitch + dy * .5)); /* con el dedo la vertical no cambia la altura (para eso están ▲ ▼) */ /* v1.6: límites de altura 0°-90° (antes 5°-85°) */
      d.x = e.clientX; d.y = e.clientY; redib();
    };
    const fin = e => {
      if (pn && e.pointerId === pn.id) { pn = null; return; } if (!P.has(e.pointerId)) return; P.delete(e.pointerId); if (P.size < 2) pz = null;
      if (P.size === 0 && d) { if (!d.mov && e.type === 'pointerup') { const q = h.ownerDocument.elementFromPoint(e.clientX, e.clientY), t = q && q.closest('[data-id]'); if (t && h.contains(t)) sel(t.dataset.id); } d = null; }
    };
    h.addEventListener('lostpointercapture', e => { if (P.has(e.pointerId)) fin(e); });
    const esc_ = e => { if (e.key === 'Escape' && H && SELS.length) { SELS = []; dibuja(); cb(SELS, 'esc'); } };
    const eng = w => { w.addEventListener('pointermove', mueve); w.addEventListener('pointerup', fin); w.addEventListener('pointercancel', fin); w.addEventListener('keydown', esc_);
      return () => { w.removeEventListener('pointermove', mueve); w.removeEventListener('pointerup', fin); w.removeEventListener('pointercancel', fin); w.removeEventListener('keydown', esc_); }; };
    let offW = eng(window); OFF.push(() => offW()); H.mover = w => { offW(); offW = eng(w); }; /* los eventos de arrastre y Esc van en la ventana donde está el dibujo */
    h.addEventListener('wheel', e => { if (!(e.ctrlKey || e.metaKey)) return; /* sin Ctrl/⌘ la página se desplaza normal */
      e.preventDefault(); /* con Ctrl siempre se cancela el zoom del navegador, también en el tope del zoom del dibujo */ zoomEn(ZOOM * (e.deltaY < 0 ? 1.15 : 1 / 1.15), e.clientX, e.clientY); redib(); }, { passive: false });
    h.addEventListener('mousedown', e => { if (e.button === 1) e.preventDefault(); }); h.addEventListener('auxclick', e => { if (e.button === 1) e.preventDefault(); }); /* sin autodesplazamiento del navegador */
    if (afuera()) { /* la ventana aparte sigue abierta: el visor nuevo pasa a ella */
      const d = PW.document; try { if (PR && PR.parentNode) PR.parentNode.removeChild(PR); } catch (e) { }
      PR = host.firstElementChild; d.body.appendChild(d.adoptNode(PR)); RW = PW; H.mover(PW);
    }
    if (CAJ.length) dibuja();
  }
  function datos(cajas, aviso) {
    if (!H) return false;
    H.av.hidden = !aviso; H.av.textContent = aviso || '';
    if (!cajasOk(cajas)) { H.msg.hidden = false; H.msg.textContent = 'La lista de piezas del motor no es válida: se conserva el dibujo anterior.'; return false; }
    H.msg.hidden = true; CAJ = cajas;
    const ids = new Set(cajas.map(b => b.id)), n = SELS.filter(i => ids.has(i));
    if (n.length !== SELS.length) { SELS = n; cb(SELS, 'datos'); }
    dibuja(); return true;
  }
  function seleccionar(ids) { SELS = Array.isArray(ids) ? ids.slice() : (ids ? [ids] : []); if (CAJ.length) { const s = new Set(CAJ.map(b => b.id)); SELS = SELS.filter(i => s.has(i)); } dibuja(); }
  /* ---- Ventana aparte (v1.3) ---- */
  const ventanaOk = () => !!(root.matchMedia && root.matchMedia('(hover:hover) and (pointer:fine)').matches);
  const afuera = () => !!(PW && !PW.closed);
  function cierraVentana(m) { /* cierra sin devolver el visor ni avisar (la app va a redibujar la pantalla) */
    if (!PW) return; console.info('[vistas] ventana cerrada: ' + (m || 'app')); const w = PW; PW = null; PR = null; PCB = null; clearInterval(PT); if (PMO) { PMO.disconnect(); PMO = null; } try { if (!w.closed) w.close(); } catch (e) { }
  }
  function traer(m) { /* el visor vuelve a su sitio, la ventana se cierra y se avisa a la app */
    if (!PW) return; console.info('[vistas] ventana cerrada: ' + (typeof m === 'string' ? m : 'traer')); const w = PW, cb = PCB; PW = null; clearInterval(PT); if (PMO) { PMO.disconnect(); PMO = null; }
    if (H && H.host.isConnected && PR) { try { if (RAF) { w.cancelAnimationFrame(RAF); RAF = 0; } H.host.appendChild(document.adoptNode(PR)); H.mover(window); } catch (e) { } }
    PR = null; PCB = null; try { if (!w.closed) w.close(); } catch (e) { }
    RW = window; if (H && CAJ.length) dibuja(); if (cb) cb();
  }
  function sacar(alCerrar) {
    if (!H || !ventanaOk()) return false; if (afuera()) { try { PW.focus(); } catch (e) { } return true; }
    const r = H.host.firstElementChild; if (!r) return false;
    const w = root.open('', 'despiece-vistas', 'popup,width=1040,height=860'); if (!w) return false;
    const d = w.document; d.open(); d.write('<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><base href="' + esc(root.location.href) + '"><title>Vistas · Despiece RH</title></head><body class="vv-ven"></body></html>'); d.close();
    d.documentElement.setAttribute('data-tema', document.documentElement.getAttribute('data-tema') || 'dark');
    document.head.querySelectorAll('style,link[rel~="stylesheet"]').forEach(n => { if (n.tagName === 'LINK') { const l = d.createElement('link'); l.rel = 'stylesheet'; l.href = n.href; d.head.appendChild(l); } else { const t = d.createElement('style'); t.textContent = n.textContent; d.head.appendChild(t); } });
    const ex = d.createElement('style'); ex.textContent = 'body.vv-ven{margin:0;padding:12px;min-height:0}body.vv-ven::after{display:none}body.vv-ven .vv-root{--vv-alto:max(300px,calc(100vh - 170px))}'; d.head.appendChild(ex); /* v1.7: el alto de la isométrica sigue el de la ventana (170 px = barra, texto y márgenes // ESTIMADO) */
    PW = w; PR = r; PCB = alCerrar || null; d.body.appendChild(d.adoptNode(r)); if (RAF) { window.cancelAnimationFrame(RAF); RAF = 0; } RW = w; H.mover(w);
    PMO = new MutationObserver(() => d.documentElement.setAttribute('data-tema', document.documentElement.getAttribute('data-tema') || 'dark')); PMO.observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema'] });
    w.addEventListener('pagehide', () => traer('ventana (pagehide)')); PT = setInterval(() => { if (PW && PW.closed) traer('revisión (closed)'); }, 400);
    if (CAJ.length) dibuja(); try { w.focus(); } catch (e) { } return true;
  }
  root.addEventListener('pagehide', () => cierraVentana('principal (pagehide)'));
  function mini(host) { MI = host || null; if (!MI) return; if (VIS.length) pintaMini(); }
  root.DespieceVistas = { VERSION, montar, datos, seleccionar, limpiar, colorPieza, mini, sacar, traer, afuera, ventanaOk, cerrar: () => cierraVentana('app'), montado: host => !!(H && H.host === host && host.isConnected) };
})(typeof window !== 'undefined' ? window : this);
