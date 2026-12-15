/* DESPIECE RH · despiece-vistas.js · v1.26
   CHANGELOG
   v1.26 · NOMBRE Y ROLES PARA EL ARMARIO DEL CATÁLOGO (aprobado: «dale»). Campo OPCIONAL `nombre` por caja: si viene, es el nombre que se muestra (chips, información); sin él, todo igual que antes. Roles nuevos solo de color: puerta, frente, barra. Nada más cambia.
   v1.25 · EJES TIPO AUTOCAD EN VEZ DEL CUBO (aprobado por Marto: «deja solo los ejes en el lado inf. izq. como en autocad» y «ok» al resumen). También corrige que en el 3D ampliado (⤢) del boceto el cubo salía gigante: la regla `#b3.full .vv-is svg` del boceto le ganaba en tamaño; ahora las reglas de tamaño y posición llevan !important (no se toca el boceto).
     - Se quita el cubo con sus caras y nombres. Quedan solo tres ejes desde un mismo origen (SVG .vv-ejes, 72 px // ESTIMADO, esquina inferior izquierda, sin clics) que giran con la misma cámara del 3D (rot(CAM.is)).
     - Nombres como el panel del boceto: X = ancho (rojo), Y = fondo, hacia atrás de la mesa (verde), Z = altura, hacia arriba (azul). Colores clásicos de AutoCAD // ESTIMADO. Cada eje lleva punta de flecha y su letra; si apunta casi hacia la cámara (largo proyectado < 0,14 // ESTIMADO) se dibuja como un círculo con su letra.
     - El texto «mira: …» de la línea de estado (v1.24, parte A) SE QUEDA igual.
     Cambian: cuboOri() → ejesOri() (2 llamadas) y su CSS. Nada más: datos(), selección, cotas, miniaturas, orden de caras y la v1.23 NO cambian. // POR VERIFICAR en pantalla real (tamaño de los ejes, letras, Opera).
   v1.24 · ORIENTACIÓN EN EL 3D (aprobado por Marto: «C con A» y «ok» al resumen): dos ayudas para saber desde dónde se mira respecto de las miniaturas.
     C) CUBO DE ORIENTACIÓN: un SVG propio (clase .vv-cubo, 96 px // ESTIMADO) en la esquina inferior izquierda del 3D, sin clics (pointer-events none). Usa la MISMA cámara del 3D (rot(CAM.is)), así que gira con la mesa. Dibuja solo las caras que miran a la cámara, con el color y el nombre de su miniatura: Frente (azul), L. Izq (verde), L. Der (rosa), Atrás (violeta), Planta (cian); el rótulo solo sale si la cara se ve lo bastante grande (área ≥ 1,3 de 4 // ESTIMADO).
     A) TEXTO «mira:» en la línea de estado, junto al giro y la altura: lista las caras que se ven con claridad (laterales con f ≥ 0,34, ≈ 20° // ESTIMADO; Planta con f ≥ 0,86, altura ≈ 60° // ESTIMADO), de la más frontal a la menos.
     CONVENCIÓN DE NOMBRES: igual que las miniaturas. En la página principal el lateral que mira hacia -x es «L. Izq»; en la ventana aparte los cortes laterales se miran desde el lado contrario («Corte L. Izq» mira desde la derecha de la mesa), así que allí los nombres de los dos laterales se intercambian para que la cara que ves coincida con la miniatura que se ve igual. Atrás y Planta no cambian.
     Cambian: función angTxt() (+ miraTxt()), funciones nuevas carasVis() y cuboOri(), una llamada a cuboOri() en dibuja() y en redib(), y CSS (.vv-is con position:relative y las reglas del cubo). Nada más: datos(), selección, cotas, miniaturas, orden de caras y la v1.23 NO cambian (el 3D principal sale idéntico). // POR VERIFICAR en pantalla real (tamaño del cubo, rótulos, ventana aparte, Opera).
   v1.23 · CAJAS CON `g` SIN CARAS INTERNAS Y CONTADOR POR PIEZA (aprobado por Marto: «aprobado todo»; captura de la pata con ventana y muesca: líneas entre los trozos y «3 piezas seleccionadas» para una sola pieza). Solo actúa sobre cajas con `g`; sin `g` todo sale IDÉNTICO a la v1.22.
     A) Dentro de un grupo `g`, la parte de una cara que toca de frente (mismo plano, normal opuesta) a una cara de OTRA caja del mismo grupo es interna: se recorta de la cara (si queda cubierta del todo, la cara no se dibuja). Así no quedan ni su relleno ni su contorno, en sólido ni en Alambre. Resuelve el «Límite conocido» de la v1.22.
     B) La línea «N piezas seleccionadas» cuenta piezas, no cajas: los trozos de un mismo `g` cuentan como una. Con una sola pieza (aunque tenga varios trozos) sale su nombre y su corte, como con una caja suelta.
     Cambian: el armado de caras al inicio de vista() (recorte de caras internas) y dos líneas de dibujo() (contador). Nada más: orden de caras, selección, zonas de toque, cotas y miniaturas no cambian. // POR VERIFICAR en pantalla real.
   v1.22 · PIEZAS CON HUECO SIN COSTURAS (aprobado: «aprobada A»): campo NUEVO y OPTATIVO `g` (grupo) en cada caja de datos(). Las cajas que comparten el mismo `g` se dibujan como UNA sola pieza: las caras del mismo plano y la misma orientación (misma `g`) se tratan como una sola cara y NO se dibujan los bordes que quedan entre ellas (las costuras); solo se dibuja el contorno exterior real, también en el borde dorado de la selección. Sin `g` en ninguna caja todo sale IDÉNTICO a la v1.21 (el código nuevo solo actúa sobre caras con `g`).
     Cambian: el dibujo por caras dentro de dibuja() (las caras con `g` llevan el polígono sin trazo y su contorno visible como líneas: bordes, borde de selección y modo Alambre); no se dibuja el trazo de color de lado (bd) en esas caras. Nada más: orden de caras, selección, zonas de toque, cotas y miniaturas no cambian.
     Además, con `g`: (1) esSel() cuenta como elegida toda la pieza si cualquiera de sus cajas está elegida (se resalta entera aunque se toque un solo trozo); (2) la lista de piezas (chips) muestra UNA entrada por grupo, con el nombre de la caja cuyo id es igual a `g` (o la primera); (3) el rótulo «corte A × B · grosor C» usa la caja envolvente del grupo.
     Límite conocido: en Alambre se ven las caras internas entre cajas del mismo grupo (dos caras opuestas que se tocan); solo se quitan las costuras entre caras del mismo plano. // POR VERIFICAR en pantalla real.
   v1.21 · LA TAPA SE VE EN LA PLANTA EN CORTE (pedido: «no se visualiza la tapa»). Solo con op.plantaCorte encendido y solo en la ventana aparte; apagado, todo igual a la v1.19.
     La pieza que el plano dejó fuera (la tapa) ahora SIEMPRE se dibuja como contorno punteado tenue con un velo muy ligero (clase .fant.fl; dorado si está elegida, como antes) y se puede ELEGIR tocando su contorno; sus zonas de toque entran en el mismo orden «de la cara grande a la pequeña» de la v1.20, así que las patas y travesaños que quedan dentro siguen eligiéndose. Cambian: la lista que recibe fant() para esa miniatura (nueva fantPl()), el dibujo de los contornos fantasma y el orden de las zonas de toque de esa miniatura. Nada más.
   v1.20 · PLANTA COMO CORTE, OPCIONAL (aprobado: «OP. A» y «quiero que se comporte y se vea igual a las otras vistas»). Parámetro nuevo de montar(): op.plantaCorte (apagado por defecto). Apagado, TODO queda idéntico a la v1.19 (despiece.html no cambia).
     Encendido, en la ventana aparte la miniatura de Planta pasa a ser un corte horizontal, igual que Frente, L. Izq y L. Der: el plano cae en la cara INFERIOR de la tapa (la menor altura entre las cajas de rol «tapa») y se conserva lo que queda por debajo; lo que cruza el plano se recorta y su cara cortada lleva el trazo reforzado (clase «cortada»). Patas, travesaños y bases se ven y se eligen como en los otros cortes (misma selección, mismas cotas, mismo rótulo: «Corte planta»).
     La tapa no se dibuja en esa miniatura; si está elegida aparece como contorno fantasma (la misma regla de fant() de los otros cortes). Sin cajas de rol «tapa», o si el plano deja la lista vacía, la Planta queda como en la v1.19. En esa Planta las zonas de toque se ordenan de la cara más grande a la más pequeña, para poder elegir una pata aunque un travesaño pase por encima. Solo cambian cortes(), el rótulo de la Planta y el orden de las zonas de toque de esa miniatura; recorta(), vista(), la isométrica, la pantalla principal y la API (salvo el parámetro nuevo) NO cambian.
     // POR VERIFICAR en pantalla real: la Planta en corte con la mesa del boceto (ventana aparte).
   v1.19 · CORTES LATERALES SIN IDS «lat-izq» / «lat-der» (aprobado: «dale al despiece vistas como propones»). Solo cambia cortes(); despiece.html NO cambia; entrada, API y estilos NO cambian.
          A) Si NINGUNA de las dos piezas con id «lat-izq» y «lat-der» existe, y el diseño tiene al menos dos piezas de rol «lateral», los cortes L. Izq y L. Der usan como laterales de referencia el rol «lateral» más a la izquierda (menor x) y el más a la derecha (mayor x + w). Con una mesa de patas, los planos de corte caen en la cara interior de las patas (antes caían fuera de ellas y los cortes salían casi vacíos).
          B) Si existe cualquiera de los dos ids, o hay menos de dos laterales, el resultado es EXACTAMENTE el de v1.18 (se comprobó contra v1.18 con diseños al azar).
          C) NO se tocó la vista explotada (sigue separando solo «lat-izq» y «lat-der») ni medidasDe(). Si hace falta, otro paso.
          // POR VERIFICAR en pantalla real: los cortes L. Izq / L. Der de la ventana aparte con la mesa del boceto (plano justo en la cara interior de la pata).
   v1.18 · BOTONES DEL VISOR AL TAMAÑO COMPACTO DEL BOCETO (aprobado: «dale como propones», opción A; despiece.html NO cambia; el formato de entrada (xyz) y toda la API NO cambian; solo se añade una regla de estilo):
          A) con ratón (pointer:fine): los iconos de la barra pasan de 44 px a 30 px (icono de 24 a 18 px, borde de 8 a 6 px), el separador de 28 a 20 px, el espacio entre botones de 6 a 4 px, las casillas del panel «Ajustes» de 40 a 28 px y los botones de pieza de 36 a 26 px (letra .78 rem), y el panel «Ajustes» sube de 52 a 40 px para seguir pegado a la barra. Todo // ESTIMADO (mismas cifras que boceto-canvas v0.5).
          B) con pantalla táctil (pointer:coarse) NO cambia nada: siguen los 44 px de siempre.
          C) vale para el visor dentro de la página y para la ventana aparte (la ventana copia los estilos de la página y este bloque va al final de los del visor). No se tocó el árbol ni el formulario que despiece.html aloja en la ventana (sus botones .b siguen como estaban).
          D) boceto-canvas v0.5 ya traía estas mismas cifras en su propio CSS: con este visor quedan repetidas y no estorban.
          // POR VERIFICAR en pantalla real: lectura de los iconos de 30 px en el visor de despiece.html y en su ventana aparte.
   v1.17 · GLOSARIO DE EJES EN LA ENTRADA (aprobado: «todo como propones» / «dale de una a lo que falta»; el formato guardado NO cambia):
          A) datos(cajas, aviso) ahora recibe las cajas con la convención de Marto: x = ancho, y = PROFUNDIDAD (frente → atrás), z = ALTURA (piso → arriba). w va con x, d con y y h con z (los tamaños no cambian de nombre). Antes: y = altura y z = profundidad.
          B) La conversión se hace en un solo sitio, en la entrada de datos(): se intercambian y ↔ z y se guarda la lista en el formato interno de siempre. TODO lo demás (giro, proyección, cortes, cotas, selección, miniaturas, ventana aparte, división móvil, color) NO se tocó: sigue leyendo y = altura y z = profundidad por dentro. El renombrado interno queda como paso aparte, más adelante.
          C) Nueva constante DespieceVistas.EJES = 'xyz': quien llama puede preguntarla para saber qué formato espera este visor (despiece.html v2.16 y boceto-canvas v0.4 la usan para seguir funcionando con un visor anterior).
          D) CAMBIO QUE ROMPE: una página que pase cajas del formato viejo (y = altura) a este visor las verá torcidas (laterales acostados). Se entrega junto con despiece.html v2.16 y boceto-canvas v0.4, que ya pasan el formato nuevo.
          // POR VERIFICAR en pantalla real: las puertas y frentes sobrepuestos llegan con y = −grosor (delante de la caja); por dentro el visor los recibe con z negativa, como en v1.16.
   v1.16 · MISMA ESCALA EN LAS CUATRO MINIATURAS DE LA PÁGINA (aprobado: «dale a todo»; despiece.html NO cambia; el formato guardado NO cambia):
          A) Frente, L. Izq, L. Der y Planta de la pantalla principal ya no se ajustan cada una a su marco: las cuatro comparten el mismo encuadre (la extensión mayor de ancho y la mayor de alto entre las cuatro vistas, con un solo margen), así que 1 mm mide lo mismo en todas y una altura de 750 se ve igual en Frente y en los laterales.
             Frente y laterales quedan apoyados sobre la misma línea de piso; la Planta va centrada. Todas centradas en horizontal;
          B) NO cambian: la isométrica, la miniatura isométrica en vivo, la ventana aparte (sus cortes con cotas siguen ajustándose a su marco, como en v1.15) ni el resto del módulo. Solo se añade el parámetro `ext` al final de vista() (opcional) y la función ext4();
          C) consecuencia esperada: con un mueble ancho y poco profundo, los laterales se ven angostos dentro de su marco (es la escala real);
          // POR VERIFICAR en pantalla real: el aspecto de los marcos con muebles muy anchos o muy altos.
   v1.15 · SELECCIÓN POR NIVEL EN LOS CORTES LATERALES (aprobado: «dale»; despiece.html NO cambia; el formato guardado NO cambia):
          A) en Corte L. Izq y Corte L. Der de la ventana aparte, tocar un ENTREPAÑO selecciona todos los entrepaños de su nivel (p. ej. izq + central + der con tres columnas). Mismo criterio que los cortes de la página (ctSvgs / idsL de despiece.html v2.10): mismo rol y mismo fondo (z y d), altura (y) y grueso (h), tolerancia 0,05 mm, para que
             página y ventana seleccionen lo mismo. Los que quedan fuera de la mitad dibujada se ven con el contorno punteado de v1.14. Tocar de nuevo uno del grupo ya seleccionado deselecciona todo el grupo (como la página);
          B) lateral, base, tapa, fondo y división siguen seleccionándose de UNA en UNA; el Corte frente, la planta, la isométrica, el árbol y los botones de pieza no cambian (un toque = una caja);
          C) la página recibe la selección con varios ids (alSeleccionar(ids, 'toque')), igual que cuando toca un rectángulo con varias cajas; ctSelecciona usa ids[0] para abrir la pieza.
          // POR VERIFICAR en pantalla real: proyecto con tres columnas y entrepaños a la misma altura.
   v1.14 · CORTES LATERALES CON EL FRENTE DEL LADO CORRECTO + RAYAS DE COLOR + CONTORNO DE LO SELECCIONADO FUERA DEL CORTE (aprobado: «si», espejo en lugar de cambiar de cámara, «c»; despiece.html NO cambia; el formato guardado NO cambia). Solo afecta a la ventana aparte, salvo las rayas:
          A) ESPEJO en Corte L. Izq y Corte L. Der: siguen mirando desde dentro (mismo plano, misma mitad conservada, mismo lateral de fondo, misma cara cortada y misma selección: tocar el fondo sigue seleccionando SU lateral), pero la proyección se espeja en horizontal. Es lo que se ve desde fuera con el lateral transparente:
             L. Izq = frente a la DERECHA y atrás a la izquierda; L. Der = frente a la IZQUIERDA y atrás a la derecha (antes al revés, y distinto de los botones L. Izq / L. Der). vista() recibe el parámetro nuevo `esp`; cortes() y recorta() NO cambian. Las cotas usan la misma proyección: «frente» / «atrás» y las medidas se acomodan solas (el texto no se espeja);
          B) CONTORNO PUNTEADO dorado (clase .fant, sin relleno, sin toque) de las piezas seleccionadas que el corte dejó fuera (p. ej. el entrepaño central visto en L. Izq): se dibuja la caja completa con la misma proyección, así se ve a qué altura y fondo está. Solo en Corte L. Izq y Corte L. Der de la ventana aparte. vista() recibe `fan` (lista de cajas);
          C) RAYAS DE COLOR en el rótulo de las 4 miniaturas (franja de 3 px a la izquierda, colores de la leyenda: Frente, L. Izq, L. Der, Planta; sirven en la página y en la ventana, tema oscuro y claro) y «frente» / «atrás» de los cortes laterales en el color Frente (azul) y Atrás (violeta);
          NO se hizo (no estaba aprobado): seleccionar todo el nivel (izq + central + der) al tocar un entrepaño en un corte lateral. Un toque sigue seleccionando UNA caja.
          // ESTIMADO: grosor y trazo del contorno (1,6 px, 4 3) y grosor de la raya (3 px).
          // POR VERIFICAR en pantalla real: cortes con divisiones; tema claro; contorno cuando cae justo encima de otra pieza.
   v1.13 · VENTANA APARTE: MINIATURAS Y ÁRBOL 50 / 50 CON DIVISIÓN MÓVIL (aprobado: «que conserve la altura»; despiece.html NO cambia). Solo cambia el ESTILO y el arrastre de la ventana aparte (900 px o más); el dibujo, las cotas, la selección, la API y el formato guardado NO cambian:
          A) la cuadrícula de 4 cortes y el árbol se reparten la altura de la columna derecha: arranca 50 / 50 (antes las miniaturas ocupaban cerca del 70 %). Las miniaturas ya no tienen proporción fija 1,3 : 1: se ajustan a su fila (el dibujo se escala dentro del marco, sin deformarse);
          B) barra divisoria (data-vv="div") entre miniaturas y árbol, arrastrable con el ratón; límites 25 %–75 % // ESTIMADO; doble clic = vuelve a 50 / 50. Al soltar se vuelven a dibujar los cortes con el tamaño real (cotas);
          C) la altura elegida se CONSERVA mientras la página siga abierta (variable RAILP, como zoom y perspectiva); no se guarda en Firebase ni en el diseño.
          // POR VERIFICAR en tu pantalla: cotas del corte frente con la miniatura más baja; ventana entre 900 y 1199 px; tema claro.
   v1.12 · VENTANA MÁS COMPACTA Y LÍNEAS ENTRE PIEZAS VISIBLES EN LOS CORTES (aprobado con «dale a las 3 mejoras y lo que recomiendas»; va con despiece.html v2.7). Solo cambia el ESTILO de la ventana aparte; el dibujo, las cotas, la selección, la API y todo lo demás NO cambian:
          A) rótulo de cada miniatura en UNA línea y en letra chica («Corte frente · 600×550», .68 rem // ESTIMADO), menos margen en cada marco y menos separación entre miniaturas; proporción 1,3 : 1 (antes 1,2 : 1). El árbol sube unos 100 px // ESTIMADO. El texto de las cotas conserva su tamaño;
          B) la franja «Borrador recuperado…» queda de una línea, más baja, y el encabezado del árbol con menos margen;
          C) LÍNEAS ENTRE PIEZAS: en los cortes la cara cortada se rellena con madera más clara que el hueco y lleva una línea oscura de 1,1 px entre pieza y pieza (se distingue, por ejemplo, la base entre o bajo los laterales); la base cortada va en un tono un poco más oscuro que los laterales; las demás caras de pieza llevan una línea oscura de 0,9 px (las piezas miden unos 3 px en pantalla, una línea más gruesa se las come). Se ajustó mirando una captura de la ventana simulada con Chromium.
          D) cifras de fondo de los entrepaños en los laterales con más contraste (antes gris sobre marrón).
             Los colores son mezclas de los de la página (--wood2 con --txt) // POR VERIFICAR en tu pantalla, también en tema claro. Las piezas atenuadas por una selección conservan su estilo de siempre.
   v1.11 · COTAS EN LOS CORTES DE LA VENTANA, PLANTA A LA ALTURA REAL Y PERSPECTIVA AL 100 % (aprobado con «dale» / «OP. A»; va con despiece.html v2.6):
          A) los 4 cortes de la ventana aparte llevan COTAS con el estilo de «Corte frontal / Corte lateral» de la página: ancho (o fondo) arriba, alto a la izquierda; en el frente, la altura de cada entrepaño
             (desde el piso hasta su cara de abajo) a la derecha, el alto libre de cada hueco dentro del mueble y el ancho de cada columna abajo; en los laterales, el fondo de cada entrepaño bajo él y «frente» / «atrás».
             Las cifras se calculan AQUÍ con la lista de cajas (huecos = rectángulos libres de la cara cortada, sin contar el fondo trasero); no vienen del motor. // POR VERIFICAR contra los de la página (ejemplo: 245 / 135 / 110, 275 / 125, 203 / 352, 365).
             El texto mide unos 9,5 px en pantalla // ESTIMADO (se calcula con el tamaño real de la miniatura); en la página y en el teléfono las miniaturas NO llevan cotas;
          B) «Planta» (ventana aparte) ya NO es un corte: se ve desde arriba a la altura real, con la tapa y los cantos que se ven (la tapa tapa lo que queda debajo). Solo se selecciona lo visible; los entrepaños se seleccionan en los cortes L. Izq / L. Der.
             Frente, L. Izq y L. Der siguen igual (cortes a media profundidad / media anchura);
          C) perspectiva por defecto 100 % (antes 66 %); la preferencia sigue conservándose entre montajes;
          D) ventana aparte: columna derecha de 420 px (900 a 1199 px) y 580 px (1200 px o más) // ESTIMADO, para que las cotas se lean; cada miniatura con proporción 1,2 : 1 (antes cuadrada).
          NO cambian la isométrica, el giro, el zoom, la selección, lo guardado, la API (alojar, sacar, traer…) ni el visor dentro de la página y el teléfono.
   v1.10 · VENTANA APARTE CON 4 CORTES, COLUMNA ANCHA SIN LISTA DE PIEZAS Y HUECO PARA EL ÁRBOL (aprobado con «dale»; absorbe la v1.9.1, que ya no hace falta):
          A) en la ventana aparte las 4 miniaturas pasan a ser CORTES: Corte frente (plano a media profundidad), Corte L. Izq y Corte L. Der (plano a media anchura del hueco de ese lado: se ven de perfil los entrepaños de ese lado)
             y Corte planta (plano a media altura // ESTIMADO). Se dibujan con el mismo dibujante de siempre sobre la lista de cajas recortada en el plano (la cara cortada lleva trazo reforzado, clase «cortada»).
             Tocar una pieza en un corte la selecciona. En la página (visor dentro de la página y teléfono) las miniaturas siguen siendo las vistas de siempre;
          B) ventana de 900 px o más // ESTIMADO: columna derecha de 340 px; de 1200 px o más // ESTIMADO: 530 px (cada corte unos 255 px). La lista de piezas (botones) NO se muestra en la ventana: se selecciona tocando en los cortes
             (o en el árbol, cuando la página lo aloja). Por debajo de 900 px la ventana conserva la disposición angosta de la v1.9;
          C) hueco nuevo bajo los cortes para el árbol y API nueva DespieceVistas.alojar(elemento, casa): mete el elemento en ese hueco (lo adopta en la ventana) y lo devuelve a «casa» al cerrar o traer la ventana. Sin llamar a alojar el hueco queda vacío y no se ve;
          Solo cambian el estilo de la ventana aparte, el dibujo de las miniaturas EN LA VENTANA y la API (alojar). NO cambian la isométrica, el giro, el zoom, la selección, lo guardado, el visor dentro de la página ni el teléfono.
   v1.9 · VENTANA APARTE AJUSTADA A SU TAMAÑO Y LISTA DE PIEZAS UNIFICADA (aprobado con «dale»):
          A) en la ventana aparte la isométrica ocupa el alto que sobra (disposición flexible); ya no se resta un número fijo (v1.8: 95 px) y el texto de abajo no se corta.
             Si la ventana es muy baja, la isométrica conserva 260 px // ESTIMADO y la ventana se desplaza;
          B) ventana de 1400 px de ancho o más // ESTIMADO: tres columnas: isométrica | miniaturas 2×2 en 380 px // ESTIMADO (el espacio de abajo queda libre) | lista de piezas a todo el alto, desde arriba.
             Entre 544 y 1399 px se mantiene la disposición de dos columnas; por debajo, la angosta de siempre;
          C) lista de piezas: los cortes se nombran con su identificador («Entrepaño c2», «División c1», con «(col N)» si aplica), igual que en la tarjeta «Cortes»; el mismo nombre sale en la línea de la pieza seleccionada;
          D) orden de la lista: lateral izquierdo, lateral derecho, base, tapa, fondo y luego los cortes por número (c1, c2, c3…) y columna. Es solo el orden de los botones.
          B a D aparte, NO cambian el dibujo, la selección, el zoom, el giro, la API ni lo guardado. C y D se ven también en el visor dentro de la página y en el teléfono. despiece.html no necesita cambios.
   v1.8 · VENTANA APARTE: SU CONTENIDO LLEGA HASTA EL BORDE DE ABAJO (aprobado con «dale»). Solo cambia un numero en sacar(): el alto de la isometrica en la ventana pasa de «alto de ventana − 170 px» a «alto de ventana − 95 px» // ESTIMADO
          (medido sobre una captura de la ventana a pantalla completa: sobraban unos 78 px vacios debajo de los textos; la barra de botones y los textos miden siempre lo mismo, por eso basta una constante; se ajusta con otra captura si queda corto o aparece scroll).
          El riel de la derecha comparte ese alto, asi que tambien gana espacio. El dibujo, la seleccion, el zoom, la API y el visor dentro de la pagina NO cambian.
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
     montar(host, op)   dibuja los controles y el visor dentro de `host`. op = { fmt(mm) → texto del número, unid() → 'mm'|'cm', sel: [ids], alSeleccionar(ids, origen), plantaCorte: true|false (v1.20, opcional: la Planta de la ventana aparte es un corte bajo la tapa) }
                        `alSeleccionar` se llama cuando la selección cambia por toque del usuario (origen 'toque'), por Esc ('esc') o porque una caja ya no existe ('datos')
     datos(cajas, aviso) recibe [{ id, rol, x, y, z, w, h, d }] en mm (origen: esquina frontal inferior izquierda; x derecha, y hacia atrás, z arriba; w con x, d con y, h con z; v1.17) y redibuja;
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
  const VERSION = '1.26', NS = 'http://www.w3.org/2000/svg';
  const ZMIN = .6, ZMAX = 4;
  /* preferencias de vista: sobreviven entre montajes */
  let ZOOM = 1, ASP = 'sol', PAN = [0, 0], COL = false, DES = false, COLP = false, PER = 100, VISTA = 'is', RAILP = 50; /* zoom 0,6×-4× // ESTIMADO · aspecto sol/alm · pan en radios de la esfera · perspectiva 0-100 % (v1.11: 100 por defecto, antes 66) */
  const CAM = { is: { yaw: 40, pitch: 28 }, fr: { yaw: 0, pitch: 0 }, li: { yaw: -90, pitch: 0 }, la: { yaw: 90, pitch: 0 }, pl: { yaw: 0, pitch: 90 } }; /* isométrica 40°/28° // ESTIMADO (solo estética) */
  const PRE = { is: { yaw: 40, pitch: 28 }, fr: { yaw: 0, pitch: 0 }, li: { yaw: -90, pitch: 0 }, la: { yaw: 90, pitch: 0 }, pl: { yaw: 0, pitch: 90 } };
  const TIT = { is: 'Isométrica', fr: 'Frente', li: 'Lateral izquierdo', la: 'Lateral derecho', pl: 'Planta' };
  const NOM = { 'lat-izq': 'Lateral izquierdo', 'lat-der': 'Lateral derecho', base: 'Base', tapa: 'Tapa', fondo: 'Fondo trasero' };
  const ROLNOM = { entrepano: 'Entrepaño', division: 'División' };
  /* estado del montaje vivo */
  let AR = null, ARC = null; /* v1.10: elemento alojado en el hueco del árbol y su casa en la página */
  let H = null, SELS = [], ARM = null, VIS = [], CAJ = [], RAF = 0, OFF = [], COLF = null, MI = null, RW = window, PW = null, PR = null, PT = 0, PMO = null, PCB = null; /* RW: ventana que repinta; PW/PR/PT/PMO/PCB: ventana aparte, el visor que lleva, su vigilante, observador de tema y aviso al cerrar */ /* MI: host de la isométrica pequeña (mini) */ /* COLF: función id → color de la pieza, o null con "Color por pieza" apagado */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const afuera = () => !!(PW && !PW.closed); /* v1.10: declarada arriba porque dibuja() la usa */
  let GM = {}; /* v1.22 · id de caja → grupo `g` */
  const esSel = id => SELS.indexOf(id) >= 0 || (GM[id] != null && SELS.some(q => GM[q] === GM[id])); /* v1.22: con grupo, elegida si cualquier caja del grupo lo está */
  const unico = L => L.filter((b, i, a) => b.g == null || a.findIndex(q => q.g === b.g) === i); /* v1.22 · una entrada por grupo */
  const nomG = (b, c) => b && b.g != null ? nom(c.find(q => q.id === b.g) || b) : nom(b); /* nombre del grupo = el de la caja cuyo id es `g` */
  const envol = (b, c) => { if (!b || b.g == null) return b; const L = c.filter(q => q.g === b.g), mn = k => Math.min(...L.map(q => q[k])), mx = (k, d) => Math.max(...L.map(q => q[k] + q[d])); return Object.assign({}, b, { x: mn('x'), y: mn('y'), z: mn('z'), w: mx('x', 'w') - mn('x'), h: mx('y', 'h') - mn('y'), d: mx('z', 'd') - mn('z') }); }; /* caja envolvente del grupo */
  const nom = b => { if (b.nombre) return String(b.nombre); if (NOM[b.id]) return NOM[b.id]; const r = ROLNOM[b.rol] || b.rol, m = /(\d+)(?:@(\d+))?$/.exec(b.id); return r + (m ? ' ' + (/c\d+(?:@\d+)?$/.test(b.id) ? 'c' : '') + m[1] + (m[2] ? ' (col ' + m[2] + ')' : '') : ' (' + b.id + ')'); };
  /* v1.9 · orden de la lista: caja (en el orden de NOM) y después los cortes por número y columna */
  const ordenLista = c => { const k = b => { const i = Object.keys(NOM).indexOf(b.id); if (i >= 0) return [0, i, 0]; const m = /(\d+)(?:@(\d+))?$/.exec(b.id); return m ? [1, +m[1], +(m[2] || 0)] : [2, 0, 0]; };
    return c.slice().sort((a, b) => { const x = k(a), y = k(b); return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; }); };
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
  function casco(P) { /* v1.14 · envolvente convexa (cadena monótona) de puntos [u, v] */
    const S = P.map(q => [q[0], q[1]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
    S.forEach(p => { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); });
    for (let i = S.length - 1; i >= 0; i--) { const p = S[i]; while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
    lo.pop(); up.pop(); return lo.concat(up);
  }
  function vista(host, cam, list, hit, fijo, kper, zoom, asp, pan, cota, esp, fan, ext) { /* v1.11: cota(svg, proyecta, tamañoTexto) opcional: dibuja las cotas en un margen extra */
    const Z = fijo ? (zoom || 1) : 1, PN = fijo && pan ? pan : [0, 0], alm = !!fijo && asp === 'alm', R = rot(cam), kk = fijo && kper > 0 ? kper : 0; /* kk = 1/(distancia de cámara en radios); 0 = ortogonal */
    const X0 = Math.min(...list.map(b => b.x)), X1 = Math.max(...list.map(b => b.x + b.w)), Y0 = Math.min(...list.map(b => b.y)), Y1 = Math.max(...list.map(b => b.y + b.h)),
      Z0 = Math.min(...list.map(b => b.z)), Z1 = Math.max(...list.map(b => b.z + b.d)), cx = (X0 + X1) / 2, cy = (Y0 + Y1) / 2, cz = (Z0 + Z1) / 2, r = Math.hypot(X1 - X0, Y1 - Y0, Z1 - Z0) / 2, L = kk ? r / kk : 0;
    const Pj0 = (x, y, z) => { const a = R(x - cx, y - cy, z - cz); if (!kk) return a; const s = 1 / (1 + kk * a[2] / r); return [a[0] * s, a[1] * s, a[2]]; },
      Pj = esp ? (x, y, z) => { const a = Pj0(x, y, z); return [-a[0], a[1], a[2]]; } : Pj0; /* v1.14: esp = espejo horizontal de la pantalla (cortes laterales) */
    const HS = SELS.length > 0,
      cpz = (id, k) => { const c = COLF && (!HS || (k === 'f' && esSel(id))) ? COLF(id) : null; return c ? { style: k === 'f' ? 'fill:' + c : 'stroke:' + c + ';stroke-opacity:1' } : {}; }; /* color por pieza: con selección activa solo la seleccionada lo conserva (las demás se atenúan) */
    let F = [];
    const GBX = {}; list.forEach(q => { if (q.g != null) (GBX[q.g] = GBX[q.g] || []).push(q); }); /* v1.23 · cajas por grupo */
    const recorta = (b, C) => { /* v1.23 · quita de cada cara la parte que toca de frente a otra caja del mismo grupo */
      if (b.g == null || GBX[b.g].length < 2) return C;
      const E = 1e-3, lo = q => [q.x, q.y, q.z], hi = q => [q.x + q.w, q.y + q.h, q.z + q.d], out = [];
      C.forEach(([n, V]) => { const a = n[0] ? 0 : n[1] ? 1 : 2, k = [0, 1, 2].filter(i => i !== a), pl = V[0][a];
        let R = [[Math.min(...V.map(q => q[k[0]])), Math.min(...V.map(q => q[k[1]])), Math.max(...V.map(q => q[k[0]])), Math.max(...V.map(q => q[k[1]]))]];
        GBX[b.g].forEach(q => { if (q === b || !R.length) return; const at = n[a] > 0 ? lo(q)[a] : hi(q)[a]; if (Math.abs(at - pl) > E) return; /* la cara de q que mira hacia esta */
          const q0 = lo(q), q1 = hi(q), Q = [q0[k[0]], q0[k[1]], q1[k[0]], q1[k[1]]], N = [];
          R.forEach(A => { const i0 = Math.max(A[0], Q[0]), i1 = Math.min(A[2], Q[2]), j0 = Math.max(A[1], Q[1]), j1 = Math.min(A[3], Q[3]);
            if (i1 - i0 <= E || j1 - j0 <= E) { N.push(A); return; }
            if (i0 - A[0] > E) N.push([A[0], A[1], i0, A[3]]); if (A[2] - i1 > E) N.push([i1, A[1], A[2], A[3]]);
            if (j0 - A[1] > E) N.push([i0, A[1], i1, j0]); if (A[3] - j1 > E) N.push([i0, j1, i1, A[3]]); });
          R = N; });
        if (R.length === 1 && Math.abs(R[0][0] - Math.min(...V.map(q => q[k[0]]))) < E && Math.abs(R[0][2] - Math.max(...V.map(q => q[k[0]]))) < E && Math.abs(R[0][1] - Math.min(...V.map(q => q[k[1]]))) < E && Math.abs(R[0][3] - Math.max(...V.map(q => q[k[1]]))) < E) { out.push([n, V]); return; } /* sin recorte: la cara original */
        R.forEach(A => { const W = [[A[0], A[1]], [A[2], A[1]], [A[2], A[3]], [A[0], A[3]]].map(([u, v]) => { const p = [0, 0, 0]; p[a] = pl; p[k[0]] = u; p[k[1]] = v; return p; }); out.push([n, W]); }); });
      return out; };
    list.forEach(b => { const x0 = b.x, x1 = b.x + b.w, y0 = b.y, y1 = b.y + b.h, z0 = b.z, z1 = b.z + b.d,
      C = [[[0, 0, -1], [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]]], [[0, 0, 1], [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]],
        [[-1, 0, 0], [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]]], [[1, 0, 0], [[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]]],
        [[0, -1, 0], [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]]], [[0, 1, 0], [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]]]];
      recorta(b, C).forEach(([n, V]) => { const nc = R(...n); let ve; /* ve: la cara mira a la cámara */
        if (!kk) ve = nc[2] <= -1e-6; else { const a = R(V[0][0] - cx, V[0][1] - cy, V[0][2] - cz); ve = (-a[0] * nc[0] - a[1] * nc[1] + (-L - a[2]) * nc[2]) > 1e-6; }
        if (!ve && !alm) return; /* cara de espaldas o de canto: no se dibuja (en Alambre sí) */
        const P = V.map(q => Pj(...q)); F.push({ b, n, P, W: V, d: P.reduce((s, q) => s + q[2], 0) / 4, cut: !!(b.cut && n[0] === b.cut[0] && n[1] === b.cut[1] && n[2] === b.cut[2]) }); }); }); /* v1.10: cut = cara que cae en el plano de corte */
    F = alm ? F.sort((a, b) => b.d - a.d) : orden(F); /* lejos primero */
    if (alm && HS) F = [...F.filter(f => !esSel(f.b.id)), ...F.filter(f => esSel(f.b.id))]; /* las piezas seleccionadas al final */
    /* v1.22 · grupos `g`: contorno exterior de las caras del mismo plano y orientación (sin costuras) */
    const GR = {};
    F.forEach(f => { if (f.b.g == null) return; const a = f.n[0] ? 0 : f.n[1] ? 1 : 2, k = [0, 1, 2].filter(i => i !== a), key = f.b.g + '|' + a + '|' + f.n[a] + '|' + Math.round(f.W[0][a] * 1000),
      r = { a, k, pl: f.W[0][a], lo: k.map(i => Math.min(...f.W.map(q => q[i]))), hi: k.map(i => Math.max(...f.W.map(q => q[i]))) };
      r.G = GR[key] = GR[key] || []; r.G.push(r); f.rc = r; });
    const segs = f => { const r = f.rc, o = []; if (!r) return o;
      [0, 1].forEach(d => { const e = 1 - d;
        [r.lo[d], r.hi[d]].forEach((c, side) => { const out = c + (side ? 1e-3 : -1e-3), bp = [r.lo[e], r.hi[e]];
          r.G.forEach(q => { if (q !== r) [q.lo[e], q.hi[e]].forEach(x => { if (x > r.lo[e] + 1e-6 && x < r.hi[e] - 1e-6) bp.push(x); }); });
          bp.sort((x, y) => x - y);
          for (let i = 0; i < bp.length - 1; i++) { if (bp[i + 1] - bp[i] < 1e-6) continue; const mid = (bp[i] + bp[i + 1]) / 2;
            if (r.G.some(q => q !== r && q.lo[d] < out && out < q.hi[d] && q.lo[e] < mid && mid < q.hi[e])) continue; /* costura: otra cara del grupo está al otro lado */
            const A = [0, 0, 0], B = [0, 0, 0]; A[r.a] = B[r.a] = r.pl; A[r.k[d]] = B[r.k[d]] = c; A[r.k[e]] = bp[i]; B[r.k[e]] = bp[i + 1]; o.push([A, B]); } }); });
      return o; };
    let u0, v1, m, AN, AL;
    if (fijo) { /* encuadre fijo: esfera que envuelve la lista, independiente del giro */
      const Rr = r / Math.sqrt(1 - kk * kk); /* radio de la esfera vista desde la cámara (con kk=0 = r) */
      u0 = (PN[0] - 1 / Z) * Rr; v1 = (PN[1] + 1 / Z) * Rr; m = 2 * Rr * .06 / Z; AN = AL = 2 * Rr / Z; /* zoom: se muestra la parte central de la esfera */
    } else {
      const U = F.flatMap(f => f.P.map(q => q[0])), V = F.flatMap(f => f.P.map(q => q[1])),
        mu = Math.min(...U), Mu = Math.max(...U), mv = Math.min(...V), Mv = Math.max(...V);
      u0 = mu; v1 = Mv; m = Math.max(Mu - mu, Mv - mv) * .06; AN = Mu - mu; AL = Mv - mv;
      if (ext) { m = ext.m; u0 = mu - (ext.an - AN) / 2; v1 = ext.piso ? mv + ext.al : Mv + (ext.al - AL) / 2; AN = ext.an; AL = ext.al; } /* v1.16: encuadre común de las miniaturas: centrado en horizontal; en vertical sobre el piso (ext.piso) o centrado */
    }
    let fs = 0;
    if (cota) { /* v1.11 · margen extra para líneas y texto de las cotas; el texto mide unos 9,5 px en pantalla // ESTIMADO */
      const mx0 = Math.max(AN, AL), wpx = host.clientWidth || 250, hpx = host.clientHeight || wpx * .83; let ex = mx0 * .17; fs = mx0 * .05;
      for (let i = 0; i < 4; i++) { const sc = Math.min(wpx / (AN + 2 * (m + ex)), hpx / (AL + 2 * (m + ex))); fs = Math.min(mx0 * .075, 9.5 / sc); ex = Math.max(mx0 * .1, fs * 3); }
      m += ex; }
    host.textContent = '';
    const s = el('svg', { viewBox: `0 0 ${AN + 2 * m} ${AL + 2 * m}`, role: 'img' }, host),
      pt = f => f.P.map(q => (q[0] - u0 + m) + ',' + (v1 - q[1] + m)).join(' '),
      bd = f => { const ld = lado(f.b, f.n); if (ld && !esSel(f.b.id)) el('polygon', { class: 'lado l-' + ld + (HS ? ' dim' : ''), points: pt(f) }, s); }; /* trazo de color: no va en la pieza seleccionada (dorado) */
    const lns = (f, at) => segs(f).forEach(([A, B]) => { const p = Pj(...A), q = Pj(...B); el('line', Object.assign({ x1: p[0] - u0 + m, y1: v1 - p[1] + m, x2: q[0] - u0 + m, y2: v1 - q[1] + m }, at), s); }); /* v1.22 · contorno visible de una cara con grupo */
    const fh = [], hitPl = !!(hit && H && H.op && H.op.plantaCorte && cam === CAM.pl), ar = P => Math.abs(P.reduce((t, q, i) => { const r = P[(i + 1) % P.length]; return t + q[0] * r[1] - r[0] * q[1]; }, 0)) / 2;
    F.forEach(f => { const id = f.b.id;
      if (alm) { const pe = el('polygon', Object.assign({ class: 'alm' + (esSel(id) ? ' sel' : (HS ? ' dim' : '')), points: pt(f), 'data-id': id }, cpz(id, 'a')), s);
        if (f.rc) { pe.style.stroke = 'none'; const cz = cpz(id, 'a'), sl = esSel(id); lns(f, { 'data-id': id, style: (sl ? 'stroke:var(--gold);stroke-opacity:1;stroke-width:1.5px' : 'stroke:var(--txt);stroke-opacity:' + (HS ? .2 : .7) + ';stroke-width:1px') + ';fill:none;vector-effect:non-scaling-stroke' + (cz.style ? ';' + cz.style : '') }); } else bd(f); return; } /* v1.22: con grupo, sin trazo del polígono y contorno en líneas */
      const pf = el('polygon', Object.assign({ class: 'r-' + f.b.rol + (f.cut ? ' cortada' : '') + (HS && !esSel(id) ? ' dim' : ''), points: pt(f), 'data-id': id }, cpz(id, 'f')), s); if (f.rc) pf.style.stroke = 'none'; /* v1.22 */
      if (!f.cut && (!HS || esSel(id))) { if (f.n[1] > 0) el('polygon', { class: 'luz', points: pt(f) }, s); else if (f.n[0]) el('polygon', { class: 'sombra', points: pt(f) }, s); }
      if (f.rc) lns(f, { style: 'fill:none;stroke:var(--txt);stroke-opacity:' + (HS && !esSel(id) ? .25 : .5) + ';stroke-width:1px;vector-effect:non-scaling-stroke;pointer-events:none' }); else bd(f); /* v1.22 */
      if (hit && !hitPl) el('polygon', { class: 'hit', points: pt(f), 'data-id': id }, s); });
    F.filter(f => esSel(f.b.id)).forEach(f => f.rc ? lns(f, { style: 'fill:none;stroke:var(--gold);stroke-opacity:1;stroke-width:2.5px;vector-effect:non-scaling-stroke;pointer-events:none' }) : el('polygon', { class: 'selo', points: pt(f) }, s)); /* v1.22: con grupo solo el contorno exterior */
    (fan || []).forEach(b => { const q = []; [b.x, b.x + b.w].forEach(x => [b.y, b.y + b.h].forEach(y => [b.z, b.z + b.d].forEach(z => q.push(Pj(x, y, z))))); /* v1.14: contorno de una pieza seleccionada que el corte dejó fuera */
      const cp = casco(q), pp = cp.map(p => (p[0] - u0 + m) + ',' + (v1 - p[1] + m)).join(' '); el('polygon', { class: 'fant' + (hitPl && !esSel(b.id) ? ' fl' : ''), points: pp }, s); if (hitPl) fh.push({ id: b.id, points: pp, a: ar(cp) }); }); /* v1.21: contorno de la pieza que el corte dejó fuera; en la Planta en corte también se puede tocar */
    if (hitPl) F.map(f => ({ id: f.b.id, points: pt(f), a: ar(f.P) })).concat(fh).sort((a, b) => b.a - a.a).forEach(h => el('polygon', { class: 'hit', points: h.points, 'data-id': h.id }, s)); /* v1.20/v1.21: en la Planta en corte, las zonas de toque van de la cara más grande a la más pequeña (la pequeña queda encima y se puede elegir) */
    if (cota) cota(s, (x, y, z) => { const a = Pj(x, y, z); return [a[0] - u0 + m, v1 - a[1] + m]; }, fs);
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
  /* v1.24 · ORIENTACIÓN: nombres y colores de las caras como en las miniaturas (en la ventana aparte los dos laterales se intercambian, igual que sus cortes) */
  const CARAS = [{ n: [0, 0, -1], k: 'fr', t: 'Frente' }, { n: [0, 0, 1], k: 'at', t: 'Atrás' }, { n: [-1, 0, 0], lat: 'li' }, { n: [1, 0, 0], lat: 'la' }, { n: [0, 1, 0], k: 'pl', t: 'Planta' }, { n: [0, -1, 0], k: 'ba', t: 'Base' }];
  function carasVis() { const R = rot(CAM.is), ev = afuera();
    return CARAS.map(c => { let k = c.k, t = c.t; if (c.lat) { const iz = (c.lat === 'li') !== ev; k = iz ? 'iz' : 'de'; t = iz ? 'L. Izq' : 'L. Der'; }
      const nc = R(...c.n); return { n: c.n, k, t, f: -nc[2] }; }); } /* f = cuánto mira a la cámara (1 = de frente; > 0 = se ve) */
  const miraTxt = () => { const L = carasVis().filter(c => c.k !== 'ba' && (c.k === 'pl' ? c.f >= .86 : c.f >= .34)).sort((a, b) => b.f - a.f); return L.length ? ' · mira: ' + L.map(c => c.t).join(' + ') : ''; }; /* .34 (≈ 20°) y .86 (≈ 60° de altura) // ESTIMADO */
  function ejesOri() { if (!H || !H.is) return; const o = H.is.querySelector('.vv-ejes'); if (o) o.remove();
    const R = rot(CAM.is), s = el('svg', { class: 'vv-ejes', viewBox: '-1.45 -1.45 2.9 2.9', 'aria-hidden': 'true' }, H.is);
    /* v1.25 · ejes como AutoCAD: X ancho (x), Y fondo (z interno, + = atrás), Z altura (y interno, + = arriba); se dibuja primero el más lejano */
    [['x', 'X', [1, 0, 0]], ['y', 'Y', [0, 0, 1]], ['z', 'Z', [0, 1, 0]]].map(([k, t, v]) => { const r = R(...v); return { k, t, u: r[0], w: -r[1], d: r[2] }; }).sort((p, q) => q.d - p.d).forEach(e => {
      const L = Math.hypot(e.u, e.w), dx = L > 1e-6 ? e.u / L : 0, dy = L > 1e-6 ? e.w / L : -1;
      if (L < .14) { el('circle', { class: 'e-' + e.k, cx: 0, cy: 0, r: .1 }, s); el('text', { class: 'e-' + e.k, x: .3, y: -.3 + .15 }, s).textContent = e.t; return; } /* apunta a la cámara: círculo con su letra (.14 // ESTIMADO) */
      const tx = e.u, ty = e.w, px = -dy, py = dx;
      el('line', { class: 'e-' + e.k, x1: 0, y1: 0, x2: tx - dx * .2, y2: ty - dy * .2 }, s);
      el('polygon', { class: 'e-' + e.k, points: [[tx, ty], [tx - dx * .26 + px * .1, ty - dy * .26 + py * .1], [tx - dx * .26 - px * .1, ty - dy * .26 - py * .1]].map(p => p.join(',')).join(' ') }, s);
      el('text', { class: 'e-' + e.k, x: tx + dx * .27, y: ty + dy * .27 + .15 }, s).textContent = e.t; }); }
  const angTxt = () => 'giro ' + Math.round(((CAM.is.yaw % 360) + 360) % 360) + '° · altura ' + Math.round(CAM.is.pitch) + '°' + miraTxt();
  const cb = (ids, o) => { if (H && H.op.alSeleccionar) H.op.alSeleccionar(ids.slice(), o); };
  function nivel(id) { /* v1.15 · entrepaños del mismo nivel que `id` (criterio de idsL en despiece.html: rol, z, d, y, h; 0,05 mm) */
    const b = CAJ.find(q => q.id === id); if (!b || b.rol !== 'entrepano') return [id]; const ig = (u, v) => Math.abs(u - v) < .05;
    return CAJ.filter(q => q.rol === 'entrepano' && ig(q.z, b.z) && ig(q.d, b.d) && ig(q.y, b.y) && ig(q.h, b.h)).map(q => q.id);
  }
  const sel = (id, grp) => { const g = grp ? nivel(id) : [id]; SELS = (SELS.length === g.length && g.every(i => SELS.indexOf(i) >= 0)) ? [] : g; dibuja(); cb(SELS, 'toque'); }; /* grp: toque en un corte lateral de la ventana */
  function medidasDe(c) { const mx = (k, l) => Math.max(...c.map(b => b[k] + b[l])), mn = k => Math.min(...c.map(b => b[k])), L = c.find(b => b.id === 'lat-izq') || c[0];
    return { W: mx('x', 'w') - mn('x'), H: mx('y', 'h') - mn('y'), D: mx('z', 'd') - mn('z'), t: L.w }; }
  const cajasOk = c => Array.isArray(c) && c.length > 0 && c.every(b => b && typeof b.id === 'string' && typeof b.rol === 'string' && ['x', 'y', 'z', 'w', 'h', 'd'].every(k => isFinite(b[k])) && b.w > 0 && b.h > 0 && b.d > 0) && new Set(c.map(b => b.id)).size === c.length;
  function rotulo() { if (!H) return; H.tit.textContent = TIT[VISTA || 'is']; H.host.querySelectorAll('[data-v]').forEach(b => b.classList.toggle('on', b.dataset.v === VISTA)); }
  /* v1.10 · cortes: la lista de cajas se recorta en un plano y se dibuja con el mismo dibujante. Frente: z0 = cara de la cámara «fr», se conserva z >= plano. L. Izq mira desde dentro hacia el lateral izquierdo (cámara «la», se conserva x <= plano);
     L. Der, desde dentro hacia el derecho (cámara «li», x >= plano). Planta (v1.11) mira desde arriba SIN cortar (altura real: la tapa tapa lo que queda debajo; solo se selecciona lo visible). */
  function recorta(c, eje, lado, p, n) {
    const t = { x: 'w', y: 'h', z: 'd' }[eje], out = [], E = 1e-6;
    c.forEach(b => { const a = b[eje], e = a + b[t]; let a2 = a, e2 = e, cut = null;
      if (lado > 0) { if (e <= p + E) return; if (a < p - E) { a2 = p; cut = n; } } else { if (a >= p - E) return; if (e > p + E) { e2 = p; cut = n; } }
      const o = Object.assign({}, b); o[eje] = a2; o[t] = e2 - a2; if (cut) o.cut = cut; out.push(o); });
    return out;
  }
  function ext4(cams, list) { /* v1.16: extensión proyectada común (ancho, alto, margen) de varias cámaras ortogonales sobre la misma lista */
    const X0 = Math.min(...list.map(b => b.x)), X1 = Math.max(...list.map(b => b.x + b.w)), Y0 = Math.min(...list.map(b => b.y)), Y1 = Math.max(...list.map(b => b.y + b.h)), Z0 = Math.min(...list.map(b => b.z)), Z1 = Math.max(...list.map(b => b.z + b.d)),
      cx = (X0 + X1) / 2, cy = (Y0 + Y1) / 2, cz = (Z0 + Z1) / 2, r = cams.map(cam => { const R = rot(cam); let a = 1e9, A = -1e9, b = 1e9, B = -1e9;
        [X0, X1].forEach(x => [Y0, Y1].forEach(y => [Z0, Z1].forEach(z => { const q = R(x - cx, y - cy, z - cz); a = Math.min(a, q[0]); A = Math.max(A, q[0]); b = Math.min(b, q[1]); B = Math.max(B, q[1]); }))); return [A - a, B - b]; }),
      an = Math.max(...r.map(q => q[0])), al = Math.max(...r.map(q => q[1]));
    return { an, al, m: Math.max(an, al) * .06 };
  }
  function plantaCorte(c) { /* v1.20 · opcional: plano horizontal en la cara inferior de la tapa; se conserva lo de abajo (y = altura en la lista interna) */
    if (!(H && H.op && H.op.plantaCorte)) return c;
    const T = c.filter(b => b.rol === 'tapa'); if (!T.length) return c;
    const r = recorta(c, 'y', -1, Math.min(...T.map(b => b.y)), [0, 1, 0]); return r.length ? r : c;
  }
  function cortes(c) {
    const mn = k => Math.min(...c.map(b => b[k])), mx = (k, l) => Math.max(...c.map(b => b[k] + b[l])),
      zP = (mn('z') + mx('z', 'd')) / 2,
      li0 = c.find(b => b.id === 'lat-izq'), la0 = c.find(b => b.id === 'lat-der'), dv = c.filter(b => b.rol === 'division');
    let li = li0, la = la0;
    if (!li0 && !la0) { const L = c.filter(b => b.rol === 'lateral'); if (L.length > 1) { const a = L.reduce((p, b) => b.x < p.x ? b : p), z = L.reduce((p, b) => b.x + b.w > p.x + p.w ? b : p); if (a !== z) { li = a; la = z; } } } /* v1.19: sin los ids de la mesa de noche, laterales = rol «lateral» más externos */
    const xa = li ? li.x + li.w : mn('x'), xd = la ? la.x : mx('x', 'w');
    const xi = Math.min(xd, ...dv.filter(b => b.x >= xa - 1e-6).map(b => b.x)), xr = Math.max(xa, ...dv.filter(b => b.x + b.w <= xd + 1e-6).map(b => b.x + b.w));
    return { fr: recorta(c, 'z', 1, zP, [0, 0, -1]), li: recorta(c, 'x', -1, (xa + xi) / 2, [1, 0, 0]), la: recorta(c, 'x', 1, (xr + xd) / 2, [-1, 0, 0]), pl: plantaCorte(c) }; /* v1.11: la planta NO se corta salvo con op.plantaCorte (v1.20) */
  }
  /* ---- v1.11 · cotas de los cortes (ventana aparte) ---- */
  function huecos(c) { /* rectángulos libres (x, y, w, h) de la cara cortada, sin el fondo trasero: cuadrícula comprimida y unión a la derecha y hacia abajo (sirve con divisiones y entrepaños que no se cruzan) */
    const B = c.filter(b => b.rol !== 'fondo'); if (!B.length) return [];
    const E = 1e-6, u = a => a.sort((p, q) => p - q).filter((v, i, r) => !i || v - r[i - 1] > E),
      xs = u(B.flatMap(b => [b.x, b.x + b.w])), ys = u(B.flatMap(b => [b.y, b.y + b.h])), nx = xs.length - 1, ny = ys.length - 1,
      occ = (i, j) => { const cx = (xs[i] + xs[i + 1]) / 2, cy = (ys[j] + ys[j + 1]) / 2; return B.some(b => cx > b.x && cx < b.x + b.w && cy > b.y && cy < b.y + b.h); },
      usa = new Array(Math.max(0, nx * ny)).fill(false), R = [];
    for (let j = ny - 1; j >= 0; j--) for (let i = 0; i < nx; i++) {
      if (usa[j * nx + i] || occ(i, j)) continue;
      let i2 = i; while (i2 + 1 < nx && !usa[j * nx + i2 + 1] && !occ(i2 + 1, j)) i2++;
      let j2 = j; while (j2 > 0) { let ok = true; for (let k = i; k <= i2; k++) if (usa[(j2 - 1) * nx + k] || occ(k, j2 - 1)) { ok = false; break; } if (!ok) break; j2--; }
      for (let q = j2; q <= j; q++) for (let k = i; k <= i2; k++) usa[q * nx + k] = true;
      R.push({ x: xs[i], y: ys[j2], w: xs[i2 + 1] - xs[i], h: ys[j + 1] - ys[j2] }); }
    return R;
  }
  /* tipo: 'fr' (frente), 'lat' (L. Izq / L. Der), 'pl' (planta); c = lista completa (medidas totales); cut = lista que se dibuja */
  function fantPl(c, cut) { return c.filter(b => !cut.some(q => q.id === b.id)); } /* v1.21: todo lo que el plano dejó fuera (la tapa) */
  function fant(c, cut) { return SELS.map(id => c.find(b => b.id === id)).filter(b => b && !cut.some(q => q.id === b.id)); } /* v1.14: seleccionadas que el corte dejó fuera */
  function cotasDe(tipo, c, cut) {
    return (s, P, fs) => {
      const mn = k => Math.min(...c.map(b => b[k])), mx = (k, l) => Math.max(...c.map(b => b[k] + b[l])),
        X0 = mn('x'), X1 = mx('x', 'w'), Y0 = mn('y'), Y1 = mx('y', 'h'), Z0 = mn('z'), Z1 = mx('z', 'd'), xc = (X0 + X1) / 2, zc = (Z0 + Z1) / 2,
        f = (H && H.op && H.op.fmt) || (v => String(Math.round(v * 100) / 100)), R = v => Math.round(v * 100) / 100, a = fs, pts = [];
      [X0, X1].forEach(x => [Y0, Y1].forEach(y => [Z0, Z1].forEach(z => pts.push(P(x, y, z)))));
      const sx0 = Math.min(...pts.map(q => q[0])), sx1 = Math.max(...pts.map(q => q[0])), sy0 = Math.min(...pts.map(q => q[1])), sy1 = Math.max(...pts.map(q => q[1]));
      const g = el('g', { class: 'vv-cota' }, s), ln = d => el('path', { d }, g),
        tx = (x, y, t, an, cls, rot) => { const e = el('text', { x: R(x), y: R(y), 'font-size': R(a), 'text-anchor': an || 'middle' }, g); if (cls) e.setAttribute('class', cls); if (rot) e.setAttribute('transform', 'rotate(-90 ' + R(x) + ' ' + R(y) + ')'); e.textContent = t; return e; },
        hv = tipo === 'lat' ? Z1 - Z0 : X1 - X0, vv = tipo === 'pl' ? Z1 - Z0 : Y1 - Y0;
      /* medida de arriba y de la izquierda (mismas proporciones que las de la página) */
      ln('M' + R(sx0) + ' ' + R(sy0 - 1.18 * a) + 'V' + R(sy0 - .45 * a) + 'M' + R(sx1) + ' ' + R(sy0 - 1.18 * a) + 'V' + R(sy0 - .45 * a) + 'M' + R(sx0) + ' ' + R(sy0 - .82 * a) + 'H' + R(sx1));
      tx((sx0 + sx1) / 2, sy0 - 1.36 * a, f(hv));
      ln('M' + R(sx0 - 1.55 * a) + ' ' + R(sy0) + 'H' + R(sx0 - .82 * a) + 'M' + R(sx0 - 1.55 * a) + ' ' + R(sy1) + 'H' + R(sx0 - .82 * a) + 'M' + R(sx0 - 1.18 * a) + ' ' + R(sy0) + 'V' + R(sy1));
      tx(sx0 - 1.73 * a, (sy0 + sy1) / 2, f(vv), 'middle', '', true);
      if (tipo === 'fr') {
        const gr = {}, sh = []; cut.filter(b => b.rol === 'entrepano').forEach(b => { const k = Math.round(b.y * 10); if (!gr[k]) { gr[k] = 1; sh.push(b); } });
        let ult = -1e9; sh.map(b => ({ b, y: P(X1, b.y + b.h / 2, zc)[1] })).sort((p, q) => p.y - q.y).forEach(o => { /* altura desde el piso hasta la cara de abajo del entrepaño, a la derecha */
          if (o.y - ult < a * 1.05) return; ult = o.y; ln('M' + R(sx1) + ' ' + R(o.y) + 'h' + R(.36 * a)); tx(sx1 + .55 * a, o.y + a / 3, f(o.b.y - Y0), 'start'); });
        const hs = huecos(cut); /* alto libre de cada hueco, dentro del mueble */
        hs.forEach(h => { if (h.h > a * 1.5 && h.w > a * 2.4) { const q = P(h.x + h.w / 2, h.y + h.h / 2, zc); tx(q[0], q[1] + a / 3, f(h.h), 'middle', 'es'); } });
        if (hs.length) { const lo = Math.min(...hs.map(h => h.y)), bot = hs.filter(h => Math.abs(h.y - lo) < 1e-6).sort((p, q) => p.x - q.x); /* ancho de cada columna, abajo */
          if (bot.length > 1) bot.forEach(h => tx(P(h.x + h.w / 2, Y0, zc)[0], sy1 + 1.18 * a, f(h.w))); }
      } else if (tipo === 'lat') {
        const gr = {}, sh = []; cut.filter(b => b.rol === 'entrepano').forEach(b => { const k = Math.round(b.y * 10); if (!gr[k]) { gr[k] = { b, ws: [] }; sh.push(gr[k]); } const w = Math.round(b.d * 100) / 100; if (gr[k].ws.indexOf(w) < 0) gr[k].ws.push(w); });
        if (sh.length <= 4) sh.forEach(q => { const o = P(q.b.x, q.b.y, q.b.z + q.b.d / 2); tx(o[0], o[1] + 1.15 * a, q.ws.map(v => f(v)).join(' / '), 'middle', 'in'); }); /* fondo de cada entrepaño, bajo él */
        const pf = P(xc, Y0, Z0)[0], pa = P(xc, Y0, Z1)[0];
        tx(pf, sy1 + 2.1 * a, 'frente', pf <= pa ? 'start' : 'end', 'cf'); tx(pa, sy1 + 2.1 * a, 'atrás', pf <= pa ? 'end' : 'start', 'ca'); /* v1.14: colores Frente / Atrás */
      }
    };
  }
  function pintaMini() { if (MI && MI.isConnected && VIS.length && MI.getClientRects().length) vista(MI, CAM.is, VIS, false, true, kEf(), ZOOM, ASP, PAN); }
  function dibuja() {
    if (!H || !CAJ.length) return;
    const c = CAJ, p = medidasDe(c), f = H.op.fmt || (v => String(Math.round(v * 100) / 100)), u = H.op.unid ? H.op.unid() : 'mm';
    COLF = COLP && H.op.color ? H.op.color : null;
    const v = DES ? desarmar(c, p) : c; VIS = v; ARM = armado(c); H.ley.hidden = !COL;
    vista(H.is, CAM.is, v, false, true, kEf(), ZOOM, ASP, PAN); pintaMini(); ejesOri(); rotulo();
    const EV = afuera(), CT = EV ? cortes(c) : null; /* v1.10: en la ventana aparte las miniaturas son cortes */
    const nu = void 0, X4 = EV ? nu : ext4([CAM.fr, CAM.li, CAM.la, CAM.pl], v), XE = piso => EV ? nu : Object.assign({ piso }, X4); /* v1.16: encuadre común (solo en la pantalla principal) */ /* v1.11: en la ventana, cada miniatura lleva sus cotas (último parámetro de vista) */
    vista(H.fr, CAM.fr, CT ? CT.fr : v, true, nu, nu, nu, nu, nu, CT ? cotasDe('fr', c, CT.fr) : null, nu, nu, XE(true)); vista(H.li, CT ? CAM.la : CAM.li, CT ? CT.li : v, true, nu, nu, nu, nu, nu, CT ? cotasDe('lat', c, CT.li) : null, !!CT, CT ? fant(c, CT.li) : null, XE(true)); vista(H.la, CT ? CAM.li : CAM.la, CT ? CT.la : v, true, nu, nu, nu, nu, nu, CT ? cotasDe('lat', c, CT.la) : null, !!CT, CT ? fant(c, CT.la) : null, XE(true)); vista(H.pl, CAM.pl, CT ? CT.pl : v, true, nu, nu, nu, nu, nu, CT ? cotasDe('pl', c, CT.pl) : null, nu, CT && CT.pl !== c ? fantPl(c, CT.pl) : null, XE(false));
    H.t_fr.textContent = EV ? 'Corte frente' : 'Frente'; H.t_li.textContent = EV ? 'Corte L. Izq' : 'L. Izq'; H.t_la.textContent = EV ? 'Corte L. Der' : 'L. Der'; H.t_pl.textContent = EV && CT && CT.pl !== c ? 'Corte planta' : 'Planta'; /* v1.11: ya no es un corte · v1.20: lo es con op.plantaCorte */
    H.c_is.textContent = f(p.W) + '×' + f(p.H) + '×' + f(p.D) + ' ' + u + ' · ' + angTxt();
    H.c_fr.textContent = f(p.W) + '×' + f(p.H); H.c_li.textContent = f(p.D) + '×' + f(p.H); H.c_la.textContent = f(p.D) + '×' + f(p.H); H.c_pl.textContent = f(p.W) + '×' + f(p.D);
    H.chips.innerHTML = unico(ordenLista(c)).map(b => '<button type="button" class="b' + (esSel(b.id) ? ' on' : '') + '" data-id="' + esc(b.id) + '">' + esc(nomG(b, c)) + '</button>').join('');
    const NS_ = new Set(SELS.map(i => GM[i] != null ? GM[i] : i)).size; /* v1.23 · piezas, no cajas */
    const b = NS_ === 1 ? envol(c.find(q => q.id === SELS[0]), c) : null;
    if (b) { const a = [b.w, b.h, b.d].sort((x, y) => y - x); H.info.textContent = nomG(b, c) + ' · corte ' + f(a[0]) + ' × ' + f(a[1]) + ' ' + u + ' · grosor ' + f(a[2]); }
    else H.info.textContent = NS_ > 1 ? NS_ + ' piezas seleccionadas' : (EV ? 'Toca una pieza en la isométrica, en un corte o en el árbol.' : 'Toca una pieza en cualquier vista o en los botones.');
  }
  const colorPieza = () => COLP;
  function redib() { if (RAF) return; RW = (PW && !PW.closed) ? PW : window; RAF = RW.requestAnimationFrame(() => { RAF = 0; if (!H || !CAJ.length) return; vista(H.is, CAM.is, VIS, false, true, kEf(), ZOOM, ASP, PAN); pintaMini(); ejesOri(); H.c_is.textContent = H.c_is.textContent.split(' · ')[0] + ' · ' + angTxt(); }); }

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
    '.vv-is svg{width:100%;height:auto;display:block;max-height:360px;max-height:min(40vh,100cqw)}' +
    '.vv-is{position:relative}.vv svg.vv-ejes{position:absolute!important;left:8px!important;bottom:8px!important;top:auto!important;right:auto!important;width:72px!important;height:72px!important;max-height:none!important;pointer-events:none;overflow:visible}' + /* v1.25 · ejes (72 px // ESTIMADO); !important para ganarle al #b3.full del boceto */
    '.vv svg.vv-ejes line{stroke-width:2px;vector-effect:non-scaling-stroke;stroke-linecap:round;pointer-events:none}.vv svg.vv-ejes polygon{stroke:none;cursor:default;pointer-events:none}.vv svg.vv-ejes circle{fill:none;stroke-width:1.6px;vector-effect:non-scaling-stroke}' +
    '.vv svg.vv-ejes .e-x{stroke:#e5534b;fill:#e5534b}.vv svg.vv-ejes .e-y{stroke:#5fcf80;fill:#5fcf80}.vv svg.vv-ejes .e-z{stroke:#5b9dff;fill:#5b9dff}.vv svg.vv-ejes circle.e-x,.vv svg.vv-ejes circle.e-y,.vv svg.vv-ejes circle.e-z{fill:none}' +
    '.vv svg.vv-ejes text{font-size:.5px;font-weight:700;text-anchor:middle;stroke:var(--bg);stroke-width:.1px;paint-order:stroke;stroke-linejoin:round;pointer-events:none}' + /* angosto: 40 % del alto de pantalla o el ancho del visor // ESTIMADO (la primera línea es el respaldo sin container queries) */
    '.vv-cap{font-size:.78rem;color:var(--muted);margin-top:4px;display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap}.vv-cap b{color:var(--gold);font-weight:500}' +
    '.vv-mini{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:10px}.vv-mini figure{border:1px solid var(--brd);border-radius:10px;padding:4px;margin:0}' +
    '.vv-mini .vv-cap{display:block;font-size:.68rem;line-height:1.25}.vv-mini .vv-cap span{display:block}' +
    '.vv-div{display:none}.vv-v{aspect-ratio:1}.vv-v svg{width:100%;height:100%;display:block}' +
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
    '@media(pointer:fine){.vv-ic{width:30px;min-width:30px;height:30px;min-height:30px;border-radius:6px}.vv-ic svg{width:18px;height:18px}.vv-sep{height:20px}.vv-tool{gap:4px}.vv-aj{top:40px}.vv-aj .chk{min-height:28px}.vv-chips .b{min-height:26px;padding:0 8px;font-size:.78rem}}' + /* v1.18 · compacto con ratón: 30 / 18 / 20 / 28 / 26 px // ESTIMADO */
    '.vv svg polygon{fill:var(--neutro);stroke:var(--txt);stroke-opacity:.5;stroke-width:1;vector-effect:non-scaling-stroke;cursor:pointer}' +
    '.vv .r-lateral,.vv .r-entrepano,.vv .r-division,.vv .r-tapa{fill:var(--wood2)}.vv .r-base{fill:var(--wood)}.vv .r-fondo{fill:color-mix(in srgb,var(--wood) 55%,var(--bg))}' +
    '.vv .r-puerta{fill:var(--wood);fill-opacity:.55}.vv .r-frente{fill:var(--wood)}.vv .r-barra{fill:var(--muted)}' +
    '.vv svg polygon.dim{fill:var(--surf-light);fill-opacity:1;stroke-opacity:.25}' +
    '.vv svg polygon.luz{fill:#fff;fill-opacity:.16;stroke:none;pointer-events:none}.vv svg polygon.sombra{fill:#000;fill-opacity:.28;stroke:none;pointer-events:none}' +
    '.vv svg polygon.cortada{stroke:var(--txt);stroke-opacity:.95;stroke-width:1.8px}.vv-arbol:empty{display:none}' + /* v1.10 */
    '.vv svg polygon.fant.fl{fill:var(--txt);fill-opacity:.05;stroke:var(--txt);stroke-opacity:.55}.vv svg polygon.fant{fill:none;stroke:var(--gold);stroke-opacity:.95;stroke-width:1.6px;stroke-dasharray:4 3;vector-effect:non-scaling-stroke;pointer-events:none}' + /* v1.14 // ESTIMADO */
    '.vv svg .vv-cota text.cf{fill:var(--c-fr)}.vv svg .vv-cota text.ca{fill:var(--c-at)}' +
    '.vv-mini .vv-cap b{padding-left:5px;border-left:3px solid var(--neutro)}.vv-mini .vv-cap b[data-vv="t_fr"]{border-left-color:var(--c-fr)}.vv-mini .vv-cap b[data-vv="t_li"]{border-left-color:var(--c-iz)}.vv-mini .vv-cap b[data-vv="t_la"]{border-left-color:var(--c-de)}.vv-mini .vv-cap b[data-vv="t_pl"]{border-left-color:var(--c-pl)}' + /* v1.14: rayas // ESTIMADO 3 px */
    '.vv svg polygon.selo{fill:none;stroke:var(--gold);stroke-opacity:1;stroke-width:2.5px;pointer-events:none}' +
    '.vv svg polygon.alm{fill:transparent;stroke:var(--txt);stroke-opacity:.7}.vv svg polygon.alm.dim{stroke-opacity:.2}' +
    '.vv svg polygon.alm.sel{fill:var(--gold);fill-opacity:.22;stroke:var(--gold);stroke-opacity:1;stroke-width:1.5px;pointer-events:stroke}' +
    '.vv svg polygon.hit{fill:none;stroke:transparent;stroke-width:16px;pointer-events:stroke}' +
    '.vv svg polygon.lado{fill:none;stroke-opacity:1;stroke-width:2.2px;stroke-linejoin:round;pointer-events:none}.vv svg polygon.lado.dim{fill:none;stroke-opacity:.3}' +
    '.vv-mini svg polygon.lado{stroke-width:1.6px}' +
    '.vv svg polygon.l-fr{stroke:var(--c-fr)}.vv svg polygon.l-iz{stroke:var(--c-iz)}.vv svg polygon.l-de{stroke:var(--c-de)}.vv svg polygon.l-at{stroke:var(--c-at)}.vv svg polygon.l-pl{stroke:var(--c-pl)}.vv svg polygon.l-ba{stroke:var(--c-ba)}' +
    '.vv svg .vv-cota{pointer-events:none}.vv svg .vv-cota path{fill:none;stroke:var(--muted);stroke-width:1.2;vector-effect:non-scaling-stroke}.vv svg .vv-cota text{fill:var(--muted);stroke:none;font-family:var(--S)}.vv svg .vv-cota text.es{fill:var(--txt);font-weight:700;opacity:.8}.vv svg .vv-cota text.in{fill:var(--txt);opacity:.85}'; /* v1.11 · v1.12: .in */
  /* v1.9 · estilo propio de la ventana aparte: el alto lo reparte la disposición flexible (la isométrica toma lo que sobra) */
  const CSSVEN = 'body.vv-ven{margin:0;padding:12px;min-height:0}body.vv-ven::after{display:none}' +
    '@media(min-width:544px){' +
    'body.vv-ven{box-sizing:border-box;height:100vh;overflow:auto}' +
    'body.vv-ven .vv-root{height:100%;display:flex;flex-direction:column}' +
    'body.vv-ven .vv-main{flex:1 1 0;min-height:0;grid-template-rows:minmax(0,1fr);align-items:stretch}' +
    'body.vv-ven .vv-stage{display:flex;flex-direction:column;min-height:0;min-width:0}' +
    'body.vv-ven .vv-stage>*{flex:none}' +
    'body.vv-ven .vv-stage>.vv-aj{position:absolute}' +
    'body.vv-ven .vv-stage>.vv-is{flex:1 1 0;min-height:260px;position:relative}' + /* 260 px // ESTIMADO */
    'body.vv-ven .vv-is svg{position:absolute;top:0;left:0;width:100%;height:100%;max-height:none}' +
    'body.vv-ven .vv-rail{max-height:none;min-height:0}' +
    '}' +
    'body.vv-ven .vv-chips{display:none}' + /* v1.10: sin lista de piezas en la ventana */
    'body.vv-ven .vv-mini svg polygon:is(.r-lateral,.r-base,.r-tapa,.r-division,.r-entrepano,.r-fondo):not(.dim){stroke:var(--bg);stroke-opacity:.9;stroke-width:.9px}' + /* v1.12: línea oscura entre piezas (fina: las piezas miden unos 3 px) */
    'body.vv-ven .vv-mini svg polygon.cortada:not(.dim){fill:color-mix(in srgb,var(--wood2) 30%,var(--txt));stroke:var(--bg);stroke-opacity:1;stroke-width:1.1px}body.vv-ven .vv-mini svg polygon.cortada.r-base:not(.dim){fill:color-mix(in srgb,var(--wood) 45%,var(--txt))}' +
    'body.vv-ven .vv-arbol #ct-rec{margin-bottom:6px!important;padding:3px 10px;font-size:.74rem;line-height:1.3}body.vv-ven .vv-arbol .ct-th{margin-bottom:6px}' + /* v1.12: franja y encabezado más bajos */
    '@media(min-width:900px){' + /* 900 px y 420 px // ESTIMADO (v1.11: antes 340 px) */
    'body.vv-ven .vv-main{grid-template-columns:minmax(0,1fr) 420px}body.vv-ven .vv-v{aspect-ratio:auto}' +
    'body.vv-ven .vv-mini{gap:5px}body.vv-ven .vv-rail{gap:6px}body.vv-ven .vv-mini figure{padding:3px 5px}' + /* v1.12 */
    'body.vv-ven .vv-mini .vv-cap{display:flex;justify-content:flex-start;gap:5px;align-items:baseline;font-size:.68rem;line-height:1.2;margin-top:1px}body.vv-ven .vv-mini .vv-cap span{display:inline}body.vv-ven .vv-mini .vv-cap span:not(:empty)::before{content:"· "}' +
    'body.vv-ven .vv-arbol{flex:var(--vv-b,50) 1 0;min-height:0;overflow-y:auto}' + /* v1.13: reparto por proporción (--vv-a / --vv-b) */
    'body.vv-ven .vv-mini{flex:var(--vv-a,50) 1 0;min-height:0;grid-template-rows:repeat(2,minmax(0,1fr))}body.vv-ven .vv-mini figure{display:flex;flex-direction:column;min-height:0;min-width:0}' +
    'body.vv-ven .vv-v{flex:1 1 0;min-height:0;position:relative}body.vv-ven .vv-v svg{position:absolute;top:0;left:0;width:100%;height:100%}' +
    'body.vv-ven .vv-div{display:block;flex:none;height:8px;margin:-3px 0;position:relative;cursor:row-resize;touch-action:none}body.vv-ven .vv-rail:has(.vv-arbol:empty) .vv-div{display:none}' +
    'body.vv-ven .vv-div::before{content:"";position:absolute;left:50%;top:50%;width:44px;height:3px;transform:translate(-50%,-50%);border-radius:2px;background:var(--brd)}body.vv-ven .vv-div:hover::before,body.vv-ven .vv-div.on::before{background:var(--gold)}' +
    '}' +
    '@media(min-width:1200px){' + /* 1200 px y 580 px // ESTIMADO (v1.11: antes 530 px) */
    'body.vv-ven .vv-main{grid-template-columns:minmax(0,1fr) 580px}' +
    '}';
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
    '<div class="vv-rail"><div class="vv-mini">' + [['fr', 'Frente'], ['li', 'L. Izq'], ['la', 'L. Der'], ['pl', 'Planta']].map(a => '<figure><div class="vv-v" data-vv="' + a[0] + '"></div><div class="vv-cap"><b data-vv="t_' + a[0] + '">' + a[1] + '</b><span data-vv="c_' + a[0] + '"></span></div></figure>').join('') + '</div>' +
    '<div class="vv-div" data-vv="div" role="separator" aria-orientation="horizontal" title="Arrastra para cambiar el reparto · doble clic: 50 / 50"></div><div class="vv-arbol" data-vv="arbol"></div>' + /* v1.10: hueco del árbol (ventana aparte) */
    '<div class="vv-chips" data-vv="chips"></div></div></div>' +
    '<p class="vv-msg" data-vv="msg" role="alert" hidden></p></div>';

  function limpiar() {
    OFF.forEach(f => f()); OFF = []; if (RAF) { try { RW.cancelAnimationFrame(RAF); } catch (e) { } RAF = 0; } RW = window; H = null;
  }
  function montar(host, op) {
    limpiar(); inyectaCss(); host.innerHTML = HTML;
    const g = k => host.querySelector('[data-vv="' + k + '"]');
    H = { host, op: op || {}, is: g('is'), fr: g('fr'), li: g('li'), la: g('la'), pl: g('pl'), zv: g('zv'), tit: g('tit'), ley: g('ley'), chips: g('chips'), info: g('info'), msg: g('msg'), av: g('av'),
      arbol: g('arbol'), t_fr: g('t_fr'), t_li: g('t_li'), t_la: g('t_la'), t_pl: g('t_pl'), c_is: g('c_is'), c_fr: g('c_fr'), c_li: g('c_li'), c_la: g('c_la'), c_pl: g('c_pl') };
    SELS = Array.isArray(op && op.sel) ? op.sel.slice() : [];
    { /* v1.13: división móvil miniaturas / árbol (solo se ve en la ventana aparte) */
      const rail = host.querySelector('.vv-rail'), dv = g('div'), mn = rail && rail.querySelector('.vv-mini');
      const pon = p => { RAILP = Math.max(25, Math.min(75, Math.round(p * 10) / 10)); rail.style.setProperty('--vv-a', RAILP); rail.style.setProperty('--vv-b', 100 - RAILP); };
      if (rail && dv && mn) {
        pon(RAILP);
        dv.addEventListener('pointerdown', e => {
          if (e.button || !H.arbol.offsetHeight) return; e.preventDefault();
          const top = mn.getBoundingClientRect().top, tot = mn.offsetHeight + H.arbol.offsetHeight, hd = dv.offsetHeight / 2; if (!tot) return;
          try { dv.setPointerCapture(e.pointerId); } catch (x) { } dv.classList.add('on');
          const mv = ev => pon((ev.clientY - top - hd) / tot * 100);
          const fin = () => { dv.removeEventListener('pointermove', mv); dv.removeEventListener('pointerup', fin); dv.removeEventListener('pointercancel', fin); dv.classList.remove('on'); dibuja(); };
          dv.addEventListener('pointermove', mv); dv.addEventListener('pointerup', fin); dv.addEventListener('pointercancel', fin);
        });
        dv.addEventListener('dblclick', () => { pon(50); dibuja(); });
      }
    }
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
      const d = e.target.closest('[data-id]'); if (d) sel(d.dataset.id, afuera() && !!e.target.closest('[data-vv="li"],[data-vv="la"]')); /* v1.15: por nivel solo en los cortes laterales de la ventana */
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
    H.msg.hidden = true; CAJ = cajas.map(b => Object.assign({}, b, { y: b.z, z: b.y })); GM = {}; CAJ.forEach(b => { if (b.g != null) GM[b.id] = b.g; }); /* v1.17 · entrada: y = profundidad, z = altura; por dentro el visor sigue con y = altura, z = profundidad */
    const ids = new Set(cajas.map(b => b.id)), n = SELS.filter(i => ids.has(i));
    if (n.length !== SELS.length) { SELS = n; cb(SELS, 'datos'); }
    dibuja(); return true;
  }
  function seleccionar(ids) { SELS = Array.isArray(ids) ? ids.slice() : (ids ? [ids] : []); if (CAJ.length) { const s = new Set(CAJ.map(b => b.id)); SELS = SELS.filter(i => s.has(i)); } dibuja(); }
  /* ---- Ventana aparte (v1.3) ---- */
  const ventanaOk = () => !!(root.matchMedia && root.matchMedia('(hover:hover) and (pointer:fine)').matches);
  const devuelveArbol = () => { if (AR && ARC) { try { ARC.appendChild(document.adoptNode(AR)); } catch (e) { } } AR = ARC = null; };
  function alojar(el, casa) { if (!el || !casa || !H || !H.arbol || !afuera()) return false; try { devuelveArbol(); PW.document.adoptNode(el); H.arbol.appendChild(el); AR = el; ARC = casa; return true; } catch (e) { return false; } }
  function cierraVentana(m) { /* cierra sin devolver el visor ni avisar (la app va a redibujar la pantalla) */
    if (!PW) return; devuelveArbol(); console.info('[vistas] ventana cerrada: ' + (m || 'app')); const w = PW; PW = null; PR = null; PCB = null; clearInterval(PT); if (PMO) { PMO.disconnect(); PMO = null; } try { if (!w.closed) w.close(); } catch (e) { }
  }
  function traer(m) { /* el visor vuelve a su sitio, la ventana se cierra y se avisa a la app */
    if (!PW) return; console.info('[vistas] ventana cerrada: ' + (typeof m === 'string' ? m : 'traer')); const w = PW, cb = PCB; devuelveArbol(); PW = null; clearInterval(PT); if (PMO) { PMO.disconnect(); PMO = null; }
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
    const ex = d.createElement('style'); ex.textContent = CSSVEN; d.head.appendChild(ex);
    PW = w; PR = r; PCB = alCerrar || null; d.body.appendChild(d.adoptNode(r)); if (RAF) { window.cancelAnimationFrame(RAF); RAF = 0; } RW = w; H.mover(w);
    PMO = new MutationObserver(() => d.documentElement.setAttribute('data-tema', document.documentElement.getAttribute('data-tema') || 'dark')); PMO.observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema'] });
    w.addEventListener('pagehide', () => traer('ventana (pagehide)')); PT = setInterval(() => { if (PW && PW.closed) traer('revisión (closed)'); }, 400);
    if (CAJ.length) dibuja(); try { w.focus(); } catch (e) { } return true;
  }
  root.addEventListener('pagehide', () => cierraVentana('principal (pagehide)'));
  function mini(host) { MI = host || null; if (!MI) return; if (VIS.length) pintaMini(); }
  root.DespieceVistas = { VERSION, EJES: 'xyz', montar, datos, seleccionar, limpiar, colorPieza, mini, sacar, traer, afuera, alojar, ventanaOk, cerrar: () => cierraVentana('app'), montado: host => !!(H && H.host === host && host.isConnected) };
})(typeof window !== 'undefined' ? window : this);
