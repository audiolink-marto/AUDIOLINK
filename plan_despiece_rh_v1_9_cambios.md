# Despiece RH · cambios de la v1.9 (para unir al plan vigente)

Fecha: 2026-12-02 · Archivos entregados: `despiece.html` v1.9 y `despiece-vistas.js` v1.7.
Sin cambios: `despiece-espacios.js` v0.4, `prueba-espacios.js` v0.4, el formato guardado (`diseno`), costos, informes, reglas.

## Decisiones aprobadas ("dale como propones")
1. **Escritorio (1000 px o más):** con el constructor abierto la página usa hasta 1480 px (ESTIMADO). Datos a la izquierda (340 px) y, a la derecha, un espacio de trabajo fijo arriba cuyo alto sigue el de la ventana.
2. **Visor adaptable por container queries** (`despiece-vistas.js` v1.7): visor de 520 px o más = isométrica + riel de 190 px (miniaturas 2×2 y botones de pieza en columna); visor angosto = isométrica fija arriba con una sola fila de controles, y debajo miniaturas en fila de 4 y botones de pieza.
3. **Una sola barra de controles** (vistas, ▲▼, Sólido/Alambre, zoom, Ajustes). Ajustes (Desarmar, Color por lado, Color por pieza, Perspectiva) pasa a un desplegable en todos los anchos.
4. **«Piezas que salen»** pasa a una franja de ancho completo bajo Datos y el espacio de trabajo.
5. **Teléfono (hasta 640 px o apaisado táctil de 520 px de alto o menos):** tres pestañas Datos | Cortes | Vistas; mini fijo de Datos de 150 a 120 px; la barra «Calcular» se oculta mientras el constructor está a la vista; apaisado usa el diseño ancho.
6. **«+ Entrepaño» y «+ División»** colocan el nuevo en el centro del hueco libre más grande / la columna más ancha del último cálculo.
7. **Ceros visibles** en los campos del constructor.
8. **Cabecera de `despiece.html` condensada** (historial v1.0 a v1.7.6 en un resumen).
9. Botones de pieza de 44 px en pantallas táctiles.

## Variables CSS opcionales del visor
`--vv-alto` (alto máximo de la isométrica con visor ancho) y `--vv-top` (separación de la isométrica fija en visor angosto).

## Verificado
- Los dos archivos compilan; `despiece.html` difiere del anterior solo en las líneas del v1.9.
- Prueba visual del módulo con el motor real: escritorio 1280 px y móvil 390 px, sin errores de consola ni desborde horizontal; la isométrica queda fija en móvil.

## Sin verificar (pendiente de prueba en equipo real)
- Todo lo marcado `// ESTIMADO` (1480 px, 340 px, 190 px, 520 px, 40 % del alto, mini de 120 px).
- Teléfono real (giro, pellizco, desplegable de Ajustes), teléfono horizontal, ventana aparte con el nuevo diseño, y el flujo completo dentro de la app con Firebase.

## Límite conocido (no tocado)
Al agregar una división se renumeran las columnas: un entrepaño asignado a «Espacio 2» o mayor puede quedar en otra columna. Lo resuelve el modelo de espacios anidados.

## Sigue
Motor de espacios anidados (partir un espacio de nuevo, horizontal o vertical) con resumen y aprobación antes del código.
