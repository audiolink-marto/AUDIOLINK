# Base de Conocimiento Completa — Marto / Audiolink (`claude-memory-2026-11-28`)

> **Fecha de corte del respaldo:** 28 de noviembre de 2026  
> **Archivos consolidados en esta síntesis:** 49 archivos `.md` revisados (`profile.md`, `people/*`, `topics/*` y `areas/*` compartidos en la sesión). *(Nota: en el listado inicial del ZIP figuraban 53 entradas contando carpetas y archivos no pegados en los lotes).*

---

## 1. Perfil y Equipo

### Perfil Principal (`profile.md`)
* **Nombre:** Marto (Martín Zambrano).
* **Rol:** Productor general / director de producción y logística, y diseñador-desarrollador de la plataforma Audiolink.
* **Ubicación:** Cali, Valle del Cauca, Colombia.
* **Idioma principal y de trabajo:** Español.

### Personas y Equipo (`people/`)
* **Marto:** Productor general; en proyectos como Negro Novoa asume dirección artística, logística y co-mezcla, además de ser líder/colaborador cercano y desarrollador único de Audiolink.
* **Alejo (`alejo.md`):** Productor musical del equipo pequeño de Audiolink; con todos los clientes realiza la convocatoria y llamadas a músicos. Marto lo apoya en selección de músicos (según formato y género) y logística. Tiene doble rol en Audiolink: productor musical y cliente (en noviembre de 2026 Marto produce un proyecto suyo). En **Negro Novoa** figura como director musical / coordinador de músicos y ocasionalmente colabora en la gestión de datos de proyectos.
* **Alejandro Londoño (`alejandro-londono.md`):** Director musical del proyecto de grabación **Negro Novoa**.
* **Germán Albano (`german-albano.md`):** Parte del equipo pequeño de Audiolink; se encarga de edición y mezcla (incluyendo el proyecto **Negro Novoa**).
* **Camilo Silva (`camilo-silva.md`):** Parte del equipo pequeño de Audiolink; se encarga del mastering. En **Negro Novoa** realiza mastering en cinta analógica. Marto intermedia con él la comunicación para alcanzar el estándar de calidad del máster.
* **Poncho (`poncho.md`):** Cliente de dos proyectos de investigación —videos cortos de 30 s con IA y tienda virtual de repuestos para vehículos eléctricos—; recibe resúmenes diarios desde la hoja contador de Audiolink.

---

## 2. Metodología y Flujos de Trabajo

### Funciones de Producción (`funciones-de-produccion.md`)
* **Ensamble:** Acompaña desde el ensamble; supervisa la maqueta guía y los scores de grabación cuando no los elabora él.
* **Grabación:** Supervisa y anota técnicas y preamps; define el orden de grabación de instrumentos; coordina tomas y sesiones; asigna y distribuye el tiempo en estudios; gestiona backups.
* **Edición y mezcla:** Supervisa calidad de consolidaciones y tomas; busca concepto y define diseño sonoro; asigna equipos de mezcla y tiempo en estudio.
* **Master:** Intermedia con Camilo Silva la comunicación para el estándar de calidad; envío y recepción de correos y material de audio.
* **Funciones adicionales aprobadas:** Aprobaciones y revisiones con el cliente, control de cronograma y presupuesto, entrega final (formatos y versiones), y organización de sesiones y archivos.
* **Límites de rol:** La convocatoria y llamadas a músicos **no** son suyas (las hace Alejo); con él trabaja selección (formato/género) y coordinación logística.
* **Uso en cotizaciones:** Desglose incluido en el PDF junto a la línea *Labor de Producción* en versión corta editable por cotización (`cotizador.html` v9.60); el bloque final se denomina *"Tareas varias"* (no *"Transversal"*).

### Arquitectura Estándar de Apps HTML de Un Solo Archivo (`single-file-app-workflow.md`)
* **Origen:** Fijada a partir del primer cotizador hecho para **ICESI 312**.
* **Flujo de construcción:** Primero un widget comparador de paletas (5 opciones, maqueta fiel) antes de comprometerse; luego un set de efectos.
* **Set de efectos:** Medidor VU de 7 barras (keyframes CSS escalonados), textura de grano (`body::after` con SVG `feTurbulence`, opacidad `0.02`), brillo en hover de paneles, anillo de foco en inputs, contador animado (`requestAnimationFrame`, ease-out cúbico) y transición en hover de filas.
* **Paleta y estilos:** Variables CSS en `:root` (`--bg`, `--surf`, `--gold`, `--muted`) más 4 referencias fijas en CSS de impresión y JS; tema oscuro *"Oro Profundo"*.
* **Patrones UI:** Desplegables colapsables, insignias de estado de 3 niveles y tarjetas de contacto.
* **Stack:** Firebase/Firestore + Cloudinary + sitios estáticos en Git, con HTML/CSS/JS vanilla.

