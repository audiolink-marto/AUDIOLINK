# Plan de traspaso · Despiece RH · v2.17

> Para continuar en otra conversación. Estado al **2026-12-12**.
> Reemplaza a `plan_despiece_rh_v2_16.md` (que reemplazaba a `plan_despiece_rh_v2_15.md`, y este a `plan_despiece_rh_v2_9.md`). Para el detalle de v2.6/v2.7 y visor v1.11/v1.12 sigue valiendo `plan_despiece_rh_v2_7.md`; para el modelo de espacios anidados, `plan_despiece_rh_v1_8.md` si existe.
> Marcas: `// ESTIMADO` = valor puesto sin medir. `// POR VERIFICAR` = no se pudo comprobar en pantalla real. **SIN VER** = archivo que no estaba en la conversación.

**CHANGELOG de este plan**
- v2.17 (2026-12-12): (1) **nueva sección 16**: módulo paramétrico «Marco de puerta» (`despiece-modulos.js` v0.2 + `prueba-modulos.js` v0.2, 712 de 712), huecos y herramientas de dibujo del boceto (**boceto-canvas v0.10 a v0.16**), visor **v1.22** con el campo `g` (pieza con hueco sin costuras, una sola entrada en la lista), con los datos que dio Marto, las decisiones, lo aprendido del código, lo que falta verificar y los pendientes; (2) tabla de versiones (sección 3) al día: el boceto que llegó era la **v0.9.6** y el visor la **v1.21** (el plan v2.16 decía v0.8 y v1.19); (3) secciones 2, 4, 10, 11, 13 y 15.5 ajustadas. Lo demás se conserva de v2.16.
- Cómo se hizo (v2.17): se trabajó con `boceto-canvas.html` (v0.9.6, leído por partes con búsquedas), `despiece-vistas.js` (v1.21: dibujo de caras, selección y lista), `despiece-accesorios.js` y `prueba-ejes.js` (como molde) y este plan. **No se subieron** `despiece.html`, `despiece-espacios.js`, `despiece-plantillas.js`, `prueba-espacios.js` ni `prueba-accesorios.js`: sus datos salen del plan v2.16. Las pruebas del boceto fueron con Playwright (Chromium) y **no se guardaron** como archivo.
- v2.16 (2026-12-09): (1) **pasos 2 a 6 de la sección 14 hechos**: motor v0.9, accesorios v0.2, visor v1.17, página v2.16 y boceto-canvas (v0.4 a v0.8); (2) tabla de versiones y de pruebas al día (sección 3); (3) historial de la ronda (sección 4) y **nueva sección 15** con lo hecho en el boceto y el visor, las decisiones, lo que sigue por verificar en pantalla real y las ideas abiertas (módulos paramétricos, cuándo deja de ser boceto, opción B de tamaños); (4) secciones 10, 11, 13 y 14 actualizadas. El resto se conserva de v2.15.
- Cómo se hizo (v2.16): se leyeron las cabeceras y changelogs de `despiece.html` (v2.16) y `despiece-vistas.js`, el código completo del boceto y las pruebas hechas en esta ronda; **no se subieron** en esta conversación `despiece-espacios.js`, `despiece-accesorios.js`, `prueba-*.js` ni `despiece-plantillas.js`: sus cifras salen del trabajo de la ronda anterior (mismo día).
- v2.15 (2026-12-08): (1) nueva sección 14 «Glosario de ejes» (convención x ancho, y profundidad, z altura; 2D en u / v) con el plan de migración por pasos, **aprobado pero sin código todavía**; (2) tabla de versiones corregida (página v2.15, visor v1.16, motor v0.8, accesorios v0.1, boceto-canvas v0.3); (3) historial v2.10 a v2.15 y visor v1.14 a v1.16 resumidos desde los changelogs de cabecera; (4) sección 7 y pendientes ajustados. Las secciones 1, 2, 5, 6, 9, 10 y 12 se conservan de la v2.9 (los «por verificar» de la 10 siguen abiertos).
- Cómo se hizo: se leyeron las cabeceras y changelogs de `despiece.html`, `despiece-vistas.js` y `despiece-espacios.js`, el cuerpo de `despiece-accesorios.js` y la parte de geometría y cajas del motor; **no se leyeron enteros** `despiece.html`, `despiece-vistas.js`, `boceto-canvas.html` ni `prueba-espacios.js`.

---

## 1. Qué es el proyecto (en tres líneas)

Calculador de material y corte de láminas RH para muebles de hogar (camas, armarios, escritorios, mesas de noche), dentro del ecosistema Audiolink. Lo pidió don July (jefe de Marto, usuario de prueba); Marto lo diseña, lo administra y piensa venderlo después. Stack: HTML estático (git-netlify), Firebase (mismo proyecto, colecciones y rol propios), Cloudinary (preset de fotos `MUEBLES`, en mayúscula). Ingreso con Google y alternativa correo/contraseña.

## 2. Cómo trabaja Marto (respetar siempre)

