# Plan · Despiece RH (módulo del ecosistema Audiolink)

**Versión del plan:** v1.8 · **Fecha:** 2026-11-30 · **Estado:** `despiece.html` v1.6 (constructor de muebles) y `despiece-espacios.js` v0.1 entregados; pruebas de la v1.5.2 reportadas "ok"; **decidido pasar al modelo de espacios que se pueden partir de nuevo (5.5); siguiente paso: motor `despiece-espacios.js` v0.2 en Node, sin tocar `despiece.html`**; el segundo material sigue **en pausa** (ver 5.1)

## 1. Archivos vigentes

| Archivo | Versión | Estado |
|---|---|---|
| `despiece.html` | v1.6 | Entregado. Agrega el constructor de muebles (2.5). Hasta la v1.5.1 se probó en jsdom con Firebase simulado; la v1.5.2 el usuario la probó y reportó "ok" (sin detalle por punto); la v1.6 se verificó con diff contra la v1.5.2 (solo 7 líneas originales cambiadas), revisión de sintaxis y 26 pruebas del bloque nuevo en Node con DOM simulado. Sin probar en navegador real, en teléfonos, con Firebase real ni al imprimir |
| `despiece-plantillas.js` | v1.2 | Plantillas paramétricas (mesa de noche simple) con opciones de tapa, base y fondo trasero y esquema lateral. Medidas de las 8 combinaciones comprobadas en Node; sin validar en uso real |
| `despiece-espacios.js` | v0.1 | Entregado. Motor de espacios del constructor: caja (vía `despiece-plantillas.js`) + entrepaños + divisiones verticales; sin DOM ni Firebase; todo en mm. 78 pruebas en Node con `prueba-espacios.js`. **Se reemplaza por la v0.2 (espacios anidados, ver 5.5)**; sin validar en uso real |
| `prueba-espacios.js` | v0.1 | Pruebas en Node del motor de espacios (`node prueba-espacios.js`) |
| `despiece-constructor-boceto_v0.1.html` | v0.1 | Boceto aprobado de la pantalla del constructor (dibujo fijo); solo referencia, no va al sitio |
| `despiece-graficas.js` | v1.0 | Sin cambios |
| `despiece-visual.js` | v1.0 | Sin cambios |
| `despiece-motor.js` | v1.0 | Sin cambios |
| `firestore_v2_53.rules` | v2.53 | Sin cambios; sin probar en emulador; publicación por confirmar |
| `firebase-config.js` | v1.3 | Sin cambios |
| `logo/transistor/png/audiolink-horizontal-claro-500.png` | — | Logo de la cabecera de los informes |

Todos van en la misma carpeta, con `logo/`. `login.html` no se modifica. Si `despiece-plantillas.js` no carga, el botón "Desde plantilla" no aparece y la app funciona como la v1.4.1. Si carga una versión anterior a la v1.2 sin `esquemaLateral`, la app omite el segundo dibujo. Si `despiece-espacios.js` no carga, el botón "Constructor" no aparece y lo demás sigue igual.

## 2. Qué trae la v1.5 a la v1.6 (entregado)

### 2.1 Plantillas de mueble (Piezas → "Desde plantilla")
Botón junto a "Agregar pieza". Abre una tarjeta con la plantilla **Mesa de noche simple** (caja con tapa, dos laterales, base y fondo trasero; sin cajón, puerta ni entrepaño).

- **Medidas:** ancho total, alto total y fondo. Valores iniciales 450 × 550 × 400 mm // ESTIMADO. Respetan la unidad (mm o cm) del proyecto.
- **Descuento del grosor de lámina** en las uniones: casilla **apagada** por defecto. El grosor sale de la lámina del proyecto (15 mm).
- **Vista previa** antes de aplicar:
  - tabla con cada pieza **sin y con descuento** (la columna activa va en dorado) y el cambio en cada medida;
  - **esquema SVG en corte frontal** que cambia con la casilla: con descuento marca las medidas rebajadas; sin descuento marca con aros rojos lo que se cruzaría; con descuento se agrega un **segundo dibujo en corte lateral** (dónde queda el fondo trasero) (v1.5.2);
  - cada pieza dibujada a escala con `despiece-visual.js`; **tocar un borde pone o quita canto** antes de aplicar.
- **Aplicar:** si el proyecto ya tiene piezas, **pregunta cada vez** (reemplazar, agregar al final o cancelar). Si solo está la pieza vacía de un proyecto nuevo, reemplaza sin preguntar. Al agregar al final se descartan las piezas vacías.
- **Se guarda** en `plantilla`: `{id, version, medidas:{ancho,alto,fondo}, descontar, tapa, base, fondo, grosor}` (`base`: `entre` | `fuera`; `fondo`: `dentro` | `fuera`; si faltan, se toman `entre` y `dentro`). Reabrir la plantilla trae esas medidas y opciones. Al agregar varias plantillas, `plantilla` guarda solo la última.
- **Campos nuevos en cada pieza:** `rol` (lateral, tapa, base, fondo) y `matRol` (`principal` o `fondo`). En esta versión **todo se corta del mismo material** (RH 15 mm, `materialId` m1): el fondo trasero se cotiza como RH 15. `matRol` queda listo para el segundo material.