---

## 3. Ecosistema Audiolink

### Arquitectura, Stack y Módulos (`audiolink.md`)
* **Naturaleza:** Ecosistema de aplicación web estática para gestión de estudio de audio/música, construido y mantenido en solitario por Marto.
* **Stack:** Firebase/Firestore + Cloudinary + GitHub Pages (Git, no Netlify), HTML/CSS/JS vanilla. Nació de un solo `proyecto.html` y se refactorizó en `nav.js`, `firebase-config.js`, `utils.js` y páginas independientes.
* **Autenticación y reglas:** Reglas de Firestore con patrón `esStaff()`; autenticación de equipo mediante colección `equipoInterno` (por correo) y `estaModoOfflineActivo()` en `firebase-config.js`. Excepciones públicas intencionales: `vaca.html` y `consentimiento.html`.
* **Portal de ingenieros:** Colección `ingenieros/{correo}`, regla `esIngenieroDe(proyectoId)`, mapa `rolesPorProyecto`, portal `ingeniero.html` con segunda instancia de Firebase Auth, y `login.html` con redirección `?next=`.
* **Utilidades (`utils.js`):** Centraliza `escapeHtml()`, `hoyISO()`, `esFechaVencida()`, `tiempoRelativo()` y `estadoRecordatorio()`.
* **Modo offline (`ARQUITECTURA.md`):**
  * *Fase 1 (solo lectura):* `offline-mock.js`, patrón `crearDB()`, botón *"Descargar catálogos"* en `index.html`, `_listenersVivos` en más de 18 páginas. Pendiente conectar las 4 colecciones de `cocina.html` al botón de catálogos.
  * *Fase 2:* Cola de sincronización y detección de conflictos.
* **Módulos del ecosistema:** `cocina.html` (ventas, insumos y recetas con compras y costeo; reemplazó una hoja de Google Sheets), `menu.html` (portal público), `compras.html` (portal con PIN, solo lectura), `logistica.html`, `bitacora.html`, `vaca.html`/`vacas.html` (ahorro grupal, pagos Nequi/Daviplata con QR, acento turquesa `#2dd4bf`), `eventos.html` (stageplot con arrastre y catálogo SVG `iconos-stage.js`), `egresos.html` (pagos a músicos, técnicos y estudios, gráfico mensual, CSV/PDF), `recordatorios.html`, `musico.html` (portal de músicos con RSVP y consentimiento), `ensayo.html`, `compartir.html`, portal y portal compartido, `checklist.html`, `acotador.html`, `despiece.html`, y páginas separadas para *Músicos* y *Estudios*.
* **Notas pendientes:** En `musicos.html`, el lightbox de PDF queda en blanco porque Cloudinary bloquea por defecto la entrega de PDF/ZIP (no es un bug; opciones: subir solo imágenes o habilitar entrega en Cloudinary; se retoma solo si se pide). Prepara versión `.exe` de Audiolink (`icon-circular.ico`) y quiere el logo circular también en la web (probándolo primero en `ensayo.html`).

### Navegación, Sidebar y UI Estándar (`audiolink-nav-ui.md`)
* **Escritorio ($\ge 769\text{ px}$):** Sidebar fijo a la izquierda (`.sidebar`, `.sb-brand`, `.sb-nav`, `.sb-item`, `.sb-foot`), colapsable a solo íconos (`.sidebar.collapsed`, `localStorage` `'audiolink_sb_colapsado'`) y `.main-wrap` con `margin-left` ajustable. Referencia de sidebar colapsable de escritorio: **Andamios El Progreso Central**.
* **Móvil ($\le 768\text{ px}$):** `.mobile-topbar` (logo y botón `⋮`), `.mobile-bottomnav` de 4 espacios (*Dashboard/Proyectos/Logística/Pagos*) y `.mas-mobile-panel` (*Portal de clientes, Equipo interno, Tema, Cerrar sesión*, con referencia en **PsicoGestión**).
* **Regla crítica:** Nunca `display:flex` en `body` (evita bug de Safari que muestra a la vez sidebar y barra inferior; corregido en `vacas.html` v1.8 → v1.9).
* **Controles en sidebar:** Botones solo-ícono de Tema y Cerrar sesión a los lados del dial del logo (dibujados al estilo del dial, no emojis, solo con sidebar expandido; ícono luna/sol); se retiró la fila *"Colapsar"* porque el dial cumple esa función.
* **Estilo visual:** Doble aro sin crema con ítem activo como disco encendido, halo ámbar en hover, separadores dobles, etiquetas sobrias; estilo *"dibujado a mano"* tipo hoja técnica con SVG en código (sobre-trazo en esquinas, líneas finas, ejes punteados, sin filtro de temblor); scrollbar oscura en tema oscuro (`nav.js` v1.30 / `nav.css` v1.26).
* **Checkboxes `.al-chk`:** `<input type="checkbox">` real + CSS (`24 px`, `.s` = `20 px` en listas), con color por función: dorado = ajustes, verde `.ok` = hecho/entregado, azul `.cli` = visible al cliente, rojo `.oculto` = ocultar/restringir, violeta `.sel` = selección/filtro.
* **Carga y tutoriales:** Sprite de carga del dial con *"Cargando…"* debajo y sprite centrado (en reproductores de `compartir`/`musico`/`ensayo` los minis se apilan; en `bitacora` y `guia-practica` van en línea). Tutorial spotlight estándar (overlay + anillo + tarjeta, barra de progreso, *Ant./Siguiente/Saltar*, referencia `vaca.html` v1.52 / `index.html` v1.9.26, clave `<modulo>_tutorial_v1` y botón `🎓`). Indicador offline global con punto de color, barras VU sobre el logo y banner deslizable.