- **Resumen previo y aprobación** antes de escribir código. Pregunta antes de decidir diseño de código. No se toca nada que no se haya pedido; si hay riesgo real, se comenta.
- **Cada cambio se entrega como archivo completo** con nuevo título de versión y **changelog en la cabecera**. Marto no reemplaza bloques a mano.
- Los nombres de archivo **no llevan versión** (`despiece.html`, `despiece-vistas.js`); la versión va en la cabecera. Los planes MD sí (`plan_despiece_rh_v2_9.md`).
- Valores sin medir: `// ESTIMADO`. Lo que no se pudo probar: `// POR VERIFICAR`. Honestidad técnica: si no se sabe, decirlo y proponer cómo comprobarlo. Si algo se dijo que se haría y no se hizo, decirlo en el changelog y en la respuesta.
- Las hojas pesan mucho (Cloudinary + Firebase): escribir solo lo necesario.
- Respuestas en español, sin lecciones. Opiniones pedidas se dan con lo que sobra y lo que falta.
- Aprueba con «dale», «dale a todo», «OP. A», «con B». Elige opciones por letra cuando se le ofrecen. Cuando una respuesta suya es ambigua, **preguntar** en vez de adivinar.
- **Unidades mezcladas** (mm, cm y pulgadas: 2" = 50,8 mm): repetir cada medida en mm con la unidad original y preguntar si hay duda. Un «dale» u «ok» tras una propuesta por pasos aprueba **el paso propuesto**; al entregar, listar las decisiones propias marcadas `// ESTIMADO`.
- Pide capturas de pantalla como guía; conviene pedirlas cuando algo «no se ve» y el código dice que debería verse.

## 3. Archivos y versiones

| Archivo | Versión | Notas |
|---|---|---|
| `despiece.html` | **v2.16** | Página principal y constructor, ~200 KB. Lee la salida `ejes` del motor y de los accesorios (convención x ancho, y profundidad, z altura) y pasa al visor las cajas de `ejes` si el visor es v1.17 o posterior. Formato guardado sin cambios. |
| `despiece-vistas.js` | **v1.22** | Visor (isométrica + miniaturas), ventana aparte, cotas, división móvil. **v1.22**: campo optativo `g` (pieza con hueco sin costuras, una entrada en la lista; sección 16.4). v1.20 y v1.21 (planta como corte opcional; tapa visible en la planta en corte) no estaban en el plan v2.16: ver su cabecera. v1.17: `datos()` recibe el formato nuevo (`DespieceVistas.EJES = 'xyz'`). v1.18: botones compactos con ratón (iconos 30 px). v1.19: cortes laterales por rol «lateral» cuando no existen los ids `lat-izq` / `lat-der`. ~88 KB. |
| `despiece-espacios.js` | **v0.9** | Motor. Salida nueva `res.ejes = {version:'xyz', cajas, geometria:{frontal, lateral}, espacios}`; lo viejo sale idéntico. |
| `prueba-espacios.js` | v0.9 | Corrida con `despiece-plantillas.js`: **269 de 269 bien** (la v0.8 con el motor v0.8 también 269 / 269). Su changelog aún dice `// POR VERIFICAR` por la aserción `ES.VERSION` → '0.9': **quitarlo al cerrar**. |
| `despiece-accesorios.js` | **v0.2** | Puertas y cajones. Salida nueva `ejes = {cajas, geometria:{frontal}}` (la puerta sobrepuesta pasa de z = −15 a y = −15); `frontal` conserva `rol` e `id`. Funciona también con un motor v0.8. |
| `prueba-accesorios.js` | v0.2 | **65 de 65 bien** (56 de antes + 9 del grupo de ejes). v0.1 contra v0.2 en 3000 casos al azar: lo viejo sale idéntico. |
| `prueba-ejes.js` | v0.1 | NUEVA: **1063 de 1063 bien** (valores a mano, 48 combinaciones de tapa / base / fondo / tapa hundida / base levantada, avisos con marca, caja inválida y 500 diseños al azar). Compara v0.8 contra v0.9 con y ↔ z intercambiadas. |
| `boceto-canvas.html` | **v0.16** | Boceto aparte (no es parte de `despiece.html`; no guarda nada): canvas 2D editable con candado, imán, cotas, interruptor «Reglas», escala en mm, ventana aparte del 3D. v0.4 a v0.8 en la sección 15; v0.9 a v0.9.6 no se detallan (ver su cabecera); **v0.10 a v0.16 (huecos, módulo, dibujar, imán) en la sección 16**. Requiere `despiece-vistas.js` v1.22 y `despiece-modulos.js` v0.2. |
| `despiece-modulos.js` | **v0.2** | NUEVO. Módulos paramétricos (por ahora «marco-puerta») + `restar()`. Sección 16.2. |
| `prueba-modulos.js` | v0.2 | NUEVA: **712 de 712 bien**. |
| `despiece-motor.js` | v1.0 | **SIN VER**. Cálculo de láminas y costos. |
| `despiece-visual.js` | v1.2 | **SIN VER**. Pieza en vivo, plano táctil; expone `V.color(i)`. |
| `despiece-graficas.js`, `despiece-plantillas.js` | v1.3 / v1.2 | **SIN VER**. |
| `firestore_v2_53.rules` | — | **SIN VER**. No se tocaron reglas. |

**Formato guardado del diseño** (formato B, cambió solo con campos opcionales desde v2.9):
`P.diseno = { version, caja:{ancho,alto,fondo}, grosor, tapa, base, fondo ('dentro'|'fuera'|'sin'), cortes:[{id,tipo,pos,retiro?,en}], sig, grosorFondo?, tapaBaja?, baseSube?, accesorios?, paramAccesorios? }`.
Los opcionales se escriben solo si hay valor (Firestore no admite `undefined`). **No lleva coordenadas y/z**: `pos` y `retiro` son medidas en mm; las cajas 3D se recalculan siempre y no se guardan.

## 4. Historial resumido (lo reciente)

- **v2.0–v2.5**: tarjeta «Cortes» (árbol anidado), formulario en línea, salto visor → campo.
- **v2.6 + visor v1.11** y **v2.7 + visor v1.12**: cotas en los 4 cortes de la ventana, Planta desde arriba, árbol autocolapsable, «Contraer todo», selección árbol → visor, avisos en la ventana, Deshacer. Detalle en `plan_despiece_rh_v2_7.md`.
- **Visor v1.13** (2026-12-06), **v2.8**, **v2.9**: secciones 5 y 6 (conservadas).
- **v2.10**: tocar una pieza en los Cortes frontal y lateral de la página la selecciona (`ct-pick`; si coincide con varias cajas se seleccionan todas; tocar otra vez deselecciona); áreas de toque anchas (`ct-hit`, piezas finas) y cotas +18 %.
- **v2.11**: botón «⇆ Espejo» en el Corte lateral (espejo de coordenadas, estado `CTESP`, no se guarda) y colores «frente» / «atrás» como en la ventana.
- **v2.12**: corrección: el fondo seleccionado quedaba encima de entrepaños y divisiones y tapaba los toques (`ctCortesPinta`); botón de espejo pasa a cuadrado SVG de 32 px.
- **v2.13 + motor v0.7**: «Bajar la tapa» y «Subir la base» en «La caja» (`tapaBaja`, `baseSube`; solo con tapa / base «entre»).
- **v2.14 + motor v0.8**: tercera opción de fondo «Sin fondo trasero» (`fondo = 'sin'`); espera al teclear sube de 150 a 500 ms `// ESTIMADO`.
- **v2.15 + `despiece-accesorios.js` v0.1**: «+ Puerta» y «+ Cajón» al elegir un espacio libre (uno por espacio; modos embutida, sobrepuesta, semisobrepuesta; hojas 1 o 2; largo de corredera automático o fijo). Tabla «Valores de partida (ESTIMADO)» en «La caja». Las piezas entran a «Piezas que salen» y a «Aplicar»; frentes y puertas se dibujan en el Corte frontal como contorno punteado; el Corte lateral no los muestra todavía. Guarda `accesorios` y `paramAccesorios` solo si hay.
- **Visor v1.14**: laterales con el frente del lado correcto (espejo en vez de cambiar de cámara), rayas de color y contorno de lo seleccionado fuera del corte. **v1.15**: selección por nivel en los cortes laterales. **v1.16**: las cuatro miniaturas de la página comparten la misma escala (`ext4()`), `// POR VERIFICAR` con muebles muy anchos o altos.
- **v2.16 + motor v0.9 + accesorios v0.2 + visor v1.17** (2026-12-08): glosario de ejes (secciones 14 y 15). Todo lo viejo sale idéntico (pruebas arriba).
- **Visor v1.18**: botones de la barra a tamaño compacto con ratón (iconos 44 → 30 px, icono 24 → 18, separador 20, casillas de Ajustes 28, botones de pieza 26; `// ESTIMADO`); con pantalla táctil (`pointer:coarse`) no cambia. **Visor v1.19**: `cortes()` usa el lateral de rol «lateral» más a la izquierda y más a la derecha si no existen los ids `lat-izq` / `lat-der`; con ids queda igual que v1.18 (12 000 diseños al azar, idéntico).
- **boceto-canvas v0.4 a v0.8** (2026-12-08/09): ver sección 15.
- **Módulo marco de puerta, huecos y visor v1.22** (2026-12-10 a 12): `despiece-modulos.js` v0.1 → v0.2, boceto-canvas v0.10 a v0.16 y visor v1.22 (sección 16).


## 5. Visor v1.13 (aprobado: «50 / 50», «división móvil», «que conserve la altura»)

Solo cambia el estilo y el arrastre de la **ventana aparte** (≥ 900 px). El dibujo, las cotas, la selección y la API no cambian.
1. **Reparto 50 / 50** de la columna derecha entre la cuadrícula de 4 cortes y el árbol (antes las miniaturas ocupaban ~70 %). Las miniaturas ya no tienen proporción fija 1,3 : 1: se ajustan a su fila por altura (el SVG se escala sin deformarse).
2. **Barra divisoria** (`.vv-div`, `data-vv="div"`) entre miniaturas y árbol, arrastrable con el ratón. Límites 25 %–75 % `// ESTIMADO`; doble clic vuelve a 50 / 50. Al soltar se llama `dibuja()` para recalcular las cotas con el tamaño real.
3. **Altura conservada** mientras la página siga abierta (variable `RAILP`, como zoom y perspectiva). No se guarda en el proyecto.
4. Implementación: proporciones por variables CSS `--vv-a` / `--vv-b` en `.vv-rail` (`flex:var(--vv-a,50) 1 0`); la barra se oculta con `.vv-arbol:empty` y por debajo de 900 px.
5. `// POR VERIFICAR`: cotas del corte frente con la miniatura más baja; ventana entre 900 y 1199 px; tema claro.

## 6. Página v2.8 y v2.9

### v2.8 · «Piezas» como acordeón (aprobado con «dale»)
1. En la lista «Piezas» solo la pieza **abierta** muestra medidas, veta, cantos y dibujo. Las demás quedan en una línea: color, `#n`, nombre, resumen («600 × 400 mm · ×1 · L1 A1 A2»), Duplicar y Quitar.
2. Tocar el número, la flecha (▸ cerrada / ▾ abierta) o el resumen abre esa pieza y cierra la anterior; tocar la abierta la cierra (puede quedar todo cerrado). Escribir el nombre no abre ni cierra.
3. Al entrar se abre la primera. Agregar / Duplicar abre la nueva; `editaPieza` (tocar una pieza en el plano de corte) abre esa. Quitar la abierta deja la primera.
4. Estado `PZA` (id de pieza; `null`/inexistente = la primera; `''` = todas cerradas). No se guarda.
5. El dibujo de la pieza (`[data-pv]`) solo existe en la abierta: `pzAplica(sube)` lo crea al abrir y lo quita al cerrar. El resumen se actualiza desde `dibujaPieza` (`pzRes`).
6. **Se quitó la regla de dos columnas de v2.6** (con líneas compactas no hace falta). Cuando la lista mide ≤ 640 px `// ESTIMADO` (container query `pzl`) el resumen baja a una segunda línea.

### v2.9 · Rehacer, centrar B y cortes de la página con selección y color
1. **Rehacer** (`#ct-brehac`, handler `ct-rehacer`, `ctRehacer()`): junto a Deshacer, 40 pasos. `CTX.hist.rehac` se vacía con cualquier cambio nuevo (en `ctHist`); `ctDeshacer` empuja el estado actual a `rehac`. No baja `CTX.sig`. Sin atajos de teclado (no se pidieron).
2. **Centrar B** (`ctEspDe(id)`, `ctReubica(c)`, usados en `ct-movera`): al mover un corte, él se recentra como antes; de lo que cuelga solo se recentra lo que **ya no cabe** (un lado quedaría sin tamaño). Lo que cabe conserva sus medidas. Sale un aviso con cuántos se recentraron. `ctEspDe` calcula el rectángulo de `raiz` o `cM.lado` con las mismas medidas absolutas que `ctCentro`; el espacio raíz sale de `ES.calcular` con `cortes: []` (el motor no da el interior como rectángulo).
3. **Cortes de la página** (Corte frontal y lateral, `ctSvgs`): cada `<rect>` lleva `data-ids` con los ids de las cajas del motor que coinciden (frontal: `x`/`w`; lateral: `z`/`d`; `y` medido desde arriba; tolerancia 0,05 mm). `ctCortesPinta()` (llamada desde `ctMarca` y `ctColor`) marca la pieza seleccionada (borde 3,5 px del color de la pieza, o dorado sin `V`), la sube al frente y atenúa las demás (`.ct-hs`, opacidad .4). Con «Color por pieza» encendido (`VW.colorPieza()`) pinta las piezas `ct-pn` con su color. No redibuja el SVG.
4. En el lateral, si varias columnas tienen un entrepaño a la misma altura, se marcan todas (el motor no dice qué columna muestra cada rectángulo).

## 7. Lo aprendido del motor (`ES.calcular`)

- Versión actual **v0.8**. Devuelve `{ ok, aplicable, avisos, piezas, interior, columnas, espacios, geometria, cajas, cruce }`.
- `interior` = `{ancho, alto, fondo}` (**no** un rectángulo).
- `geometria.frontal` / `.lateral`: rectángulos `{rol, x, y, w, h, atras?, n?}` con **y desde arriba** y **sin id** (el lateral: x desde el frente). `avisos[].marca` = `{x,y,w,h}` en las mismas coordenadas de pantalla.
- `cajas`: `{id, rol, x, y, z, w, h, d}` con **y desde el piso**. Ids: `lat-izq`, `lat-der`, `base`, `tapa`, `fondo`, `cN`, `cN@columna`.
- `espacios` (hojas): `{col, x, y, w, h, altoLibre, id}` (`y` desde arriba; sin `id` = raíz).
- `cruce`: `[{pieza, cajas[]}]` (pieza = índice en `piezas`).
- `piezas[i]`: `{rol, matRol, nombre, cantidad, veta, largo, ancho, canto:{l1,l2,a1,a2}}` → **el motor ya da los cantos por pieza**; falta traducir L1/L2/A1/A2 a una arista física de la caja (depende de la orientación y la veta).
- Posiciones de cortes: absolutas. Entrepaño: altura desde el piso de su cara de abajo. División: distancia desde la cara interior del lateral izquierdo a su cara izquierda.
- Por dentro el motor ya usa **z = altura** (espacio `S = {x0, x1, z0, z1}`), pero entrega las `cajas` con **y = altura, z = profundidad**. De ahí el glosario de la sección 14.
- `despiece-accesorios.js`: `calcular(datos, res, accesorios, op)` recibe lo que entregó el motor; da `piezas`, `cruce`, `cajas`, `geometria.frontal`, `avisos`. Las puertas y frentes sobrepuestos usan **z negativo** (delante de la caja) `// POR VERIFICAR` en el visor.
- **Hallazgo**: «Color por lado» **ya existe** en el visor (casilla en Ajustes; función `lado()`, clases `l-fr/iz/de/at/pl/ba`). El pendiente «código de colores por lado» de planes anteriores parece ya hecho: confirmar con Marto qué le falta.

## 8. Mapa del código para seguir

> Mapa de la v2.9. Desde entonces hay funciones nuevas vistas en v2.15: `ctAcOk`, `ctCalcTodo`, `ctAccFila`, `ctAccHuecoHtml`, `ctAccCajaHtml`, handlers `ct-acc-add`, `ct-pick`, `ct-espejo`; estado `CTX.acc`, `CTX.par`, `CTX.tb`, `CTX.bs`, `CTESP`. Revisar contra el archivo antes de apoyarse en este mapa.

**Estado del constructor `CTX`:** `m`, `tapa`, `base`, `fondo`, `gf`, `cortes[]` (`{id, tipo, pos, retiro, en…}`), `sig`, `k`, `esp`, `mov`, `conf`, `sel[]`, `cer{}`, `contraido`, `pend`, `avw`, `hist{pila, ult, t, rehac}`, `pregunta`, `fl`, `sg`, `rec`. Estado de página: `PZA` (pieza abierta en «Piezas»).
**Claves de ramas del árbol:** `g:raiz`, `g:huerf`, `<idCorte>`, `g:<idCorte>.<lado>`; `en` = `raiz` o `cM.lado`.
**Funciones del constructor:** `ctDatos`, `ctArbol`/`ctArbolHtml`, `ctForm`, `ctDibujo` (llama `ctHist()`), `ctCalc`, `ctSnap`, `ctSalto`, `ctPlegar`, `ctSelVisor`, `ctMarca`, `ctSvgs`, `ctCortesPinta`, `ctEspDe`, `ctReubica`, `ctCentro`, `ctDestinosDe`, `ctDeshacer`, `ctRehacer`, `renderCtAcc`, `ctVen`, `ctSelecciona`, `ctColSel`/`ctColPz`, `ctColor`.
**Funciones de «Piezas»:** `tPiezas`, `pzAb`, `pzTxt`, `pzRes`, `pzAplica`, `dibujaPieza`, `tocaCanto`, `editaPieza`.
**Handlers `A`:** `ct-*` (`ct-sel`, `ct-esp`, `ct-add`, `ct-movera`, `ct-plg`, `ct-contraer`, `ct-deshacer`, `ct-rehacer`, `ct-avw`, `ct-pz`, `ct-aplicar`, `ct-cerrar`, `ct-reset`…) y `pz-add`, `pz-dup`, `pz-del`, `pz-abre`.
**Visor (`window.DespieceVistas`):** `montar`, `datos`, `seleccionar`, `alojar`, `sacar`, `traer`, `montado`, `afuera`, `colorPieza`. Constantes `CAM`, `CT`, `CSSVEN` (estilo de la ventana); `vista(host, cam, list, hit, fijo, kper, zoom, asp, pan, cota)` dibuja todas las vistas y atenúa/destaca por `SELS`.

## 9. Cómo se probó (y cómo repetirlo)

La página completa pide ingreso con Google, así que no se pudo abrir tal cual. Se probó por partes:
- **Lógica real extraída del HTML** (regex sobre el texto de las funciones, ejecutadas en Node con `new Function` y stubs de `CTX`/`plGrosor`): Rehacer/Deshacer (2 y 2, cambio nuevo, tope 40); `ctEspDe` contra los espacios hoja del motor (32 de 32 en 12 combinaciones de tapa/base/fondo); `ctReubica` (caso que no cabe: antes del cambio el motor avisaba, después no; caso que cabe: sin cambios).
- **Motor** (`require('despiece-espacios.js')` en Node): emparejado de 200 rectángulos de `ctSvgs` con cajas en 24 combinaciones, sin ninguno sin id.
- **Aspecto (Playwright + Chromium):** el CSS de la página + SVG inyectados; selección sin color y con color; lista «Piezas» a 480 y 340 px; visor con CSS de la ventana y árbol de relleno (reparto, arrastre, límites, doble clic).
- Cuidado con los arneses: extraer funciones por marcadores de texto falla si el marcador queda dentro del código extraído; declarar en el arnés las variables de estado (`PZA`, etc.).
- **No se verificó:** página completa, dibujo de la pieza con `despiece-visual.js` real, tema claro, teléfono real, árbol en la ventana real.

## 10. Por verificar en el equipo de Marto

1. **Visor v1.13:** barra divisoria (arrastre, 25–75 %, doble clic, altura recordada); cotas legibles con la miniatura baja.
2. **v2.8:** lista «Piezas» (abrir/cerrar, nueva pieza, duplicar, quitar, resumen que cambia al escribir); dibujo de la pieza al abrir; teléfono y tema claro.
3. **v2.9 Rehacer:** deshacer y rehacer varios pasos; botón en la ventana.
4. **v2.9 Centrar B:** mover un corte con subárbol real; el aviso con el número de cortes recentrados.
5. **v2.9 Cortes de la página:** selección desde el árbol, desde «Piezas que salen» y desde el visor; «Color por pieza» encendido/apagado; lateral con varias columnas; tema claro.
6. Pendientes de v2.7 aún sin ver: cotas con divisiones parciales, líneas entre piezas en tema claro, chip de avisos en la ventana, «Contraer todo».
7. **Ejes (v2.16 / motor v0.9 / accesorios v0.2 / visor v1.17):** Corte frontal y lateral con puertas y cajones; visor con puertas sobrepuestas (y negativa); ventana aparte.
8. **Visor v1.18:** que los iconos de 30 px se lean bien en la página y en la ventana aparte de `despiece.html` (con ratón).
9. **Visor v1.19:** «Corte L. Izq» y «Corte L. Der» de la ventana aparte con la mesa del boceto (el plano cae justo en la cara interior de la pata).
10. **Boceto v0.4 a v0.8:** lista en la sección 15.4.
11. **Boceto v0.10 a v0.16, módulos y visor v1.22:** lista en la sección 16.7.


## 11. Pendientes e ideas (en el orden que se propuso)

0. **Glosario de ejes y regla «Reglas»**: **hecho** (sección 14: pasos 2 a 6; boceto v0.4 a v0.8). Quedan los puntos abiertos de la sección 15.5.
1. **Probar lo anterior** y pasar capturas de lo que falle.
2. **Cantos visibles** en el visor (isométrica y cortes), pedidos desde v0.8. Los datos existen (`piezas[i].canto` + `cruce`); falta traducir L1/L2/A1/A2 a una arista física y decidir: casilla opcional en Ajustes; ¿solo diseño aplicado o también borrador del constructor? Toca `despiece-vistas.js` y un traspaso de datos desde la página; probablemente `despiece-espacios.js` y `despiece-plantillas.js` (reglas de canto).
3. **Resaltar en los cortes de la ventana** el espacio libre elegido en el árbol (hoy solo en la página). Marto contestó pensando en la página: **confirmar** si también lo quiere en la ventana.
4. **Abrir la pieza de «Piezas» al seleccionar en el visor del constructor.** No se hizo: el visor muestra el borrador y la lista es el diseño aplicado; pueden no coincidir. Proponer un mapeo (por nombre o posición) o solo cuando coincidan.
5. **Avisos por corte:** que el motor diga a qué corte se refiere cada aviso y marcarlo en el árbol. Toca `despiece-espacios.js`.
6. **Puerta y cajón**: hecho en v2.15 (`despiece-accesorios.js` v0.1). Falta: herrajes (bisagras, correderas), veta del cajón, mostrarlos en el Corte lateral, y medir los valores `// ESTIMADO` en el taller.
7. **Código de colores por lado:** ya existe «Color por lado» (casilla en Ajustes). Preguntar qué falta: ¿verlo también en los 4 cortes de la ventana? ¿una sola miniatura que cambie según el lado?
8. Pequeñas: formulario de «La caja» colapsable; atajos de teclado para Deshacer/Rehacer (no pedidos).
9. **Quitar el lector v0.1** del motor (entrepanos + divisiones) tras las pruebas de igualdad: sigue en v0.8 (`aFormatoB` y el lector v0.1 están vivos). Confirmar con Marto cuándo.
10. **v1.6 segundo material** (panel trasero, selector de material por pieza): detenido hasta saber cómo cobra el almacén la lámina delgada.
11. **Módulos paramétricos:** el primero, «Marco de puerta», **hecho** (sección 16); quedan por hacer otros (pata de listón, marco de ventana) y la conexión con `despiece.html` (16.8).
12. **Vista explotada y grosor de referencia del visor** siguen dependiendo de los ids `lat-izq` / `lat-der` (`despiece-vistas.js`, líneas con `lat-izq`): en el boceto las patas no se separan al explotar. No tocado.
13. **Opción B de tamaño compacto:** pasar también los botones `.b` de `despiece.html` (44 / 36 px) al tamaño compacto con ratón. Pendiente de decidir tras probar el visor v1.18.
14. **«Cuándo deja de ser un boceto»**: criterio propuesto en 15.5, sin aprobar.
15. **Pendientes de la ronda de módulos y huecos:** sección 16.8.

Resuelto en esta ronda: las vistas de la página (isométrica y miniaturas) **se quedan como guía** cuando no se trabaja con la ventana aparte; lo que faltaba era resaltar la pieza seleccionada en el Corte frontal y lateral de la página (hecho en v2.9).

## 12. Riesgos y cosas que no hay que romper

- **`CTX.sig` nunca baja**; los ids `cN` no se reutilizan (Deshacer y Rehacer tampoco lo bajan).
- **El formato guardado no cambió** desde v2.0. Cualquier cambio de formato se pregunta antes.
- **Planta no es un corte** y no incluye los entrepaños por encima de lo visible; no volver a cortarla sin consultar.
- Las cotas de la ventana las calcula el visor; las de la página (`ctSvgs`) vienen del motor. Si difieren, el motor manda.
- `ctDibujo` llama `ctHist()`: cualquier cambio de estado del diseño debe pasar por `ctDibujo` para quedar en el historial; `ctHist` vacía `rehac` en cada cambio.
- `ctSvgs` depende de que cada rectángulo coincida con alguna caja por posición y medida; si el motor cambia su geometría, revisar `idsF`/`idsL`.
- `ctEspDe` replica la regla de medidas absolutas de `ctCentro`; si el motor cambia cómo mide `pos`, revisarla junto con `ctCentro`.
- Los estilos de la ventana viven en `CSSVEN` (visor) y en el `<style>` de la página (se copia a la ventana al abrirla).
- Valores `// ESTIMADO` abiertos: 420/580 px (columna de la ventana), 25–75 % y 8 px (división móvil), 640 px de lista (resumen en segunda línea), 1,2 s (agrupar cambios), 40 pasos, texto de cotas ~9,5 px, rótulo `.68rem`, borde de selección 3,5 px y opacidad .4 en los cortes de la página.

## 13. Para abrir la próxima conversación

Subir: `despiece.html` (v2.16), `despiece-vistas.js` (**v1.22**), `despiece-espacios.js` (v0.9), `despiece-accesorios.js` (v0.2), `despiece-modulos.js` (**v0.2**), `despiece-plantillas.js` (hace falta para correr `prueba-espacios.js`), `prueba-espacios.js` (v0.9), `prueba-ejes.js` (v0.1), `prueba-accesorios.js` (v0.2), `prueba-modulos.js` (**v0.2**), `boceto-canvas.html` (**v0.16**) y este plan. `despiece-vistas.js` y `despiece-modulos.js` tienen que estar **en la misma carpeta** que el boceto. Decir qué sigue (secciones 15.5 y 16.8). Si algo de la sección 10 falla en pantalla real, empezar por ahí y pasar una captura.

## 14. Glosario de ejes y regla «Reglas» (aprobado 2026-12-08; pasos 2 a 6 hechos entre el 2026-12-08 y el 2026-12-09)

### 14.1 Convención nueva (la de Marto)

- **x = ancho** (izquierda → derecha), **y = profundidad** (frente → atrás), **z = altura** (piso → arriba).
- Tamaños: **w** va con x, **d** con y, **h** con z. Los nombres w, d, h no cambian; ahora coinciden con los ejes.
- Origen de las cajas 3D: esquina frontal inferior izquierda de la caja exterior.
- Dibujos 2D de pantalla (desde arriba a la izquierda): **u** (horizontal) y **v** (vertical), para que no choquen con y / z.

### 14.2 Cómo se habla hoy (tres vocabularios)

| Dónde | Altura | Profundidad |
|---|---|---|
| Cajas 3D (motor `cajas`, visor, accesorios, página, boceto-canvas) | `y` | `z` |

> **Desde v2.16** el motor y los accesorios entregan además `ejes` (y = profundidad, z = altura; 2D en `u`, `v`, `du`, `dv`). La tabla de arriba describe lo que sigue saliendo como «viejo» (se conserva idéntico). El visor v1.17 recibe el formato nuevo y convierte en el borde.
| Interior del motor de espacios (`S`: `z0`/`z1`) | `z` (ya es la convención nueva) | no aplica |
| Geometría 2D (`geometria.frontal` / `.lateral`, `avisos[].marca`, espacios hoja, dibujos de la página) | `y` medida desde arriba | `x` en el lateral |

### 14.3 Decisiones aprobadas

1. **Regla «entre» / interruptor «Reglas»** (en `boceto-canvas.html`): interruptor en la barra, **apagado por defecto**. Con él apagado, arrastrar o estirar un panel **nunca** mueve ni estira a otros. Las reglas se guardan en cada panel y se aplican con el botón **«Aplicar reglas»**. Mientras haya reglas pendientes, el interruptor muestra un aviso visible. De paso se corrige que la tapa hoy solo sigue a una pata: debe seguir a las dos. Causa vista en la captura: la pata trasera derecha quedó en x = 1535, fuera de la tapa, y el travesaño trasero se estiró hasta ella porque la regla recalcula al arrastrar.
2. **2D en u / v** (en vez de x / y).
3. **Visor: conversión en el borde de entrada** (`datos(cajas, aviso)` traduce al formato nuevo y no se toca su matemática interna de giro y proyección). Renombrar todo por dentro queda como paso aparte, más adelante.
4. **El glosario vive en este MD**, no en un archivo aparte.

### 14.4 Plan por pasos (resumen y aprobación antes de cada código)

1. Glosario (esta sección). **Hecho.**
2. **Motor de espacios y su prueba**: las cajas salen con la convención nueva; la prueba compara las nuevas con las viejas con y ↔ z intercambiadas. Piezas, cortes y avisos deben salir idénticos (así se sabe que solo cambió el lenguaje). Antes de proponer nada: confirmar en el borrador local que no haya y/z guardados (en `diseno` no hay). **HECHO** (motor v0.9, `prueba-ejes.js` 1063 / 1063, `prueba-espacios.js` 269 / 269).
3. Accesorios y su prueba, con el mismo método (su `z` negativo pasa a `y` negativo). **HECHO** (accesorios v0.2, 65 / 65).
4. Visor (`despiece-vistas.js`): recibe el formato nuevo y convierte en el borde. **HECHO** (visor v1.17).
5. `despiece.html`: selección por tocar en los cortes y los dibujos (`ctSvgs`, `ids` por posición y medida). **HECHO** (página v2.16, `ctEjes`).
6. `boceto-canvas.html` v0.4: etiquetas y campos x / y / z nuevos y el interruptor «Reglas». **HECHO** en v0.4 (x / y / z nuevos) y v0.7 (interruptor «Reglas»).

### 14.5 Por decidir o por verificar

- En el 2D, `w` y `h` se quedan como ancho y alto **en pantalla** (en el lateral el eje horizontal es la profundidad); en `ejes` los dibujos usan `du` / `dv`. En el boceto el modelo ya usa x / y / z con w / d / h. **Resuelto con `du` / `dv`.**
- Línea base de pruebas: `prueba-accesorios.js` 65 / 65; `prueba-espacios.js` 269 / 269 (con `despiece-plantillas.js`); `prueba-ejes.js` 1063 / 1063.
- El visor soporta la y negativa de las puertas sobrepuestas: `// POR VERIFICAR` en pantalla real.
- `ctSvgs` empareja rectángulos con cajas por posición y medida (tolerancia 0,05 mm): cualquier cambio de ejes obliga a revisar `idsF` / `idsL`.

## 15. Boceto canvas v0.4 a v0.8 y visor v1.17 a v1.19 (ronda 2026-12-08 / 09)

### 15.1 Boceto canvas, versión por versión

| Versión | Qué hizo | Notas |
|---|---|---|
| v0.4 | Modelo de paneles en la convención nueva (x ancho, y profundidad, z altura; w con x, d con y, h con z). 3D: pasa los paneles tal cual al visor v1.17; con un visor sin `EJES` intercambia y ↔ z al enviar. Vistas: Frente x/z, Lateral y/z, Planta x/y. Regla de unión «entre dos paneles» pasa de `ez` a `ey`. | Mesa de ejemplo igual (63 de 63 valores iguales a v0.3 con y ↔ z). |
| v0.5 | Botón de **ventana aparte del 3D** (icono de despiece.html, `sacar()` / `traer()`, solo con ratón). Botones del visor a 30 px con ratón (solo CSS del boceto). En la ventana aparte se oculta el hueco del árbol vacío. | La ventana mide 860 de alto con 860 de contenido. |
| v0.6 | Rótulo de la isométrica más abajo en la ventana aparte: `despiece.html` tiene `*{margin:0}` y el boceto no; se añadió `:where(.vv) *{margin:0}`. 3D ampliado (⤢) sin corte abajo: `--vv-alto` = alto del recuadro − 110 px (`// ESTIMADO`, mínimo 160). | Solo con el recuadro ampliado. |
| v0.7 | **Interruptor «🔗 Reglas»** (apagado por defecto), botón «Aplicar reglas», insignia con los paneles pendientes. «Sobre otro panel» acepta varios paneles (casillas); la tapa de la mesa queda sobre las 4 patas. `p.sobre` pasó de id a lista. | Encender aplica de una vez lo pendiente (se puede deshacer). El interruptor no entra al historial. |
| v0.7.1 | El 2D (`#c`) ya no se puede seleccionar como texto (`user-select:none` + `selectstart`). | Causa: ventanita de selección de texto de **Opera**. **No reproducido en Chromium**: por confirmar en Opera real. |
| v0.8 | **Escala en mm** en el borde de arriba y el izquierdo del 2D, que sigue el zoom (marca grande a ≥ 70 px; pasos 1, 2, 5, 10 … 10 000), línea guía del cursor y lectura «x 523 · z 410 mm» en la cabecera del recuadro, botón «📐 Escala» (encendido). No captura el ratón. | Franja de 18 px y 70 px entre marcas: `// ESTIMADO`. La franja de arriba tapa una parte del dibujo en el borde. |

### 15.2 Decisiones aprobadas en esta ronda

- Reglas: apagado por defecto; con él apagado un panel con regla se mueve libre (sin bloqueo de ejes) y la regla desviada cuenta como pendiente; al encender se aplican las pendientes (con deshacer); el interruptor no entra al historial; la tapa se apoya en las 4 patas (opción B, la más alta manda).
- Tamaño compacto del boceto como estándar de interfaz con ratón; **opción A** para despiece (solo el visor y su ventana aparte, v1.18); la opción B queda abierta.
- Visor v1.19: fallback de cortes por rol «lateral»; la vista explotada no se tocó.
- «Escala» como nombre (para no confundir con «Reglas», que son las reglas de unión).

### 15.3 Cosas que aprendí del código (para no repetir)

- `resolver()` ya solo actúa con «Reglas» encendido; `aplica(Q)` resuelve sobre una lista; `pend()` calcula pendientes sobre una copia.
- El visor copia a la ventana aparte **todos** los `<style>` de la página: los estilos de la página que afecten `.vv` se heredan en la ventana. En el boceto van con `.vv` delante (más específicos que los del visor, que se inyectan después).
- `cortes()` del visor busca `lat-izq` / `lat-der`; sin ellos, planos a ~x = 30 y 1170 en la mesa del boceto (por eso salían casi vacíos antes de v1.19).
- En el boceto, `lock(p)` solo bloquea ejes por reglas si `RG` está encendido.
- Para probar la ventana aparte con Playwright: `ctx.expect_page()` al pulsar el botón; el visor abre 1040×860 (`po.set_viewport_size` para simular una ventana grande).

### 15.4 Por verificar en pantalla real (Marto)

1. **Opera:** que al seleccionar una pata ya no salga el cuadro «Explora más / Traducir / Buscar» (v0.7.1). Si sigue: decir cuándo aparece (clic, arrastre o soltar) y si se ve texto resaltado.
2. Ventana aparte del boceto: rótulo abajo (v0.6), cortes laterales (v1.19), botón y aviso.
3. 3D ampliado (⤢): lista de piezas completa y sin barra (v0.6).
4. Botones de 30 px (visor v1.18 y boceto): legibilidad.
5. Interruptor «Reglas»: flujo apagar → arrastrar → «Aplicar reglas» → deshacer; insignia; casillas de «Sobre» (se parten en dos líneas con nombres largos).
6. Escala (v0.8): legibilidad con el monitor de Marto; que la franja de arriba no estorbe (tapa la cota «60» sobre la tapa en el borde).

### 15.5 Ideas abiertas (propuestas, **sin aprobar**)

- **Módulos paramétricos** (propuesta original de la ronda anterior): **realizada en parte** como «Marco de puerta» (sección 16); «Pata de listón» y «Marco rectangular» quedaron sustituidos por lo que pidió Marto. El campo de inglete **no hizo falta** (esquinas a tope); si algún marco lo necesita, sigue `// ESTIMADO` hasta comparar con el taller.
- **Cuándo deja de ser un boceto** (criterio propuesto): (1) guarda y carga diseños; (2) usa el motor real para la lista de corte (hoy el grosor es «la medida más chica», `ESTIMADO`); (3) sale de una prueba real: un mueble hecho de punta a punta con medidas comparadas contra el taller. Cumplidas las tres, se integra a `despiece.html`.
- **Escala también en el 2D de despiece** (si se quiere).
- Vista explotada y grosor de referencia del visor por rol en vez de por id (11 y 12 de la sección 11).
- Opción B de tamaño compacto en `despiece.html`.

## 16. Módulos paramétricos, huecos y visor v1.22 (ronda 2026-12-10 / 12)

> Todo lo de esta sección salió de **una sola conversación**. El boceto que llegó era la **v0.9.6** (no la v0.8 que decía el plan v2.16: entre medias hubo versiones que no se detallan aquí; sus cambios están en el changelog de la cabecera de `boceto-canvas.html`). El visor que llegó era la **v1.21** (las v1.20 y v1.21 —planta como corte opcional, tapa visible en la planta en corte— tampoco estaban en el plan v2.16; ver la cabecera de `despiece-vistas.js`).

### 16.1 El módulo «Marco de puerta» (datos que dio Marto)

Se empezó por el **marco de puerta** (la idea de «Pata de listón» y «Marco rectangular» de 15.5 quedó **reemplazada**: Marto mandó una foto de listones de melamina nogal y describió su sistema de montaje).

- **Montaje:** dos laterales y un dintel **encima** de los laterales, atornillado. Todo a tope (sin inglete).
- **Listón:** la lámina del listón es de **40 mm** (lo que se ve de frente = `grosor`); el **ancho** (frente grande de la foto = la profundidad hacia dentro del muro) es **200 mm para comenzar y optativo por diseño** (opción «A»: de frente cada listón se ve de 40 mm). Largo del dintel = ancho del vano + 2 × 40 mm.
- **Muesca (relieve negativo), optativa:** se corta **en el taller** sobre los laterales. **Baja 20 mm** (según el grosor de la puerta) y el **escalón negativo mide 40 mm** (4 cm). Cantos: los de **los dos escalones y el frente del escalón** (3 caras).
- **Escalón, optativo:** sin acabado, con **tapacanto de 2"** (50,8 mm; se pega ancho y el excedente se quita con bisturí) o con **lámina**.
- **Lámina de acabado con veta, optativa:** cubre **todo el frente grande** de cada listón (el marco de la foto la lleva). Una sola lámina por listón, no dos.
- **Canto trasero:** la parte «pelada» de la foto (aglomerado a la vista) es **otro canto de 2"**, que va puesto (no es una lámina).
- Errores míos que Marto corrigió (no repetir): confundí el tapacanto de «4 cm» con 2"; entendí «lámina de la cara trasera» cuando era un canto; mezclé 40 mm como ancho de cara con 40 mm de grosor. **Cuando dé medidas, repetirlas en mm con la unidad original y preguntar** (mezcla mm, cm y pulgadas).
- **Valores `// ESTIMADO` (míos, sin medir):** vano de partida 900 × 2100; lado de la muesca = «frente» (borde delantero); la muesca del dintel corre solo entre laterales; cuál canto del listón es el «trasero» (`l2`); rol «lateral» de los tres paneles en el boceto; origen del módulo en (0, 0, 0); el grosor de la lámina de acabado (no definido: **no se dibuja**).

### 16.2 `despiece-modulos.js` v0.2 y `prueba-modulos.js` v0.2

- Estilo de `despiece-accesorios.js` (IIFE, `VERSION`, changelog en la cabecera). API: `tipos()` → `['marco-puerta']`; `parametrosIniciales(tipo)`; `calcular(modulo, op)` con `modulo = {id, tipo, params}` → `{ok, version, piezas, cruce, cajas, avisos, aplicable}`; `restar(caja, huecos)` → cajas absolutas que quedan (hasta 6 por hueco).
- **v0.1** entregó la muesca como cajas en L; **v0.2** (aprobado «DALE») la entrega como **hueco**: una caja por pieza (`<id>.lat-izq`, `.lat-der`, `.dintel`) con `huecos:[{x,y,z,w,d,h}]` **relativos a la caja**. Piezas, cruce, cantos, notas y avisos son idénticos a la v0.1.
- Parámetros: `anchoVano`, `altoVano`, `grosor`, `ancho`, `cantoTrasero`, `anchoCinta` (50,8), `muesca`, `muescaBaja`, `escalon`, `escalonAcabado` (`ninguno|tapacanto|lamina`), `muescaLado` (`frente|trasero`), `muescaDintel` (`entre|todo`), `lamina`.
- Campos **nuevos y optativos** de la pieza: `grosor` y `muesca:{ancho,baja,largo,cantos,acabado,cinta,lado}`. Las piezas que no los traen quedan como siempre. `matRol` nuevo: `'acabado'` (láminas de acabado y del escalón; **sin precio ni conexión con la cotización**: depende de la v1.6 de segundo material, sección 11 punto 10).
- Avisos: error si la muesca baja ≥ el grosor o el escalón ≥ el ancho; aviso (no error) de que las láminas salen en la lista pero no se dibujan.
- `prueba-modulos.js` v0.2: **712 de 712 bien** (valores a mano, volumen de cajas = pieza − muesca, sin choques, opciones, errores, entrada intacta, 300 marcos al azar con semilla fija, `restar()`). Se corre con `node prueba-modulos.js` junto a `despiece-modulos.js`. No prueba el dibujo ni el boceto.
- **No incluye:** conteo de tornillos, inglete (el marco de puerta no lo necesita), dibujo de las láminas, precio de la lámina, conexión con `despiece.html`.

### 16.3 `boceto-canvas.html` v0.10 a v0.16

| Versión | Qué hizo | Notas |
|---|---|---|
| v0.10 | **Huecos:** un panel puede llevar `huecos:[{x,y,z,w,d,h}]` (relativos al panel). Siguen siendo UNA caja: la lista de corte no cambia y el historial los guarda solo (`snap()` serializa todo `P`). Se dibujan punteados dorados en las 5 vistas (`hu()` dentro de `dibuja()`); en el 3D `v3()` parte la caja con `DespieceModulos.restar()` (ids de trozo `<id>~1`, `~2`…; el `alSeleccionar` del visor quita el sufijo). Formulario «Huecos (relativos al panel)» con x,y,z,w,d,h, «＋ Hueco» y ×. | Requiere `despiece-modulos.js` v0.2. Hueco nuevo 20 × 20 × (alto hasta 20) `// ESTIMADO`. |
| v0.11 | **Botón ▦ Módulo** (junto al «＋» de panel): cuadro «Marco de puerta» con todos los parámetros y **mini perfil en vivo** (sección 40 × 200 con la muesca y sus cotas, se redibuja en cada tecla). «Crear» → 3 paneles en el origen con la muesca como hueco. Cada panel guarda `p.mod = {id, k, pr, o, g}`; con uno elegido el formulario muestra «Módulo · Marco de puerta» con **Regenerar** (reemplaza solo los 3 paneles; si moviste alguno a mano pregunta antes) y **Desagrupar**. | El historial lo recuerda sin tocar `snap()`/`resta()`. La lista de corte del boceto muestra solo los 3 paneles (sin láminas ni cantos del módulo). Nombre de variable `MPO` (no `MT`: ver 16.6). |
| v0.12 | **Arrastrar y estirar huecos** con escuchas propias en fase de captura (los manejadores de paneles no se tocaron). Un arrastre = un paso del historial. El hueco queda dentro del panel (mín. 1 mm, redondeo a 1 mm `// ESTIMADO`). | «Regenerar» de un módulo pierde lo arrastrado a mano. |
| v0.13 | **Botón ⬚ Dibujar hueco:** con un panel elegido y sin candado, se arrastra un rectángulo sobre el panel; el hueco **atraviesa** el panel en el eje que la vista no muestra (pasante); vista previa punteada; Esc sale; el modo se apaga solo. Un paso de historial. | Para un rebaje, ajustar ese eje con las asas desde otra vista o con los números. |
| v0.14 | **Cursores con flechas** (el cuerpo del panel pasa de `grab` a `move`; el modo Mano sigue con `grab`); el hueco elegido se estira desde **franjas de borde y esquinas** (↔ ↕ y diagonales) en vez de 8 cuadritos; el **rótulo visible de versión** de la página (decía v0.9.6) corregido. | Pedido de Marto: «todo tiene manito». |
| v0.15 | **Imán de los huecos** (obedece el interruptor «Imán»): al dibujar, mover y estirar, el puntero se pega (~6 px = `PX*KK`) a bordes, esquinas y centros de los paneles visibles y a los bordes y centros de los otros huecos; línea guía y rombo dorado. | No se pega a la cuadrícula ni a las marcas de la regla `// ESTIMADO`. |
| v0.16 | Los trozos de un panel con huecos llevan `g = id del panel` para el visor v1.22 (una sola pieza, sin costuras). | Requiere `despiece-vistas.js` v1.22. |

### 16.4 `despiece-vistas.js` v1.22 (aprobado: «aprobada A»; Marto autorizó tocar el visor)

- Campo nuevo y **optativo `g`** en las cajas de `datos()`. **Sin `g` en ninguna caja todo sale idéntico a la v1.21** (comprobado: mismos 130 polígonos y 0 líneas en la mesa del boceto).
- Con `g`: las caras del mismo plano y orientación se unen; el polígono va **sin trazo** y se dibuja solo el **contorno exterior** como líneas (bordes, borde dorado de selección y modo Alambre). No se dibuja `bd(f)` (trazo de color de lado) en esas caras.
- `esSel()` cuenta como elegida toda la pieza si cualquiera de sus cajas lo está; la **lista de piezas (chips)** muestra **una entrada por grupo** (nombre de la caja cuyo id es `g`); el rótulo «corte A × B · grosor C» usa la **caja envolvente** del grupo. +24 líneas respecto a la v1.21.
- **Hallazgo:** la lista del visor mostraba la pata con ventana como 4 piezas («lateral 1, 2, 3 y la original»): eso era lo de «la pieza se convierte en 3». Una ventana pasante deja la madera en bloques unidos por una tira; sus aristas reales no se quitan.
- **No reproducido:** el resaltado de un solo trozo de una captura de Marto (en pruebas automáticas la v0.15 ya resaltaba los 4). Si vuelve, pedir los pasos exactos.

### 16.5 Decisiones aprobadas en esta ronda

- Primer módulo = **Marco de puerta**; el tapacanto es de 2" (50,8 mm) y se refila; el escalón optativo con tapacanto o lámina; láminas y muesca optativas; cantos de la muesca = los dos escalones y el frente del escalón.
- **Opción 3 con 1** para ver la muesca: hueco como corte negativo dentro del panel **y** mini perfil en vivo; módulo pasa a v0.2 (cambio de un módulo ya validado, aprobado).
- Entrega en pasos: v0.10 (huecos) → v0.11 (módulo) → v0.12 (arrastrar) → dibujar sobre el gráfico (v0.13) → flechas y bordes (v0.14) → imán (v0.15) → visor opción **A** (v1.22 + boceto v0.16). La opción C (el 3D no parte el panel) **no** se eligió.
- El hueco dibujado es **pasante** por defecto.
- «Dale» / «ok» / «aprobada A» = aprobación del paso propuesto.

### 16.6 Cosas que aprendí del código (para no repetir)

- En el boceto, `MT` es el **temporizador de `msg()`**: no declarar otra `const MT`; romper eso deja la página sin cargar (`P is not defined`). Se usó `MPO`.
- Campos del panel: `x, y, z` posición y `w` (x), `d` (y), `h` (z). `mm(e)` devuelve **coordenadas del modelo** (ya sin espejo) para la vista actual; `VS[VT]` da `h, v, nh, nv, sg`; `KK` = mm por píxel; `PX = 6`; `VB.Y1` es el origen vertical del SVG; el interruptor Imán es `$('im').checked`; el temporizador y el historial: `snap()` / `reg(s0)` / `FS`.
- Los manejadores de paneles de `#c` (pointerdown/move/up) **no se tocaron**: las funciones nuevas usan escuchas en **fase de captura** (`addEventListener(..., true)`) y `stopImmediatePropagation()` solo cuando actúan.
- `dibuja()` reescribe el SVG; lo que se dibuje fuera de él (vista previa, guías) se vuelve a insertar después de `pinta()`.
- El visor: `datos()` conserva campos extra de cada caja; las caras se ordenan «lejos primero» (algoritmo del pintor); `esSel()` es por id exacto (ahora también por grupo); cada caja es 6 polígonos con trazo propio (de ahí las costuras).
- Patrón de parche que funcionó: scripts de Python guardados en archivo con `assert s.count(a)==1` antes de cada reemplazo, y prueba con Playwright (Chromium) cargando la página desde `file://` con `despiece-vistas.js` y `despiece-modulos.js` al lado. Un parche que falla un `assert` **no escribe nada**.
- Playwright no prueba el uso con el dedo ni el aspecto en pantalla real.

### 16.7 Por verificar en pantalla real (Marto)

1. **v0.10:** hueco en el 2D (5 vistas), 3D partido, deshacer/rehacer al añadir, editar y quitar.
2. **v0.11:** aspecto del cuadro ▦ y del mini perfil; marco en el 3D; crear / regenerar / desagrupar con deshacer.
3. **v0.12 a v0.15:** tomar el hueco en las 5 vistas (sobre todo las espejo), grosor de las franjas y esquinas con el dedo, sensación de los 6 px del imán con zoom muy alto o muy bajo, cursores en el navegador de Marto.
4. **Visor v1.22 + boceto v0.16:** una pata con ventana y con muesca en sólido y en Alambre; resaltado dorado solo del contorno exterior; lista de piezas con una entrada por pieza.
5. **`despiece.html` con el visor v1.22** (no se probó; sin `g` debería no cambiar nada).
6. Opera (v0.7.1) y el resto de 15.4 siguen abiertos.

### 16.8 Pendientes de esta ronda (propuestas, **sin aprobar**)

1. **Lista de corte del boceto con las notas del módulo** (láminas, cantos, muesca): hoy muestra solo los 3 paneles (`corte()` no se tocó).
2. **Dibujar las láminas de acabado** (falta su grosor).
3. **Conectar `despiece-modulos.js` con `despiece.html`** (hoy solo lo usa el boceto).
4. Conteo de tornillos del dintel; precio de la lámina (v1.6 de segundo material).
5. Imán también a la cuadrícula y a las marcas de la regla (si Marto lo quiere).
6. En Alambre se ven las caras internas entre trozos que se tocan; solo se quitaron las costuras del mismo plano.
7. Medir en el taller y reemplazar los `// ESTIMADO` de 16.1; ofrecer otros módulos (pata de listón, marco de ventana) con el mismo molde.
8. Quitar `// POR VERIFICAR` de `prueba-espacios.js` y probar Opera al cerrar (de rondas anteriores).