### 2.2 Reglas de la mesa de noche (// ESTIMADO, por confirmar con el almacén)
Con W = ancho, H = alto, D = fondo, t = grosor de la lámina. Sin descuento: lateral H × D · tapa W × D · base W × D · fondo trasero W × H. Con descuento, cada pieza pierde según sus vecinas:

| Pieza | Medida con descuento |
|---|---|
| Lateral ×2 | alto = H − t (tapa encima) − t (base por fuera) · fondo = D − t (fondo pegado atrás) |
| Tapa ×1 | ancho = W (encima) o W − 2t (entre los laterales) · fondo = D − t (fondo pegado atrás) |
| Base ×1 | ancho = W − 2t (entre los laterales) o W (por fuera, los laterales apoyan sobre ella) · fondo = D (fondo embutido) o D − t (fondo pegado atrás) |
| Fondo trasero ×1 | embutido (W − 2t) × (H − 2t) · pegado atrás W × H |

**Corrección de la v1.5.2:** con el fondo embutido (entre la base y la tapa) la base llega hasta atrás y mide D completo; hasta la v1.5.1 medía D − t. Con valores iniciales es la **única medida distinta** de la v1.5.1 (base 420 × 400 en vez de 420 × 385). Los proyectos ya guardados no cambian, porque guardan sus piezas. Por confirmar con el almacén (3.3).

Con 450 × 550 × 400 y t = 15 (lateral · tapa · base · fondo trasero):

| Tapa | Base | Fondo | Lateral | Tapa | Base | Fondo trasero |
|---|---|---|---|---|---|---|
| encima | entre | dentro (valores iniciales) | 535 × 400 | 450 × 400 | 420 × 400 | 420 × 520 |
| encima | entre | fuera | 535 × 385 | 450 × 385 | 420 × 385 | 450 × 550 |
| encima | fuera | dentro | 520 × 400 | 450 × 400 | 450 × 400 | 420 × 520 |
| encima | fuera | fuera | 520 × 385 | 450 × 385 | 450 × 385 | 450 × 550 |
| entre | entre | dentro | 550 × 400 | 420 × 400 | 420 × 400 | 420 × 520 |
| entre | entre | fuera | 550 × 385 | 420 × 385 | 420 × 385 | 450 × 550 |
| entre | fuera | dentro | 535 × 400 | 420 × 400 | 450 × 400 | 420 × 520 |
| entre | fuera | fuera | 535 × 385 | 420 × 385 | 450 × 385 | 450 × 550 |

Construcción supuesta por defecto: la base queda entre los laterales, al ras del piso; el fondo trasero va embutido entre los laterales, entre la base y la tapa, al ras de atrás.

**Cantos propuestos (editables antes de aplicar):** lateral, frente (L1) · tapa, frente y los dos lados (L1, A1, A2) · base, frente (L1) · fondo trasero, ninguno.
**Veta propuesta:** laterales y tapa respetan la veta; base y fondo trasero giran libre.

### 2.3 Selectores de unión: Tapa (v1.5.1), Base y Fondo trasero (v1.5.2)
Aparecen solo con la casilla de descuento encendida. Son **opcionales mientras el usuario decide** cómo se arma su mueble; con los valores iniciales la construcción es la de la v1.5.

| Selector | Valor inicial | Otra opción | Campo |
|---|---|---|---|
| Tapa | Encima de los laterales | Entre los laterales | `plantilla.tapa` (`encima` \| `entre`) |
| Base | Entre los laterales | Bajo los laterales | `plantilla.base` (`entre` \| `fuera`) |
| Fondo trasero | Embutido entre los laterales | Pegado atrás, cubriendo | `plantilla.fondo` (`dentro` \| `fuera`) |

La tabla de comparación y los dos esquemas usan las opciones elegidas. Idea más general, **no recomendada por ahora:** un "−t" libre por lado de cada pieza.