### Logo, Dial y Fondos Animados (`audiolink-logo.md`)
* **Diseño del logo:** Transistor TO-92 con carita y punto ámbar (`audiolink-logo-v2.x`, aprobada v2.13 el 2026-10-05). Variante sombreada, patas algo más cortas pero alargado (no chato), cabeza al `85 %`, carita con trazo fino y párpado más chico, sonrisa ladeada (descartada sonrisa simétrica por parecerse a Amazon; fuera clave de fa y humito).
* **Entregables y animaciones:** Exportes PNG de `500 px` con y sin texto; pulso de luz CSS activable para login y portada. Horizontal y vertical = cable + pulso viajero + luz `2.4 s`; ícono solo = *al-vivo* + *al-parpadea* `3.6 s` (escritorio y móvil idénticos; MP4 móviles a `60 fps` sin salto de bucle; MP4 con texto también con parpadeo).
* **Ritmo y color:** Pulso de `3.6 s`, parpadeo cada 2 pulsos (`7.2 s`), 4 colores (bucle `14.4 s`, variando solo el pulso por ahora); variante `B+C+A` en tema claro (colores claros menos lavados + halo más intenso + rango de tono más amplio).
* **Concepto orgánico:** Busca asemejarlo a un medidor de consola / válvula de vacío (en reposo apagada, encendiéndose según envolvente sonora, aterrizando con el sonido de un bombo). Pendientes: animación HTML y MP4 vertical, y MP4 de parpadeo del ícono.

### Proyecto (`audiolink-proyecto.md`)
* **Funciones core:** Temas con estado por etapa (*Grabación/Edición/Mezcla/Mastering*), CRUD de clientes, estudios y catálogo de músicos, contratos de sesión, módulo producción con Cloudinary y lightbox, línea de tiempo y entidad `tema` con borrado suave.
* **Versiones recientes:**
  * `v5.50`: Botón *"👁️ Vista previa"* en el modal *"🔗 Portal compartido"* (abre enlace con `&preview=1` en pestaña nueva, primero en la fila de acciones, desactivado si el enlace está pausado).
  * `v5.51`: Botones del detalle reunidos en desplegable *"⚡ Acciones"* ARRIBA, cerrado por defecto, en 3 grupos (*Documentos · Herramientas · Equipo y accesos*); CSS/JS viejo sin uso (`.pdf-actions`) sin tocar.
  * Solicitudes tras `v5.51`: hacer más llamativa la sección *Acciones* (parpadeo o similar) y que las cards del listado de proyectos hereden las cards de sesión de logística (`.ses-fila`), pendiente de aprobar el resumen.

### Cotizador (`audiolink-cotizador.md`)
* **Integración y cálculos:** Hereda del proyecto vinculado (cliente, número de temas, técnicos y músicos vía listeners de Firestore); backline agrupado con subtotales y catálogo en Firestore; *Servicios Profesionales* divididos en *Musicales/Técnicos*; insignias de coincidencia sala-agenda; estudios dinámicos desde Firestore; comparador de temas con descuento por tema adicional a músicos.
* **Labor de producción (`v9.58`–`v9.60`):** Línea propia para su labor como productor (tarifa por tema con opción de valor fijo por proyecto, fuera de la base del 20 %, guardada en el proyecto bajo `produccionMarto`), aparte de *"Honorarios Producción General y Logística"*; desglose de funciones corto y editable en el PDF (`v9.60`).
* **Paquete logística `v2.141` / cotizador `v9.63`:** Encabezado de 3 líneas (*LOGÍSTICA / FICHA DE SESIÓN, RESUMEN DE SESIONES o INFORME INTERNO / fecha*), `print-color-adjust` en ficha, *"Pág. N de M"* en pie del resumen y *"Production"→"Producción"* en PDF y título *"2. Gestión de Producción y Servicios"*. Pendientes: resumen total de horas en la hoja, `\$ 0` del cotizador, totales del resumen, tamaño de letra del alcance y logo nuevo en PDFs.

