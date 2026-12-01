# Plan · Despiece RH — Vistas simultáneas y camino al 3D (v0.4 del plan)

Documento de traspaso para retomar en una conversación nueva. Complementa `plan_despiece_rh_v1_8.md` (no lo reemplaza). Fecha: 2026-11-30.

Convenciones: **HECHO** = entregado y probado hasta donde se indica; **POR APROBAR** = propuesto, sin aprobar, no escribir código; **// ESTIMADO** = valor sin medir.

---

## 1. Qué se busca

Un visor liviano, sin librerías, para ver el mueble del constructor (sección 5.5 del plan v1.8) en **vistas simultáneas**, con la isométrica como vista principal y en camino a un 3D que se pueda girar. Referencia de espíritu: Sweet Home 3D (plano 2D y 3D a la vez), **sin** el editor de arrastrar objetos (descartado en 5.5 (b): es un CAD pequeño, difícil con el dedo). Siguen mandando los datos; el dibujo verifica.

## 2. Archivos vigentes

| Archivo | Estado |
|---|---|
| `despiece.html` v1.6 | En producción de pruebas. **No se toca** desde este plan hasta la integración. |
| `despiece-motor.js`, `despiece-plantillas.js` v1.2 | Entregados (plan v1.8). Sin cambios. |
| `despiece-espacios.js` **v0.3** | **HECHO.** Formato B (lista plana de cortes con ids fijos) y formato v0.1; el formato A fue descartado. Salidas nuevas `cajas` y `cruce`. Reemplaza a v0.1 y v0.2. |
| `prueba-espacios.js` **v0.3** | **HECHO.** 166 pruebas bien, 0 con falla (corridas con `despiece-plantillas.js`). Grupos 1 a 7 (v0.1) sin tocar; grupo 10 nuevo (cajas y cruce). |
| `despiece-vistas-boceto_v0_9_1.html` | **Es el vigente.** v0.9 más botón "Cargar cajas del motor (.json)" y nombre de piezas `e1@2`. Probado en navegador sin pantalla con los 6 diseños del motor (54 comprobaciones, 0 errores de JavaScript) y visto por el usuario en pantalla de escritorio (diseño 6) sin reportes. **No** se ha probado en teléfono con las cajas del motor. |
| `cajas-motor-ejemplos.json` | **HECHO.** 6 diseños exportados del motor v0.3 (mesa de noche, otra combinación de la caja, cajonera, tres niveles, tres entrepaños con división parcial, formato v0.1 con entrepaño en 3 columnas). Se carga con el botón del boceto. |
| `despiece-vistas-boceto_v0_1` a `v0_9.html` | Reemplazados. v0.9: pan, "Color por lado", miniatura L. Izq. |

## 3. Decisiones tomadas (2026-11-30)