### 2.4 Lo entregado antes (v1.4 / v1.4.1), sin cambios
- **Cabecera común** en los cuatro informes (plano de corte, lista del almacén, cotización, informe interno) con la función `encabezado()`: logo, ciudad y teléfono a la izquierda; fecha, nombre de contacto, correo y (en la cotización) número a la derecha; regla de carpintero del editor debajo.
- **Ajustes:** datos de marca (nombre, nombre de contacto, teléfono, correo, ciudad), **condiciones de la cotización** iniciales (validez 15 días; pago 50 % de anticipo y saldo contra entrega; entrega vacía; todo // ESTIMADO) y **depurador de fotos** solo para el equipo interno.
- **Datos de la cotización** (Reportes del proyecto): número, nombre del mueble, medidas, acabado, incluye, no incluye, validez, pago, entrega, garantía y selectores de tabla de piezas, firma y total claro (los tres apagados). Foto opcional.
- **Cotización:** cabecera → foto → ficha → incluye / no incluye → tabla de piezas (opcional) → valor total (oscuro por defecto, claro opcional) → condiciones → firma (opcional). Sin costos internos, margen, sobrantes ni gráficas.
- **Foto:** una por proyecto, reducida a 1600 px (ESTIMADO), subida a Cloudinary (cloud `mqwgjh3u`, preset `MUEBLES` sin firma, carpeta `muebles`, nombre `despiece_<id>_<fecha>`). En Firestore solo el enlace y el nombre (`cot.foto`, `cot.fotoId`). Duplicar un proyecto **no** copia la foto.
- **Depurador (opción A):** fotos cambiadas, quitadas o de proyectos borrados pasan a "Por borrar en Cloudinary", guardada en el navegador (`localStorage`, clave `despiece_por_borrar_v1`), solo tras guardar el proyecto. Solo equipo interno y no en "Ver como". Limitación: no ve las fotos cambiadas desde otros dispositivos.
- Cálculo, costos, plano interactivo, gráficas, CSV, acceso, motor y reglas: sin cambios desde la v1.3.

### 2.5 Constructor de muebles (v1.6 con `despiece-espacios.js` v0.1) (entregado)
Botón **"Constructor"** junto a "Desde plantilla" (solo si cargan `despiece-plantillas.js` y `despiece-espacios.js`). "Desde plantilla" quedó como en la v1.5.2, salvo que al abrirla se cierra el constructor.

- **Pantalla:** tarjeta arriba de la lista de piezas. En escritorio, datos a un lado y dibujo al otro (el dibujo queda fijo y se desplaza por dentro si es alto). En teléfono, mini corte frontal fijo arriba y dibujo grande abajo. Las medidas se escriben en la unidad del proyecto; internamente todo en mm.
- **Datos:** la caja (ancho, alto, fondo, y selectores de tapa, base y fondo trasero; el constructor **siempre usa el grosor** de la lámina), entrepaños (altura desde el piso y retiro del frente) y divisiones verticales (posición desde la izquierda). Con divisiones, cada entrepaño tiene selector de **espacio** ("todos" por defecto, que genera un entrepaño por espacio). Fila nueva de entrepaño: altura a la mitad del alto y retiro 20 mm // ESTIMADO. División nueva: centrada // ESTIMADO. **La puerta no aparece** hasta que esté hecha.
- **Dibujo en vivo:** cortes frontal y lateral con medidas escritas, alto libre de cada hueco, avisos con aros rojos y tabla "Piezas que salen" con su canto. Se recalcula 150 ms después de la última tecla y solo si algún dato cambió.
- **Avisos:** de error (bloquean "Aplicar"): entrepaño fuera de la caja, retiro inválido, espacio inexistente, cruce entre entrepaños, división fuera del ancho útil o cruzada; de aviso (no bloquean): hueco o espacio de medida 0. No hay mínimo útil; solo avisa con 0. Los textos de los avisos salen siempre en mm, aunque el proyecto esté en cm.
- **Aplicar al proyecto:** mismo flujo de la plantilla (reemplazar, agregar al final o cancelar, preguntando cada vez). Las piezas llevan `rol` (lateral, tapa, base, fondo, entrepano, division) y `matRol` `principal`. Cantos propuestos: entrepaño y división, frente (L1), **no editables en la tarjeta** (se ajustan después en la lista de piezas). Veta: respetar.
- **Se guarda** en el campo nuevo `diseno` del proyecto: `{version, caja:{ancho,alto,fondo}, grosor, tapa, base, fondo, entrepanos:[{altura,retiro,espacio}], divisiones:[{pos}]}`. Reabrir el constructor lo trae. `plantilla` no cambia. Las reglas v2.53 no restringen campos (sin probar en emulador).
- **Reglas (// ESTIMADO, por confirmar con el almacén):** interior útil ancho W − 2t, alto H − 2t, fondo D − t. Entrepaño: largo = ancho del espacio, fondo = D − t − retiro. División: alto = H − 2t, fondo = D − t. La altura del entrepaño se mide **desde el piso hasta su cara de abajo**; la posición de la división, **desde la cara interior del lateral izquierdo hasta su cara izquierda**. Las 4 piezas de la caja salen de `DespiecePlantillas.generar()` con el descuento encendido, así que no pueden diferir de la tabla de 2.2.
- **Comprobado en Node:** las 8 combinaciones de la caja sola coinciden con la tabla de 2.2 y con `generar()`; el entrepaño de 280 mm con retiro 20 sale 420 × 365 con huecos libres de 265 y 240; el cruce de 280 con 290 avisa "se cruzan 5 mm"; ≈ 0,15 ms por cálculo con 40 entrepaños en 4 espacios (en teléfono puede ser 3 a 6 veces más lento).

## 3. Pendientes

### 3.1 Pruebas
Resultado reportado por el usuario sobre las pruebas de v1.2 a v1.4.1 y de la v1.5.2 (2026-11-30): **"ok"**, sin detalle por punto. Lo que sigue **sin verificar** y debe probarse:
- [ ] Subir juntos `despiece.html` v1.6, `despiece-espacios.js` v0.1, `despiece-plantillas.js` v1.2, `despiece-graficas.js`, `despiece-visual.js`, `despiece-motor.js`, `firebase-config.js` y el logo PNG en su ruta.
- [ ] **Plantillas en teléfono (Marto y el jefe):** abrir "Desde plantilla", escribir medidas, alternar el descuento y las opciones de tapa, base y fondo trasero, tocar bordes de las piezas a escala, aplicar, calcular. Mirar el tamaño de las piezas a escala y de **los dos esquemas** (frontal y lateral) en pantalla pequeña, y si se siente lento al escribir las medidas (el redibujo de la vista previa no se ha medido en teléfono).
- [ ] Revisar que con las opciones iniciales la base salga 420 × 400 y que las 8 combinaciones coincidan con la tabla de 2.2.
- [ ] Aplicar la plantilla sobre un proyecto con piezas (reemplazar, agregar, cancelar) y confirmar que persiste al recargar.
- [ ] Comprobar que las medidas generadas coinciden con cómo se arma realmente una mesa de noche en el taller (sección 2.2).
- [ ] **Constructor (v1.6):** en teléfono, ver si el mini corte frontal se queda fijo arriba (si un contenedor de la app corta el `sticky`, no se queda); en escritorio, el dibujo fijo con desplazamiento interno; escribir medidas y sentir si se siente lento; agregar y quitar entrepaños y divisiones; provocar un cruce y ver el aro rojo y "Aplicar" bloqueado; aplicar sobre un proyecto vacío y sobre uno con piezas (reemplazar, agregar, cancelar).
- [ ] **Constructor, guardado:** con Firebase real y las reglas v2.53, guardar, recargar y reabrir el constructor (campo `diseno`); abrir un proyecto viejo sin `diseno`; probar en un proyecto en cm.
- [ ] Cotización: imprimir desde teléfonos, también en blanco y negro; total oscuro y claro; la regla de la cabecera.
- [ ] Foto: que `MUEBLES` admita subida sin firma, carpeta `muebles`, nombre `despiece_…`, y que se vea en la cotización impresa.
- [ ] Depurador: cambiar y quitar una foto, borrar un proyecto con foto; confirmar que don July no ve el depurador.
- [ ] Gráficas en Resultado, Costos e informe interno. Decidir si con una sola lámina se muestra una sola barra.
- [ ] Guardar los cuatro reportes en PDF (con colores) y descargar el CSV.
- [ ] Confirmar que los valores sugeridos (validez 15 días, pago 50 %) son los que quiere.

### 3.2 Antes del uso real
- [ ] Confirmar que las reglas v2.53 están publicadas sobre la versión vigente.
- [ ] Un usuario autorizado ve solo lo suyo y no lee datos del estudio.
- [ ] Un usuario desactivado pierde el acceso.
- [ ] Ingreso con Google y con correo y contraseña. Antes de entrar con Google con un correo que ya usa contraseña, verificar ese correo.
- [ ] Dominio de Netlify autorizado en Firebase Authentication.
- [ ] Verificar a mano una cotización con cada modo de corte, margen y cobro de lámina.
- [ ] Verificar el canto con y sin descuento.

### 3.3 Con el almacén
| Dato | Valor actual | Confirmado |
|---|---|---|
| Corte de sierra | 4 mm // ESTIMADO | [ ] |
| Refilado por lado | 10 mm // ESTIMADO | [ ] |
| Sobrante de canto por lado | 50 mm // ESTIMADO | [ ] |
| Grosor del canto | 1 mm // ESTIMADO | [ ] |
| Cobro del corte | Por lámina (selector) | [ ] |
| Venta de lámina | Completa (selector) | [ ] |
| Medida de la lámina | 1830 × 2440 × 15 mm | [ ] |
| Medidas iniciales de la mesa de noche | 450 × 550 × 400 mm // ESTIMADO | [ ] |
| Construcción de la mesa de noche (2.2) y cantos propuestos | // ESTIMADO | [ ] |
| Con el fondo embutido, ¿la base llega hasta atrás (D) o se queda antes (D − t)? | D // ESTIMADO (v1.5.2) | [ ] |
| Cómo cobra el almacén la lámina delgada del fondo (completa, por área o por pieza) | sin dato; decide si se hace el segundo material | [ ] |
| Retiro del frente del entrepaño y luz de la puerta | retiro 20 mm y luz 3 mm // ESTIMADO (el retiro ya está en el constructor; la luz, en la puerta del paso 6 de 5.5) | [ ] |
| Altura del entrepaño: ¿se mide hasta la cara de abajo o de arriba? | cara de abajo, desde el piso // ESTIMADO (v1.6) | [ ] |
| Posición de la división vertical: ¿desde el lateral izquierdo o desde el centro? | desde la cara interior del lateral izquierdo // ESTIMADO (v1.6) | [ ] |
| Tipo de puerta (sobrepuesta o embutida) y cómo se mide la sobrepuesta sobre un espacio | por definir en el resumen de la puerta (5.5, paso 6) | [ ] |
| Reglas del cajón (frente, laterales, fondo, correderas, luces) | sin dato; fuera hasta tenerlas | [ ] |
| Elementos de closet y cocina (barra de colgar, zapatero, zócalo o patas, encimera) | sin dato; no incluidos | [ ] |

- [ ] Comparar un mismo despiece con el programa del almacén.

### 3.4 Otros
- [ ] Hablar con el jefe: prueba, préstamo o venta, antes de migrar.
- [ ] Si la app se vende, el logo de la cabecera tendrá que poder cambiarse.
- [ ] Seguridad de Audiolink (aparte): GUIAS2, CATEGORIAS2, SETLISTS2 y CLOUDINARY_PENDIENTES dejan crear a cualquier usuario autenticado.

### 3.5 Limitaciones conocidas
- Plano pequeño con el teléfono en vertical (usar horizontal o zoom).
- El botón "atrás" no cierra la vista ampliada (usar **✕ Cerrar**).
- El acomodo es aproximado: no garantiza el óptimo.
- La lista del depurador es local de cada navegador.
- **Un solo material por proyecto:** casi toda la app usa la primera lámina (`P.laminas[0]`). El fondo trasero de la plantilla se cotiza como RH 15 mm (más caro y pesado que una lámina delgada) mientras el segundo material siga en pausa.
- `plantilla` guarda solo la última plantilla aplicada.
- El descuento de grosor de la plantilla es solo de la plantilla: no es el "descuento de canto" del motor, que no se toca.
- **Constructor v1.6:** una sola caja, con columnas de piso a tapa y entrepaños dentro de cada columna; no caben todavía cajones arriba con puertas abajo, ni divisiones solo en una parte del alto (lo resuelve el modelo de espacios anidados de 5.5). Sin puerta ni cajón. Los textos de los avisos van en mm aunque el proyecto esté en cm.

## 4. Decisiones vigentes

- **Acceso:** instancia Firebase `despiece`; Google o correo y contraseña existentes; correo verificado y ficha activa, o equipo interno; cada usuario ve lo suyo y el equipo interno ve todo en solo lectura y administra usuarios; sin modo offline.
- **Diseño:** Oro Profundo con toques de carpintería; switch de pared; llave `despiece_tema`; uso principal en teléfono; sin menú de Audiolink. Cabecera de informes con la regla del editor.
- **Cálculo:** corte de lado a lado; veta de lámina sin veta (inicial), a lo largo o a lo ancho; pieza respeta veta o gira libre; medidas finales con canto; descuento de canto opcional apagado; un material en pantalla (cambiará en la v1.6).
- **Costos:** lámina, canto por metro, corte (por lámina inicial, por corte o fijo), herrajes, mano de obra, transporte y margen (sobre costo inicial o sobre venta); pesos sin decimales ni IVA; cotización con total único.
- **Cotización:** total oscuro por defecto con opción de claro; tabla de piezas y firma apagadas por defecto; foto opcional.
- **Fotos:** Cloudinary, preset `MUEBLES`, carpeta `muebles`; depurador local (opción A) solo para el equipo interno.
- **Plantillas (decididas con el usuario):**
  - Al aplicar sobre un proyecto con piezas, **pregunta cada vez**.
  - Los cantos típicos son una **propuesta modificable**.
  - El descuento del grosor de lámina en las uniones es **opcional** (apagado por defecto).
  - Se empieza con **una sola plantilla** (mesa de noche simple) para abrir camino; añadir otras es trabajo pequeño dentro de `despiece-plantillas.js`.
  - Las opciones de unión de **tapa, base y fondo trasero** son opcionales y se guardan en `plantilla`; los valores iniciales reproducen la construcción de la v1.5. Corrección de la base con fondo embutido: ver 2.2.
  - **Segundo material (antes v1.6): EN PAUSA** por decisión del usuario, hasta saber cómo cobra el almacén la lámina delgada.
  - **Prioridad actual del usuario:** más opciones y mejor interacción con las plantillas, sin que se sienta lenta. Las decisiones de diseño (entrepaño, puerta, etc.) deben ser **optativas y editables por proyecto**, y la app debe servir siempre.
  - **El motor no se toca.** Medición en Node (servidor, no teléfono): 6 piezas ≈ 20 ms · 24 ≈ 9 ms · 62 ≈ 30 ms · 113 ≈ 65 ms · 161 ≈ 105 ms. En un teléfono puede ser 3 a 6 veces más lento. La lentitud posible está en el redibujo de la vista previa de la plantilla (se reconstruye entera en cada tecla), no en el motor; sin medir en teléfono.
  - **Dirección del constructor de muebles:** ingreso de datos con **dibujo que evoluciona en vivo, solo visualización**; datos y dibujo se complementan y se verifican; la mesa de noche es el punto de partida de los bocetos. La interacción táctil y las fórmulas libres quedan para después, sobre los mismos datos (ver 5.5).
  - **Constructor (decidido el 2026-11-30):** botón aparte "Constructor", sin fusionarlo con "Desde plantilla" (se podrá absorber cuando esté validado); la puerta no aparece hasta el paso 6; los cantos no se editan en la tarjeta del constructor; el constructor siempre usa el grosor de la lámina.
  - **Modelo de espacios anidados (decidido el 2026-11-30):** el interior de la caja es un espacio que se parte con un entrepaño (horizontal) o una división (vertical), y cada mitad se puede partir otra vez; un espacio sin partir (hoja) es donde van la puerta y el cajón. Las **medidas son absolutas** (altura desde el piso, posición desde el lateral izquierdo, aunque el panel esté dentro de un espacio chico) y el motor avisa si la posición cae fuera del espacio donde está. La v0.2 sigue aceptando los datos de la v0.1 (convertidos al árbol por dentro) para que los diseños guardados por la v1.6 abran igual.
  - **Puerta y cajón son módulos que se aplican a un espacio**, no a "la mesa de noche", para servir en cualquier mueble. **Varios cuerpos** (closet por módulos, cocina) se dejan para cuando aparezca un mueble real que los necesite.
- **Módulos reutilizables:** `despiece-visual.js`, `despiece-graficas.js`, `despiece-plantillas.js` y `despiece-espacios.js` quedan propuestos como bloques estándar al validarse en uso real. Cualquier cambio a un módulo ya validado se consulta antes (el cambio de `despiece-espacios.js` v0.1 a v0.2 se consultó y quedó aprobado el 2026-11-30).

## 5. Próximos pasos y opciones (lo no marcado como HECHO o entregado no está escrito)

### 5.1 Segundo material — EN PAUSA (antes, versión v1.6)
Pausado porque **depende de cómo cobra el almacén la lámina delgada**: un fondo de mesa de noche mide cerca de 0,22 m²; si la venden completa, un segundo material puede salir más caro que cortarlo de la misma RH.

El motor **ya soporta varias láminas** (cada pieza lleva `materialId`). `despiece.html` usa `P.laminas[0]` en: `calcular`, `costear`, `tMaterial`, `tCostos`, lista del almacén, cotización, informe interno, CSV y dibujo de la veta de las piezas (`plGrosor` y `defectos()` se quedan con la lámina 1). Resumen propuesto, **sin aprobar**:
- hasta **2 materiales** por proyecto (botón "Agregar segundo material", se puede quitar); el segundo nace como **copia del primero** y el usuario lo edita (no se inventan medidas ni precios);
- selector de material en cada pieza, visible solo con 2 láminas; al quitar el segundo, sus piezas pasan al primero con confirmación;
- costos por material: una fila de "Lámina" por material, con su precio y su cobro (completa o proporcional); el corte "por lámina" cuenta las láminas de ambos; el canto no cambia;
- informes: bloque de material por cada uno en la lista, ambos en la cotización, valor de lámina con el precio de cada material en el informe interno, columna "Material" en el CSV solo con 2;
- plantilla: `matRol: 'fondo'` va al segundo material si existe, si no al primero;
- el descuento de grosor de la plantilla sigue usando el grosor de la lámina principal;
- verificación antes de entregar: proyecto de 1 material debe dar exactamente lo mismo que la v1.5.2; comparar cifras con 2 materiales.
Es un cambio grande sobre la lógica de costos: su propio resumen y aprobación antes de escribir código. Los proyectos guardados deben seguir abriendo igual.

### 5.2 Selectores por unión en la plantilla — HECHO (v1.5.2)
Base y fondo trasero con sus dos opciones, segundo dibujo en corte lateral y corrección de la base (ver 2.2 y 2.3). Pendiente: confirmar las construcciones con el almacén.

### 5.3 Tamaño de hoja y de letra al imprimir o guardar PDF
**El usuario lo mencionó al inicio** ("ajustes de impresión") y quedó sin hacer. Concepto, por aprobar:
- **Dos selectores independientes** en la barra de la vista previa: **Hoja** (Carta por defecto, A5 y, si se quiere, A4) y **Letra** (Pequeña, Normal, Grande; porcentajes ESTIMADOS, por ejemplo 90 / 100 / 115 %).
- Se aplican a los **cuatro informes**; el CSV no cambia.
- La hoja cambia el tamaño de página del PDF o de la impresión y el ancho de la vista previa. La letra escala textos y tablas; el logo y el plano se ajustan al ancho de la página.
- Se recuerdan **por dispositivo** (como el tema), no por proyecto. Posible extra: preguntar el tamaño al imprimir una cotización.
- Cuidados: en A5 el plano de corte y la cotización pueden pasar a más páginas; los límites de altura de la foto y del plano deben depender de la hoja.
- **Limitación por comprobar:** en teléfonos (sobre todo Safari en iPhone) el papel lo elige el cuadro de impresión del sistema. Probar en los teléfonos de Marto y del jefe antes de prometerlo.

### 5.4 Otras ideas (sin decidir)
- **Vista armada y desarmada en SVG** (isométrica) con la misma geometría y el campo `rol` de cada pieza; podría acompañar o reemplazar la foto en la cotización.
- **"Guardar mi proyecto como plantilla":** copia fija de la lista de piezas, sin reglas. Sencillo; distinto del constructor.
- **Más plantillas** (librero, closet, escritorio): con el constructor de 5.5 dejan de ser trabajo de código.

### 5.5 Constructor de muebles: datos + dibujo en vivo — EN CURSO (pasos 1 a 3 entregados; modelo de espacios anidados aprobado)
**Origen:** el usuario quiere "algo interactivo que permita armar lo que sea" y que las opciones (entrepaño, puerta) sean optativas y editables por proyecto. Se descartó programar cada mueble a mano. Se evaluaron: (a) plantillas por fórmulas, (b) lienzo libre para arrastrar paneles (descartado: es un CAD pequeño, difícil con el dedo), (c) subdividir espacios tocando, y (d) **la elegida: ingresar datos y ver el dibujo evolucionar automáticamente, sin interacción, solo visualización.** Los datos mandan y el dibujo verifica.

**Estado:** boceto aprobado (2026-11-30) · motor de espacios v0.1 y pantalla v1.6 entregados (2.5), pendientes de la prueba del usuario · modelo de espacios anidados aprobado (abajo).

**El modelo actual (v0.1) y su límite.** Una caja con columnas de piso a tapa y entrepaños dentro de cada columna. No caben muebles comunes como cajones arriba y puertas abajo, o una división solo en una parte del alto. Los cajones casi siempre se apilan, así que el límite pesa antes de lo que parece.

**Modelo aprobado: espacios que se pueden partir de nuevo (motor v0.2).**
- El interior de la caja (ancho W − 2t, alto H − 2t, fondo D − t) es el **espacio raíz**.
- Un espacio se **parte** con un entrepaño (corte horizontal) o con una división (corte vertical). Cada mitad es un espacio nuevo que se puede partir otra vez. Un espacio sin partir es una **hoja**; en las hojas irán la puerta y el cajón.
- Lo que hoy es una lista de divisiones y de entrepaños por columna es un caso particular del árbol.
- **Medidas absolutas** (altura del entrepaño desde el piso hasta su cara de abajo; posición de la división desde la cara interior del lateral izquierdo). El motor avisa si la posición cae fuera del espacio donde está, si dos paneles se cruzan o si un espacio queda sin medida. Retiro del frente por entrepaño, valor inicial 20 mm // ESTIMADO.
- **Piezas:** cada tablero toma el ancho o el alto de su espacio (una división ya no mide siempre el alto completo, sino el del espacio donde está). Mismo formato de pieza de hoy.
- **Compatibilidad:** la v0.2 acepta los datos de la v0.1 (lista de entrepaños y de divisiones) y los convierte al árbol por dentro; las 78 pruebas actuales deben seguir pasando. Los diseños guardados por la v1.6 abren igual.
- **Pruebas nuevas (Node):** casos anidados (cajonera con puertas abajo, división solo arriba), cruces y espacios sin medida; después, comparación con una medida real del almacén (el criterio de éxito es la comparación medida, no prometer que sea idéntico).

**Puerta, cajón y otros muebles.** Puerta y cajón serán **módulos que se aplican a un espacio** (un rectángulo con ancho y alto), no a "la mesa de noche"; así sirven en cualquier mueble y en cualquier espacio. Reglas de la puerta propuestas (ESTIMADO, editables por proyecto), planteadas para la caja completa: embutida, ancho de cada hoja = (ancho − 2t − luz × (hojas + 1)) / hojas y alto = alto − 2t − 2 × luz; sobrepuesta, ancho de cada hoja = (ancho − luz × (hojas − 1)) / hojas y alto = alto − luz. Al aplicarlas a un espacio, **cómo se mide la sobrepuesta** (cubre los cantos de los tableros vecinos) se define en el resumen del paso 6. Valores iniciales: luz 3 mm. Cantos propuestos: puerta, los cuatro lados. Veta: respetar. Material: principal. **Cajón: fuera hasta tener reglas del almacén.**
- **Closet, cocina y modulares** usan los mismos ingredientes (entrepaños, divisiones, puertas, cajones). Lo que cambia: un closet es una caja alta con muchos espacios y elementos extra (barra de colgar, zapatero); una cocina o un mueble modular son **varios cuerpos** (alacena, base, columna), uno junto a otro, con zócalo o patas y encimera. Los elementos extra y los varios cuerpos **no están incluidos**; sus reglas quedan // ESTIMADO hasta medirlas con el almacén.

**Dibujo en vivo:** corte frontal y lateral con medidas escritas y avisos con aros rojos. El dibujo comprueba que lo ingresado sea **coherente**; no comprueba que el almacén lo arme así. En el modelo nuevo numera los espacios y muestra el ancho y alto libres de cada hoja.

**Por qué:** se ve y se toca sin escribir fórmulas; las reglas salen de la geometría; las piezas salen en el mismo formato de hoy, así que "Aplicar al proyecto", costos e informes no cambian; más adelante tocar un espacio del dibujo puede abrir la fila de datos que lo define (nada se tira); las fórmulas libres quedan como opción avanzada (con evaluador propio, sin `eval`).

**Límites:** solo paneles rectos con cortes rectos; un solo fondo (profundidad) para todo el mueble.

**Entrega por pasos (revisada el 2026-11-30):**
1. **Boceto de la pantalla** con la mesa de noche — HECHO y aprobado.
2. **Motor de espacios v0.1** en Node, probado contra la mesa de noche actual — HECHO (78 pruebas).
3. **Pantalla con dibujo en vivo** (`despiece.html` v1.6) — HECHO; falta que el usuario la pruebe.
4. **Motor de espacios v0.2** (árbol de espacios, compatible con la v0.1, con sus pruebas en Node) — **SIGUIENTE**. No toca `despiece.html`; se devuelve para aprobar antes de la pantalla.
5. **Pantalla v1.7:** las tarjetas "Entrepaños" y "Divisiones" pasan a una sola tarjeta "Espacios" (cada espacio libre muestra su ancho y alto libres y los botones "Partir con entrepaño" y "Partir con división"); el dibujo numera los espacios; `diseno` guarda el árbol (lee también el formato anterior). Resumen y aprobación antes de escribir código.
6. **Puerta sobre un espacio** (resumen y reglas por aprobar).
7. **Cajón** (cuando el almacén dé las reglas).
8. Después: tocar para editar, guardar mis diseños como plantillas propias y varios cuerpos.

**Incluye la optimización de la vista previa** (hecha en la v1.6 para el constructor): esperar ~150 ms tras la última tecla antes de redibujar y no redibujar si nada cambió. La vista previa de "Desde plantilla" sigue reconstruyéndose entera en cada tecla. **Reemplaza** la v1.3 de entrepaños y puerta fijos que se resumió (no se aprobó ni se escribió).

### 5.6 Orden sugerido
1. Probar la v1.6 (3.1) y confirmar con el almacén las reglas de la mesa de noche y del constructor (3.3).
2. Motor v0.2 de espacios anidados (5.5, paso 4) y, aprobado, la pantalla v1.7.
3. Puerta sobre un espacio, y después el cajón.
4. A elegir: segundo material (5.1, si el almacén aclara el cobro de la lámina delgada) o ajustes de impresión (5.3).

## 6. Datos y módulos

| Colección | Contenido |
|---|---|
| `despiece_usuarios/{correo}` | nombre, activo |
| `despiece_proyectos/{id}` | dueno, cliente, lámina, parámetros, piezas (con `rol` y `matRol` si vienen de plantilla), costos, **cot** (datos de la cotización, foto y selectores), **plantilla** (`{id, version, medidas, descontar, tapa, base, fondo, grosor}` o `null`), **diseno** (constructor, v1.6; ausente si no se usó), fechas |
| `despiece_config/{correo}` | valores por defecto, unidad, datos de marca (incluye `contacto`), condiciones |

| Módulo | API |
|---|---|
| `despiece-visual.js` | `color`, `pieza`, `plano`, `limpiar` |
| `despiece-graficas.js` | `material(resultado, op)`, `costos(filas, op)`, `margen(datos, op)` |
| `despiece-espacios.js` | `calcular(datos, op)` → `{ok, aplicable, avisos, piezas, interior, columnas, espacios, geometria}`; `datos = {caja:{ancho,alto,fondo}, grosor, tapa, base, fondo, entrepanos:[{altura,retiro,espacio}], divisiones:[{pos}]}`; todo en mm; necesita `despiece-plantillas.js` (la v0.2 amplía a espacios anidados) |
| `despiece-plantillas.js` | `lista()`, `generar(id, medidas, op)`, `comparar(id, medidas, op)`, `esquema(id, medidas, op)`, `esquemaLateral(id, medidas, op)`; `op = {grosor, descontar, tapa, base, fondo, cantos, fmt}`; todo en mm |

El detalle está en la cabecera de cada archivo. Local del navegador: `despiece_tema` y `despiece_por_borrar_v1`. Las reglas v2.53 no restringen los campos de `despiece_proyectos`, así que `rol`, `matRol`, `plantilla` y `diseno` no exigen cambiarlas (sin probar en emulador).

## 7. Cómo retomar

En un chat nuevo adjuntar este plan, `despiece.html` v1.6, `despiece-espacios.js` v0.1, `prueba-espacios.js`, `despiece-plantillas.js` v1.2, `despiece-motor.js`, `despiece-visual.js`, `despiece-graficas.js`, `firebase-config.js` y, si se va a tocar la foto, `acotador.html`. Las reglas y el boceto no hacen falta. Mensaje:

> Continuamos el Despiece RH según el plan v1.8. Resultados de mis pruebas de la v1.6: ____. Quiero avanzar con el motor de espacios v0.2 (espacios anidados, sección 5.5, paso 4). Preséntame el resumen antes de escribir código.

## Historial
- v1.0 (2026-11-28): primer plan.
- v1.1 (2026-11-28): acceso, diseño y cálculo; visor de vista previa.
- v1.2 (2026-11-28): decisiones finales, motor v1.0 y reglas v2.53.
- v1.3 (2026-11-29): app v1.2 y módulo visual v1.0 entregados.
- v1.4 (2026-11-29): app v1.3 y gráficas v1.0 entregadas; cabecera común y nueva cotización definidas.
- v1.5 (2026-11-29): app v1.4.1 entregada (cabecera con la regla del editor, cotización con foto, depurador local y total claro u oscuro); ideas de hoja y letra, y de mueble armado con plantillas.
- v1.6 (2026-11-29): app v1.5.1 y `despiece-plantillas.js` v1.1 entregados (mesa de noche con descuento de grosor opcional, comparación, esquema en corte, canto editable y opción de tapa); decididos el orden (segundo material en la v1.6 de la app), la pregunta cada vez y los cantos propuestos; quedan pendientes los selectores de base y fondo trasero y los ajustes de impresión.
- v1.7 (2026-11-29): app v1.5.2 y `despiece-plantillas.js` v1.2 entregados (selectores de base y fondo trasero, segundo dibujo en corte lateral, corrección de la profundidad de la base con fondo embutido); segundo material en pausa hasta saber el cobro de la lámina delgada; medición del motor (no se toca); decidida la dirección del constructor de muebles con datos y dibujo en vivo (5.5), con la mesa de noche como punto de partida del boceto.
- v1.8 (2026-11-30): pruebas de la v1.5.2 reportadas "ok"; boceto del constructor aprobado; `despiece-espacios.js` v0.1 (78 pruebas en Node) y `despiece.html` v1.6 (botón "Constructor", dibujo en vivo, campo `diseno`) entregados; decidido el modelo de espacios anidados (medidas absolutas, compatibilidad con la v0.1, puerta y cajón como módulos que se aplican a un espacio, varios cuerpos para después); siguiente: motor v0.2.