### Bitácora, Logística e Íconos de Instrumentación (`audiolink-bitacora-logistica.md`, `audiolink-iconos-instrumentacion.md`)
* **`logistica.html`:** Checks de grupos de *"Instrumentación de la sesión"* con SVG inline (no CDN de Tabler), entregada `v2.132`; expansión de grupos sin cambios por ahora. En `v2.129`: encabezado PDF configurable (`header-config.js` v1.7 / `header-config.html` v1.5) con efectos de logo (opacidad, desenfoque, escala de grises, contraste, rotación, sombra), exportación Letter con margen negativo en `@page` y *"Gráficos de fondo"*, agenda global (`collectionGroup`), checklist de instrumentación con `inputList` autogenerada, subgrupos y reporte de ingeniería.
* **`bitacora.html`:** Modo aparte *"Bitácora / Post-producción"* (junto a *"Bitácora / Grabación"*), con 4 tarjetas resumen (*Edición, Mezcla, Mastering* —minutos, sesiones, pendientes— y *Entregables de mastering*), entregada `v2.98`. Lista agrupada tipo consola, canales manuales (`manual:true`), checklist por grabación por pieza y PDF rediseñado (acentos dorados, filas alternas, bloque rojo de notas internas).
* **Íconos de instrumentación (`iconos-instrumentacion.js`, `instrumentacion.js` v1.6):** Estilo toggles `SPEC_MARTO` v3.15 (cuadro oscuro, borde gris, trazo fino de `1 px`, gris apagado / color encendido, secundarios al `50 %`), colores diferenciados por grupo, cuerda floja en onda para *Cuerdas* (evitando forma de guitarra/raqueta), campo `icono` editable por grupo en `instrumentacionGrupos`, grupo *Bronces* renombrado a *Vientos* (manteniendo clave `bronces`), máximo `3 + "+N"` grupos por carta (`proyecto.html` v5.47, `logistica.html` v2.135; pendiente `bitacora.html`).

### Portal de Clientes, Portal Compartido y Checklist (`portal-audiolink.md`, `audiolink-portal-compartido.md`, `checklist-audiolink.md`)
* **`portal.html`:** Login por verificación de correo; `v2.8` resolvió permisos con `visibleCliente == true` (índice compuesto `visibleCliente` + `fecha`); mejoras de resúmenes en cards (`v2.12`–`v2.16`) y maquetas *"Visible cliente"* por sesión (`v2.27`, junto a `guia-practica.html` `v1.134`–`v1.138` y `musico.html` `v3.235`–`v3.236`). Plan de modal financiero de solo lectura sincronizado con impresión, duplicando primero antes de retirar bloques.
* **`portal-compartido.html` (`v1.6`) y reglas Firestore `v2.49`:** Acceso por token `?t=`, código financiero de 10 caracteres (`XXXXX-XXXXX`) en `sessionStorage`, un solo enlace por proyecto (regenerar revoca el anterior), snapshot con debounce de 3 s + botón *"Actualizar ahora"*, respuesta única del cliente (`Acepto` / `Tengo cambios`, id fijo `respuesta`, solo `create`) aprobable desde `proyecto.html` (`v5.48`), maquetas en resumen (`v1.1` / `v5.49`, `preload="none"`), chip de estado (`v1.6`) y vista previa con `&preview=1` (`v1.2` / `v5.50`).
* **Checklist (`checklist.html` v1.8, `checklist-vista.js` v1.3, `checklist-cliente.html` v1.5):** Visibilidad opcional por casilla de *"Fecha propuesta"* (alertas suaves sin rojo; *"vence pronto"* = 3 días; casillas hechas no vencen), responsable y notas internas para cliente/Alejo; formato fecha `15 dic 2026`, filtro *"Solo con fecha o vencidas"*, pestaña *"📅 Fechas"*, ayudas en `edi.2`, `mez.4` y `mas.4`, modal de vista previa y vinculación con `compartirinfo.html` (`v1.6`), portal compartido y clientes.