1. Se descarta un editor tipo Sweet Home con arrastre de objetos; se mantienen **datos + dibujo de verificación**.
2. Las vistas salen de **una sola lista de cajas** (contrato con el motor, sección 4), no de fórmulas por vista.
3. La **isométrica es la vista principal**; frente, lateral y planta son **la misma escena con cámaras fijas**, en miniatura.
4. Se selecciona una **pieza** tocándola en cualquier vista o en los botones; queda resaltada en todas.
5. Editar desde la pieza cambia **la regla que la gobierna** (selectores de unión), y las demás se recalculan. **No** hay medida manual por pieza (rompería la coherencia entre piezas); quedaría como modo aparte, marcado, más adelante.
6. En miniaturas las piezas de 15 mm no se pueden tocar con el dedo: se añadieron **botones de pieza** y **zona de toque ampliada**.
7. Camino al 3D por escalones: isométrica fija con selección (HECHO) → giro por arrastre (HECHO) → WebGL mínimo propio **solo si** el orden de caras o la velocidad fallan en el teléfono. Sin three.js (peso).
8. El fondo trasero pasó de translúcido a **opaco** (v0.3 del boceto). Cambio hecho por necesidad, no pedido; revertible.
9. Encuadre fijo al girar y perspectiva ligera ajustable (0-100 %, inicial 66 % // ESTIMADO).
10. Validación W > 2t, H > 2t, D > t; botones de vista sin perspectiva; el botón conserva el nombre **Restablecer vista**.
11. Botones **L. Izq** y **L. Der**; con medidas inválidas los controles siguen sobre las últimas medidas válidas; roles sin definir en color neutro.
12. Numeración de versiones del boceto: 0.6, 0.7, 0.8… sin terceros niveles. La 0.8.1 rompió la regla; desde ahí se iba a seguir con 0.10, 0.11… **Excepción aprobada por el usuario:** la 0.9.1 (nombre elegido por él) para no pisar la v0.10 reservada a cotas y cantos.
13. El aspecto translúcido quedó descartado; lo reemplaza el selector Sólido / Alambre. Las miniaturas siempre sólidas.
14. Zoom solo en la isométrica (dos dedos, rueda, botones − / +); selector **Sólido / Alambre**.
15. Rango de zoom **0,6× a 4×** // ESTIMADO, centrado en el puntero, en el punto medio de los dedos o en el centro (botones).
16. **Pan** con el botón central del mouse o moviendo los dos dedos juntos al pellizcar; solo con zoom mayor a 1×, acotado; Restablecer vista vuelve a 1× y al centro.
17. Casilla **Color por lado** (apagada por defecto) y miniatura **L. Izq**; la "Lateral" pasa a llamarse L. Der; miniaturas en 2×2 en teléfono. Colores y grosor // ESTIMADO.
18. **Formato B elegido** para los cortes del motor de espacios (lista plana con ids fijos c1, c2…, que no se reutilizan); el formato A (árbol) se descarta; el formato v0.1 se mantiene para que los diseños guardados de v1.6 sigan abriendo. Razón: con ids fijos una puerta o un cajón puesto en un espacio no se corre al borrar o mover otro corte, y la edición en Firebase es una lista plana como la de los herrajes. Con B, el motor avisa `corte_suelto` si queda un corte sin su espacio.
19. El motor entrega la **lista de cajas** (`cajas`) y un **cruce** aparte (`cruce`) con la lista de corte. **No** se agregó nada a `piezas` ni a `geometria`: `despiece.html` v1.6 las consume y no se pudo comprobar qué hace con campos nuevos.
20. **Ids de las cajas:** `lat-izq`, `lat-der`, `base`, `tapa`, `fondo`; en B el id del corte (`c1`, `c2`…); en v0.1 `e1`, `d1` y, si un entrepaño se repite en varias columnas, `e1@1`, `e1@2`… (el número tras `@` es la columna).
21. **Cambio por necesidad, a revisar:** en B los ids `lat-izq`, `lat-der`, `base`, `tapa` y `fondo` quedan reservados (error `corte_dato`), además de `raiz`, para que no choquen con las cajas de la caja.
22. **Idea anotada (sin diseñar):** abrir el visor en una **ventana aparte** para llevarla a una segunda pantalla mientras se edita en el PC, sincronizada con `despiece.html`. Pertenece a la integración (pantalla v1.7). POR APROBAR cuando se redacte el resumen de la v1.7.

## 4. Contrato de cajas (entregado por el motor v0.3)

Cada pieza es una caja alineada a los ejes, en mm. Origen: esquina frontal inferior izquierda de la caja exterior del mueble. `x` a la derecha, `y` hacia arriba (desde el piso), `z` hacia atrás (desde el frente).

```
{ id, rol, x, y, z, w, h, d, espacioId? }
```

- Una caja por pieza (una por cada unidad: un lateral son dos cajas aunque la lista de corte diga ×2). El motor las entrega; el visor **no** recalcula reglas.
- `rol`: `lateral | base | tapa | fondo | entrepano | division`; más adelante `puerta`, `cajon`.
- `espacioId`: solo en entrepaños y divisiones del formato B; es el espacio que parten (`raiz`, `c1.arriba`…). El formato v0.1 no lo trae.
- Las cajas de la caja salen de las mismas variables que ya usa `geometria`, no de reglas repetidas.
- Entrepaño: `x = t + x0 del espacio`, `y = pos`, `z = retiro`, `w` = ancho del espacio, `h = t`, `d = D − t − retiro`. División: `x = t + pos`, `y` = base de su espacio, `z = 0`, `w = t`, `h` = alto del espacio, `d = D − t`.

**Cruce con la lista de corte** (campo aparte `cruce`):

```
cruce: [ { pieza: <índice en piezas>, cajas: ['c1', 'c3'] }, ... ]
```

La lista de corte junta las piezas iguales con `cantidad`; el cruce dice qué cajas representa cada línea. Hoy ningún archivo lo usa todavía: se usará en la pantalla v1.7.

### Reglas de la mesa de noche en cajas (verificadas contra la tabla 2.2 del plan)

Con W, H, D, t y selectores `tapa` (encima|entre), `base` (entre|fuera), `fondo` (dentro|fuera):

| Caja | x | y | z | w | h | d |
|---|---|---|---|---|---|---|
| lat-izq | 0 | base fuera ? t : 0 | 0 | t | H − (tapa encima ? t : 0) − (base fuera ? t : 0) | fondo fuera ? D − t : D |
| lat-der | W − t | igual | 0 | t | igual | igual |
| base | base entre ? t : 0 | 0 | 0 | base entre ? W − 2t : W | t | igual a laterales |
| tapa | tapa encima ? 0 : t | H − t | 0 | tapa encima ? W : W − 2t | t | igual a laterales |
| fondo (dentro) | t | t | D − t | W − 2t | H − 2t | t |
| fondo (fuera) | 0 | 0 | D − t | W | H | t |

**Comprobado con las 8 combinaciones** en `prueba-espacios.js` v0.3 (grupo 10): medidas de corte iguales a la tabla 2.2, posiciones iguales a esta tabla, y la proyección frontal y lateral de las cajas coincide con `geometria` (24 casos: 8 combinaciones × 3 diseños). Todo // ESTIMADO hasta confirmar con el almacén (plan 3.3).

## 5. Cómo está hecho el boceto v0.9.1

- **Un dibujante:** `vista(host, cam, lista, hit, fijo, kper, zoom, asp, pan)`. `rot(cam)` devuelve `[u, v(arriba), profundidad(lejos = +)]`. Perspectiva solo en la vista principal.
- **Cámaras:** `is` 40°/28° // ESTIMADO, `fr` 0/0, `li` -90/0, `la` 90/0 (lado derecho), `pl` 0/90.
- **Encuadre:** vista principal fija (esfera que envuelve al mueble); miniaturas ajustadas a cada vista.
- **Orden de caras:** comparación por pares (`solapa`, SAT) + orden topológico; respaldo por distancia.
- **Selección:** `SEL` (id de caja), desde dibujo o botones de pieza. Esc suelta.
- **Giro:** arrastre en `#v-is`, altura 5°-85° // ESTIMADO; toque de menos de 5 px selecciona.
- **Zoom y pan:** zoom 0,6×-4× centrado en el puntero; PAN acotado.
- **Aspecto:** Sólido (por defecto) o Alambre, solo isométrica.
- **Color por lado:** casilla `#col`; trazo de color en las caras del límite exterior del mueble armado.
- **Medidas inválidas:** `ULT` guarda las últimas válidas (solo con las cajas de ejemplo).
- **Roles:** `REL` define qué selectores ve cada rol; entrepaño y división no tienen selectores propios.
- **Desarmar:** desplaza lo dibujado (0,18 × la dimensión mayor) solo para lateral, tapa, base y fondo; entrepaños y divisiones quedan donde están.
- **Cajas del motor (v0.9.1):** variable `MOTOR`. El archivo puede traer un diseño (`{cajas}`) o varios (`{nombre:{cajas}}`, con selector). Con `MOTOR` activo se bloquean W, H, D, t y los selectores; las medidas se leen de las cajas (`medidasDe`); no corre la validación de medidas; el texto de regla de las piezas dice "la aplica el motor". "Volver al ejemplo" regresa a las cajas de la mesa de noche del boceto. El archivo se valida: ids únicos, todos los números finitos, w/h/d > 0; si falla, avisa y conserva las cajas actuales.
- **Nombres:** `e1@2` se muestra "Entrepaño 1 (col 2)"; `c1`, `d1` y los de la caja se nombran como antes.

## 6. Defectos y observaciones

- Deformación aparente al girar (reportada en v0.3): corregida en v0.4.
- **Espacio vacío bajo la isométrica en pantalla ancha** (reportado 2026-11-30): es normal en el diseño actual, no un error de datos. En pantallas anchas la página usa dos columnas (isométrica y una columna de 230 px con las 4 miniaturas una debajo de otra); esa columna es más alta y el recuadro de la isométrica se estira hasta igualarla. En teléfono las miniaturas van en 2×2 y no pasa. Pendiente: opción A (isométrica más grande) u opción B (miniaturas en 2×2 también en pantalla ancha). **POR APROBAR**; puede esperar a la integración, donde el diseño va a cambiar.
- Sin otros defectos abiertos reportados. Las versiones 0.7 a 0.9.1 no tienen reporte de prueba en teléfono.

## 7. Lo que sigue

| Paso | Contenido | Estado |
|---|---|---|
| Motor v0.3 | Quitar A; salida `cajas` y `cruce` | HECHO (166 pruebas) |
| Boceto v0.9.1 | Cargar cajas del motor | HECHO; falta prueba del usuario en teléfono, sobre todo los diseños 5 y 6 (orden de caras con entrepaños y división parcial) |
| Boceto v0.9.2 | Arreglo del espacio vacío en pantalla ancha (A o B) | POR APROBAR |
| Boceto v0.10 | Cotas + cantos dibujados | POR APROBAR (falta resumen); los cantos completos dependen del motor |
| Resumen de la pantalla v1.7 | Visor dentro de despiece.html (módulo `despiece-vistas.js`), selección de piezas, cruce con la lista de corte, borrado de cortes con cortes adentro, ventana aparte | **Bloqueado: falta subir `despiece.html` v1.6.** No se escribe código en `despiece.html` sin aprobación |

**Regla pendiente para la v1.7 (B):** al borrar un corte que tiene cortes adentro, la pantalla debe borrar también lo que cuelga de él o pedir confirmación; si no, quedan cortes sueltos (el motor los avisa con `corte_suelto`). La decisión es del usuario.

Después: selección de espacios (aplicar puerta o cajón a un hueco concreto, usando `espacioId`) y WebGL propio solo si hay problemas medidos.

## 8. Reparto y criterios

El motor y el visor ya no se trabajan en instancias separadas; este plan lo coordina todo.

**Criterio de aceptación del paso 3 (visor con cajas reales):**
- Para las 8 combinaciones de la mesa de noche, las medidas de corte de cada caja coinciden con la tabla 2.2 y cada caja tiene el id de su pieza: **cumplido en el motor** (pruebas Node).
- El visor dibuja las cajas del motor sin copiar reglas: **cumplido** (jsdom, 6 diseños, 54 comprobaciones).
- Orden de caras correcto con varios entrepaños y divisiones parciales: **pendiente de ojo humano**. El usuario vio el diseño 6 en escritorio sin reportes; faltan el 5 y el teléfono.

**Reglas de trabajo (preferencias del usuario)**

- Resumen previo y aprobación antes de escribir código; no cambiar nada no aprobado; si algo se cambia por necesidad, avisar.
- Archivos completos con versión nueva, nombres en el título y changelog en la cabecera.
- Valores sin medir marcados `// ESTIMADO`. No prometer que algo "queda idéntico": el criterio es la comparación medida.
- Resumir o avisar para empezar una conversación nueva cuando sea más económico que seguir con el historial.

## 9. Límites conocidos

- El orden de caras es robusto en lo probado, pero **no hay garantía general**. Si falla: anotar diseño, giro, altura, selectores y desarmado.
- Solo tableros rectos alineados a los ejes.
- Sin probar: dedo en teléfono real con las cajas del motor, rendimiento con muchas piezas, puertas y cajones del motor real.
- La isométrica no es estricta: 40°/28° // ESTIMADO.
- Con Desarmar, los entrepaños y divisiones no se separan (decisión vigente: "no mueve roles futuros"); queda por confirmar con el usuario si se quiere cambiar.

## 10. Cómo retomar en una conversación nueva

Subir: `plan_despiece_vistas_v0_4.md`, `plan_despiece_rh_v1_8.md`, `despiece-vistas-boceto_v0_9_1.html`, `cajas-motor-ejemplos.json`, `despiece-espacios.js` v0.3, `prueba-espacios.js` v0.3, `despiece-plantillas.js` (las pruebas no corren sin él) y `despiece.html` v1.6 (necesario para el resumen de la v1.7). Primer mensaje sugerido:

> Retomo el visor de vistas del despiece (plan_despiece_vistas_v0_4.md). Probé la v0.9.1 en el teléfono: [resultado]. Redáctame el resumen de la pantalla v1.7 con despiece.html v1.6 y espera mi aprobación.

## Historial

- **v0.1 del plan (2026-11-30):** consolida boceto v0.1 a v0.3, decisiones, contrato de cajas, defecto de escala al girar (medido), pendientes y reparto con la instancia del motor.
- **v0.2 del plan (2026-11-30):** boceto v0.4 a v0.7, hoja de ruta v0.8 y v0.9, translúcido solo en isométrica, idea de colores por lado, defecto de giro cerrado.
- **v0.3 del plan (2026-11-30):** se alinea con el boceto v0.9 (v0.8, v0.8.1, v0.9), decisiones 14-17, translúcido descartado, cotas y cantos pasan a v0.10, nota sobre la numeración 0.8.1.
- **v0.4 del plan (2026-11-30):** formato B elegido y A descartado (decisiones 18-21); motor v0.3 y pruebas v0.3 entregados; contrato de cajas actualizado (`espacioId`, `cruce`, ids); boceto v0.9.1 con carga de cajas del motor y `cajas-motor-ejemplos.json`; observación del espacio vacío en pantalla ancha (sección 6); idea de ventana aparte anotada (decisión 22); `despiece.html` v1.6 pendiente para el resumen de la v1.7.

### Pruebas

- **Motor v0.3 (Node):** 166 bien, 0 con falla. Las 8 combinaciones contra la tabla 2.2, ids únicos, cajas = suma de cantidades, proyección frontal y lateral = `geometria`, cruce con cantidad y medidas, `piezas` sin campos nuevos, caja inválida y formato mezclado dejan `cajas` y `cruce` vacíos, la clave `arbol` se ignora, id reservado en B da `corte_dato`.
- **Comparación contra el motor v0.2:** en 27 diseños de los formatos v0.1 y B, piezas, huecos, interior, columnas, dibujo y avisos salieron idénticos.
- **Visor v0.9.1 (jsdom, sin pantalla):** 6 diseños del motor cargados; botón por caja con su id, todas las cajas dibujadas, tabla completa, selección de cada pieza, Desarmar, Color por lado y Alambre sin errores; archivo inválido, texto que no es JSON e ids repetidos se rechazan; un solo diseño sin selector; "Volver al ejemplo" y validación de medidas intactas; el dibujo de ejemplo es idéntico al de la v0.9.
- **Visor v0.7 (navegador sin pantalla, histórico):** 64 combinaciones (8 de selectores × armado/desarmado × 4 vistas) iguales a la v0.6; ancho de 375 px sin desplazamiento horizontal.