### Ensayo y Compartir (`audiolink-ensayo-compartir.md`)
* **`ensayo.html` (`v3.297`):** Práctica con login Firebase Auth y colección `GUIAS2`, reutilizando motor de metrónomo/onda/ID3/secciones/PDF de `musico.html`. Sin redondeo de BPM (`123.45` preservado); corrección `tSec < 0` en `dibujarWaveform` (`ensayo` v3.184, `musico` v3.188); loops guardados por tema (`loop`) y por sección (`loopSeccion`); menú `⋮`, chips de categoría, modal *"Editar tema"*, botón *"↗ Ver hoja"* (`v3.253`), respaldo al copiar link en móvil y reordenamiento con asa `≡` más `↑↓`.
* **`compartir.html` (`v2.26`):** Comparte motor de click/loops con `ensayo.html`; botones de loop limpios (`v1.9`), tema claro/oscuro (`v2.2`–`v2.3`, clave `'audiolink_tema'`, sin `nav.js`), tutorial `compartir_tutorial_v1` (`v2.4`–`v2.5`) y eliminación definitiva de botones/librerías de exportación PDF (conservando guía de ejercicio en imagen).

---

## 4. Herramientas Web Independientes

### Acotador (`acotador.md`)
* **Propósito:** Colocar cotas manuales tipo CAD sobre fotografías (similar a Image Meter) para comunicar medidas a clientes en web y PDF, subiendo imágenes a Cloudinary con preset unsigned `COTASUP` (sin sobrescritura).
* **Evolución:** `v1.0`–`v1.0.2` (cotas manuales, escala relativa al ancho, tope `3000 px` lado largo en JPG `0.9`, vistas carta/media hoja/celular, tema claro/oscuro, corrección de rastro en arrastre y delimitación de cota dentro de la foto); `v1.2`–`v1.3` (lupa al colocar/arrastrar puntos, margen, color automático por cota, guardado/reabrir cotas y duplicar cota); `v1.4` / `v1.4.1` (proyectos multifoto hasta 30 fotos, reordenamiento `◀ ▶`, borrado por lote, confirmación al descartar cambios sin guardar, reglas `firestore_v2_50.rules` con `esStaff()`).
* **Siguiente etapa (`v1.5`):** Visor externo (`ACOTADOR-PORTAL`) para que el cliente marque aprobación por foto y deje comentarios breves. Futuras mejoras (`v2.0+`): zoom/pan, rotación/EXIF, escala de referencia, ajuste magnético y tipos extra de cota.

### Despiece RH (`despiece-rh.md`)
* **Propósito:** Calculador de material y corte de láminas RH para muebles de hogar (camas, armarios, escritorios, mesas de noche), pensado inicialmente para su jefe y uso propio dentro del ecosistema Audiolink.
* **Especificaciones clave:** Lámina por defecto `183 x 244 cm` (editable, con opciones en `mm`), tres documentos de salida (*plano de corte, lista para almacén y cotización para cliente*), ingreso con Google y acceso alternativo correo/contraseña, marca *"LOGO LED"* con tema *Oro Profundo* + furnicultura y toggle `despiece_tema`, visor de vista previa (ver como usuario + reportes), exportación por impresión/PDF sin librerías, y cálculos de corte (`por lámina`, `por corte` incluyendo refilado, o proporcional por área neta), veta opcional y cotización con rubros (*lámina, canto por metro, corte, herrajes, mano de obra, transporte y margen*).
* **Avances (2026-11-28):** `despiece-motor.js` v1.0, `firestore_v2_53.rules`, `despiece.html` v1.0 / v1.1 operativo, y aprobación para `v1.2` con módulo `despiece-visual.js` (pieza en vivo, plano táctil y corte paso a paso en móvil y PC).

---

## 5. Plugins JSFX (REAPER) y Emulación DSP

### Familia MARTO y Convenciones (`marto-plugins.md`)
* **Marca:** `MARTO` como fabricante común para agrupar todos los plugins JSFX en el diálogo *Insertar FX* de REAPER.
* **Catálogo:** `EHP`, `E MF` (antes `ELMF`), `AutoVolume MARTO`, `Clip`, `Crest`, `VUBar`, `TAPE`, `SHAPER`, `SPEC`, `GONIO`, `WIDTH`, `PHASE`, `TILT`, `EQ`, `Opto Comp` y `Opto DynEQ`.

### Emulación Kirchhoff-EQ y Bandas (`kirchhoff-emulacion.md`, `ehp-marto.md`, `elmf-marto.md`)
* **Configuración de medición:** Renders WAV `48 kHz`, `32 bits float` con impulso (`0.5` en muestra `4800`), fase mínima, *Tight Mode + Adaptive Noise Shaping*, `2x` y `117-bit` apagados, banda en *Left Right*, estéreo `L=R`.
* **`E MF MARTO` (`E_MF_MARTO_v0_9_3.jsfx`):** Evolución de `ELMF_MARTO` sobre estructura de `EHP_MARTO` v0.8.1 (ruteo `L+R/L/R/M/S` y escuchas, GUI completa/compacta, diseño de campana Orfanidis, selección de banda con clic izquierdo sobre el punto). En `EHP_MARTO` v0.8.1 se trabajó snap en frecuencia/ganancia, topes en gráfico/rueda y limpieza de etiquetas en gráfico embebido (`\le 100\text{ px}`).
* **`VT LS` (`VTLS_MARTO_v1.0.jsfx`):** Frecuencia `10–30000 Hz`, ganancia `±12 dB`, `Q` bloqueada, `Shape` `0–100 %` modelado por tabla de 10 puntos interpolada con numerador anclado en $\sqrt{F \cdot \text{Nyquist}}$.
* **`250HS` y `SHELF MARTO`:** `250HS` (high shelf modelado como campana ancha hasta `30000 Hz`, aceptando `~0.1 dB` como `v1.0 // ESTIMADO`). Plugin combinado `SHELF MARTO` (`VT LS` + `250HS` + `Blue`, con `Blue` hasta `~40000 Hz`).

### Opto Comp y Opto DynEQ (`opto-comp-emulacion.md`, `opto-comp.md`, `opto-dyneq.md`)
* **`Opto_Comp` (emulación RComp / Waves):** Ley estática por tabla empírica interpolada por `(nivel − umbral, ratio)`, modo *Opto* y *Smooth* (sin *Electro* ni *Warm* por ahora), `Gain` makeup post-compresión, `Mix` lineal seco/mojado, y modelado de `ARC` (`v2.0`) y versión `M/S` (`Opto_Comp_v3.1` y variantes `v3.x` con canal `M+S` y rejilla 3x3 + `VU MAX` / `PK MAX`). Interfaz con `UI_Widgets` (`v1.31`/`v1.32`), `Shift + rueda` para ajuste fino (`10 %`), picos `PK E` y `PK S` con colores por zonas (`-3` a `-90 dB`, umbral `-6 dBFS`).
* **`Opto_DynEQ` (`v0.5.jsfx`):** EQ dinámico de 2 bandas (`LMF` y `HMF`) con motores propios basados en `Opto_Comp_MS_v3_2` y `E_MF_MARTO_v0_9_3`, sidechain pasa-banda de 2.º orden en serie, selector `L+R/L/R/M/S`, `Q` del detector independiente con *Enlazar Q*, rango bipolar `±12 dB` (inicia en `0`, doble clic resetea a `0`, arrastre/rueda en gráfico ajusta rango) y ratio en `%` ($1 - 1/\text{ratio}$, `0–98 %`, defecto `75 %` = `4:1`).

### Dinámica, Medición y Saturación (`marto-clip.md`, `marto-crest.md`, `vubar-marto.md`, `tape-marto.md`, `shaper-marto.md`, `waveshaper-marto.md`, `tilt-marto.md`, `ui-widgets-jsfx.md`)
* **`UI_Widgets` & `Test_FXParam`:** Librería `@gfx` para REAPER 7.3 con knobs, LEDs, medidor GR de 4 zonas de `3 dB`, grilla adaptativa por ancho (`80 px` a `>400 px`) y sliders con medidores integrados (`ui_sl_in`/`out`/`gr`, escala independiente, modo bipolar `ui_sl_zero`, marcas de nivel `-18, -6, -3, 0 dB`).
* **`Marto_Clip` (`v0.9`–`v1.5`):** Clipper de pista con `Marto_CrestInst`, barra GR, barra verde CR en salida, `Marto_MeterBlock` y rejilla 3x3 + `VU MAX`/`PK MAX`; referencia de UI para `TAPE`, `SHAPER` y `EQ`.
* **`Marto_Crest` (`v1.13` + módulo `v1.12`):** Factor de cresta, RMS/VU y ganancia Pre/Post (`POST/PRE` conectado al slider real, clic derecho en ganancia para alternar, `Gain Match` en modo VU al clic en LED forzando `POST`), perfiles *Percusivo/Sostenido* (`CR`, `PK`, `POST`) y *Master* (`MAX` del PLR).
* **`Marto_VUBar` (`v2.9`–`v2.22`):** Medidor de barra VU con ruteo `L/R/M/S` (`Marto_Route`), rueda sobre fila numérica, detección automática mono/estéreo (`Off/Auto` en slider 16 para vista `L+R`), `Marto_PeakCell` (`-INF` y colores de zona) y flash de barra desde `-6 dBFS`.
* **`TAPE_MARTO` (`v0.3`/`v0.3.1`):** Saturador de cinta orientado a UI tipo `Clip` en 3 columnas, `Gain Match` con compensación automática de pico y `Marto_MeterBlock`.
* **`SHAPER_MARTO` & `Waveshaper` (`SHAPER_MARTO_v0.1.jsfx`):** Saturador/waveshaper de 1 banda (*campana* o *shelf* reutilizando `E_MF` y `SHELF_MARTO_v0.2`), modos *Clean, Class B, Tube, Solid, Rectify, Half Rectify, Tape*, ADAA, *De-Emphasis*, *Mix* ($\text{out} = x + m \cdot \text{bs}$), *Link* dividiendo por drive $g$ e *Input* `0..+30 dB` / *Output* `-24..+12 dB`.
* **`TILT_MARTO` (`v3.0`–`v3.6.2`):** Tilt equalizer con bancos `L/R/M/S/L+R`, indicadores de banco editado y reinicio con doble clic / `Ctrl + doble clic`, rediseño de filtro simétrico ($\pm T/2$) con suavizado de `15 ms` en `v3.6` para evitar clics, y evolución de `Marto_MeterBlock` (`v1.3`/`v1.4`) con `INP/OUT` y ruteo.
* **`EQ_MARTO` (`v0.1`/`v0.2`):** EQ de 5 bandas (`HP, VT LS, LMF, HMF, 250HS`) con medidores `IN/OUT` y casillas `VU`/`PK` (`Marto_VUCells`, `Marto_PeakCell`).

### Análisis, Estéreo y Fase (`spec-marto.md`, `width-marto.md`, `phase-marto.md`, `mono-a-estereo.md`)
* **`SPEC_MARTO` (`v3.4`–`v3.15` + `GONIO_MARTO`):** Analizador espectral basado en *ReSpectrum 1.1.4* (MIT) para layout MCP *"37. Analizador"* (`400 px`), hasta 6–12 pistas en buffers separados, modo *Por pista*, zoom/pan, guías de EQ en cruz ámbar, fuente `Mid/Side/Left/Right` por pista vía `gmem` y scripts Lua (`AudioLink_*_v2.x`). Acompañado de `GONIO_MARTO` (`v1.0`/`v1.1`, 6 pares, sin `atan`, `2000` puntos/pista).
* **`WIDTH_MARTO` (`v2.4`–`v2.8`):** Ancho estéreo por banda sobre motor FFT (`1/3` y `1/6` de octava), 6 pistas desde `gmem` (`audiolink_spec`), cursor de coordenadas, antifase y optimizaciones de rendimiento (`v2.8`). Pendiente corregir duplicación de leyenda y alinear colores/intensidad con `GONIO_MARTO`.
* **`PHASE_MARTO`:** Medidor de retardo, polaridad y fase entre canales (correlación cruzada en el tiempo, referencia *Waves InPhase*), compartiendo 6 pares (`T1`–`T6`) y colores por `gmem` con `SPEC_MARTO`.
* **`MONO2ST_MARTO` (`v0.1`–`v0.3.0`):** Estéreo sintético desde fuente mono sin perder compatibilidad mono (`Mid` intacto, `Side` sintético sin latencia con all-pass IIR, *Graves a mono* pasa-altos en el `Side` con pendiente `12 / 18 / 24 dB/oct`, defecto `18 dB/oct`), `@gfx` con Graves en X / Ancho en Y y medidor de correlación `L/R`; `Mezcla` retirada en `v0.3.0` y sidechain externo en evaluación.

---

## 6. Proyectos de Clientes y Producción Audiovisual

### Negro Novoa — Salsa Clásica en ICESI Centro 312 (`negro-novoa.md`)
* **Premisa:** Concentrar todo el presupuesto en un solo tema premium (*Tema 1*, aún en composición) en 2026 en **ICESI Centro 312** (Cali), durante 4 días: Día 1 percusión, Día 2 sección armónica/rítmica por DI, Día 3 vientos, Día 4 voces/coros directo en *Live Room* (sin cabina) sobre guías.
* **Terminología y equipos:** *Live Room* con *Control Rooms A, B y C* (evitar *"Sala A/B/C"* o *"cabina"*); previos BAE 1073, API, Millennia, ISA 828, Avalon 737 y Manley; Royer R-121, Manley Core y cinta Technics.
* **Equipo:** Negro Novoa (artista/productor ejecutivo), Marto, Alejandro Londoño (director musical), Germán Albano (edición/mezcla), Camilo Silva (mastering en cinta), Alejo (coordinación de músicos) e ingeniero de grabación.
* **Entregables HTML:** Identidad oscura y dorada (`#0D0B0E` / `#C9A84C`, *Playfair Display*, *Inter*, *Space Mono*). Ya entregados: documento técnico integrado, coordinación de espacio para ICESI e infografía de 5 puntos; en curso: presentación ejecutiva y hojas técnicas por día.

### Reels Ilustrados: "el Maestro" y Manchi (`reels-sala-control.md`)
* **Formato:** Reels 9:16 de `15–20 s` generados con IA (Gemini, estilo caricatura de TV de los 90) para explicar la labor del productor general; estructura en carpeta `Proyecto_Reels` (`Metodologia_de_Produccion` v5.3, `00_Indice_y_Estado` v2.0, `Personajes/`, `Reels/Reel_XX`).
* **Personajes:** *El Maestro* (músico bonachón, camisa de congas/percusión, saco crema, gafas redondas ámbar, pose relajada) y *Manchi* (ingeniero/profesor de 40 y pico, camiseta gris con *"AUDIOLINK"* grande, audífonos con cable holgado, botellita de agua, expresión según audífonos y habla).
* **Escenarios y Reel 1:** *Sala de control* fija (lámpara *REC* sobre vidrio, reloj a la izquierda, consola frente a Manchi, silla vacía, sin metrónomo) y *Cabina REC 1* (`v3.1`). *Reel 1* con gag de BPM (`70` y `140`), cierre en voz en off *"El tempo se decide antes de grabar"*, 10 planos (`1A`–`4B`), *crash zoom* con sonido *"chan"*, corte seco y guía de audio.

### Investigaciones para Poncho y Contador de Tiempo (`investigacion-cliente-video-ia-y-repuestos-ev.md`)
* **Proyectos:** (1) Videos cortos de 30 s con IA (con Artlist, personajes por Claude y resúmenes independientes) y (2) tienda virtual de repuestos EV (formato web/landing/app por definir), ~2 h iniciales por proyecto en cuenta nueva de Claude Pro.
* **Metodología:** Aprendizaje por fichas, cierre en dos bloques (interno y para cliente) y bitácora de conocimiento.
* **Hoja contador en Audiolink (`v1.0`–`v1.1`):** Registro de tiempo en Firestore + Pomodoro, integrada en `nav.js`, `sw.js`, `firestore.rules` y `audiolink-local.js`; próximos pasos: tipos de tarea editables, notificaciones de Pomodoro, modo manual/automático y resumen diario tipo Notion por card para compartir con el cliente.

### Sagrada Delicia y PsicoGestión (`sagrada-delicia.md`, `psicogestion.md`)
* **Sagrada Delicia:** Ecosistema de pastelería en Firebase + HTML vanilla (`CATALOGO`, `CATALOGO_PUBLICO`, `RECETARIO`, `COSTOS`, `INSUMOS`, `LINEAS`, `PEDIDOS`, `COTIZADOR`), con `updateDoc` anticolisión, kill-switch de Firebase, `localStorage` `sd_*_v17`, *Menú Selectivo* con cotización por WhatsApp, montaje, video (Cloudinary/YouTube), reportes PDF y traspaso de receta a cotizador (`LLAVE_RECETA_ACTIVA`).
* **PsicoGestión:** Sistema de gestión de consultorio de psicología (Zamora) con el mismo stack de Audiolink; su panel móvil `⋮` sirvió de referencia para `audiolink-nav-ui`.

### Andamios El Progreso Central (`el-progreso-central.md`)
* Sistema de 4 archivos (`index`, `admin`, `bodega`, `conductor`) en Firebase + HTML vanilla para alquiler de andamios: remisiones, inventario, agenda con modal por día y `onSnapshot`, cartera pendiente con antigüedad y exportación CSV, corrección de concurrencia en `cierreSaldo` mediante lectura fresca antes del batch commit y bloqueo de `10 min` en devoluciones.

---

## 7. Entorno del Sistema Operativo (`instalacion-w11-disco-g.md`)

* **Objetivo:** Instalación de Windows 11 (*Tiny11* de *Elite OS* vía *Ventoy*) en el **Disco 1** (ADATA SU650, `894 GB`, antes `G:` con Windows 10) manteniendo arranque dual con **Windows 10 en `C:`**.
* **Estrategia:** Aislar `C:` para que Windows 11 genere su propia EFI; respaldo de `G:` en `F:` con *FreeFileSync* (*Escritorio*, *Descargas* y *VENTOY SYNC* del usuario `AUDIOLINK`).
* **Estado (2026-11-23):** Eliminados `G:` y la partición de `566 MB`; disco sin asignar aún en MBR. Pendiente convertir a GPT, asignar `200 GB` para Windows 11, instalar desde Ventoy y crear la partición de datos restante (`~694 GB`) tras la instalación.