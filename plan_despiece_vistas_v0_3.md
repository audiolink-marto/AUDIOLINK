# Plan · Despiece RH — Vistas simultáneas y camino al 3D (v0.3 del plan)

Documento de traspaso para retomar en una conversación nueva y para coordinar con la instancia que trabaja el motor de espacios. Complementa `plan_despiece_rh_v1_8.md` (no lo reemplaza). Fecha: 2026-11-30.

Convenciones: **HECHO** = entregado y probado hasta donde se indica; **POR APROBAR** = propuesto, sin aprobar, no escribir código; **// ESTIMADO** = valor sin medir.

---

## 1. Qué se busca

Un visor liviano, sin librerías, para ver el mueble del constructor (sección 5.5 del plan v1.8) en **vistas simultáneas**, con la isométrica como vista principal y en camino a un 3D que se pueda girar. Referencia de espíritu: Sweet Home 3D (plano 2D y 3D a la vez), **sin** el editor de arrastrar objetos (descartado en 5.5 (b): es un CAD pequeño, difícil con el dedo). Siguen mandando los datos; el dibujo verifica.

## 2. Archivos vigentes

| Archivo | Estado |
|---|---|
| `despiece.html` v1.6 | En producción de pruebas. **No se toca** desde este plan hasta la integración. |
| `despiece-motor.js`, `despiece-plantillas.js` v1.2, `despiece-espacios.js` v0.1 | Entregados (plan v1.8). |
| `despiece-espacios.js` v0.2 | **En curso en otra instancia** (árbol de espacios; acepta formatos v0.1, A y B). No he visto su resultado. |
| `despiece-vistas-boceto` v0.1 a v0.5 | HECHOS. Reemplazados. v0.4: escala y centro fijos; v0.5: perspectiva ajustable y casilla "Fondo translúcido". |
| `despiece-vistas-boceto_v0_6.html` | HECHO: validación de medidas, roles `entrepano` / `division`, botones de vista. Reemplazado. |
| `despiece-vistas-boceto_v0_7.html` | HECHO. Reemplazado. |
| `despiece-vistas-boceto_v0_8.html` y `_v0_8_1.html` | HECHOS (zoom y Alambre; luego zoom 0,6×-4× centrado en el puntero). Reemplazados. |
| `despiece-vistas-boceto_v0_9.html` | **Es el vigente.** Pan, "Color por lado" y miniatura L. Izq (decisiones 14-17). Revisado el 2026-11-30: la sintaxis del script carga sin error y el changelog coincide con los controles de la página; **no** se ejecutó en navegador ni lo ha probado el usuario. Independiente: no usa el motor ni guarda nada. |

## 3. Decisiones tomadas (todas 2026-11-30)

1. Se descarta un editor tipo Sweet Home con arrastre de objetos; se mantienen **datos + dibujo de verificación**.
2. Las vistas salen de **una sola lista de cajas** (contrato con el motor, sección 4), no de fórmulas por vista.
3. La **isométrica es la vista principal**; frente, lateral y planta son **la misma escena con cámaras fijas**, en miniatura.
4. Se selecciona una **pieza** tocándola en cualquier vista o en los botones; queda resaltada en todas.
5. Editar desde la pieza cambia **la regla que la gobierna** (selectores de unión), y las demás se recalculan. **No** hay medida manual por pieza (rompería la coherencia entre piezas); quedaría como modo aparte, marcado, más adelante.
6. En miniaturas las piezas de 15 mm no se pueden tocar con el dedo: se añadieron **botones de pieza** y **zona de toque ampliada**.
7. Camino al 3D por escalones: v0.2 isométrica fija con selección (HECHO) → v0.3 giro por arrastre (HECHO) → WebGL mínimo propio **solo si** el orden de caras o la velocidad fallan en el teléfono. Sin three.js (peso).
8. En v0.3 el fondo trasero pasó de translúcido a **opaco** (dejaba ver el interior al mirar por detrás). Cambio mío, no pedido; revertible.
9. v0.4 y v0.5: encuadre fijo al girar y perspectiva ligera ajustable (0-100 %, inicial 66 % // ESTIMADO).
10. v0.6: validación W > 2t, H > 2t, D > t; botones de vista sin perspectiva; el botón conserva el nombre **Restablecer vista**.
11. v0.7: botones **L. Izq** y **L. Der**; con medidas inválidas los controles siguen sobre las últimas medidas válidas; roles sin definir en color neutro.
12. Numeración de versiones: 0.6, 0.7, 0.8… (sin terceros niveles). Nota: la 0.8.1 rompió esta regla; desde aquí se vuelve a 0.10, 0.11…
13. El aspecto translúcido iba solo en la isométrica; **quedó descartado en v0.8** y lo reemplaza el selector Sólido / Alambre. Las miniaturas siempre sólidas.
14. v0.8: zoom solo en la isométrica (dos dedos, rueda, botones − / +); selector **Sólido / Alambre** (en Alambre se ven todas las aristas y la pieza seleccionada va rellena en dorado); se quita la casilla "Fondo translúcido".
15. v0.8.1: el rango de zoom pasa a **0,6× a 4×** // ESTIMADO y se centra en el puntero (rueda), en el punto medio de los dedos (pellizco) o en el centro (botones). A 0,6× la página vuelve a desplazarse con la rueda.
16. v0.9 (A): **pan** con el botón central del mouse o moviendo los dos dedos juntos al pellizcar; solo con zoom mayor a 1×, acotado; Restablecer vista vuelve a 1× y al centro.
17. v0.9 (B y C): casilla **Color por lado** (apagada por defecto; Frente, L. Izq, L. Der, Atrás, Planta y Base; trazo en las aristas de las caras del límite exterior medido armado; dorado reservado a la selección; interiores sin color; colores y grosor // ESTIMADO) y miniatura **L. Izq** (la "Lateral" pasa a llamarse L. Der); miniaturas en 2×2 en teléfono. Esto cierra los dos "por decidir" de la v0.2 del plan (color de la base: sí lleva; miniatura izquierda: sí se agregó).

## 4. Contrato de cajas (para el motor v0.2)

Cada pieza es una caja alineada a los ejes, en mm. Origen: esquina frontal inferior izquierda de la caja exterior del mueble. `x` a la derecha, `y` hacia arriba, `z` hacia atrás.

```
{ id, rol, x, y, z, w, h, d }
```

- Una caja por pieza, con el **mismo `id` de la pieza** (así se cruzan lista de corte y dibujo).
- `rol`: `lateral | base | tapa | fondo` hoy; más adelante `entrepano`, `division`, `puerta`, `cajon`.
- Para el modelo de espacios anidados (plan v1.8, 5.5): cuando haya hojas, cada caja podría llevar `espacioId` (opcional, **POR APROBAR**).
- El motor **entrega** la lista; el visor **no** recalcula reglas. Hoy el boceto las calcula a mano en `cajas(p)` solo para probar.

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

Comprobado en Node con 450 × 550 × 400, t = 15: valores iniciales y la combinación tapa entre / base fuera / fondo fuera coinciden con la tabla. **No** se comprobaron las 8 combinaciones una por una. Todo // ESTIMADO hasta confirmar con el almacén (plan 3.3).

## 5. Cómo está hecho el boceto v0.7

- **Un dibujante:** `vista(host, cam, lista, hit, fijo, kper)`. `rot(cam)` devuelve `[u, v(arriba), profundidad(lejos = +)]`. Perspectiva solo en la vista principal.
- **Cámaras:** `is` 40°/28° // ESTIMADO, `fr` 0/0, `li` -90/0, `la` 90/0 (lado derecho), `pl` 0/90. La miniatura "Lateral" muestra el lado **derecho**.
- **Encuadre:** vista principal fija (esfera que envuelve al mueble); miniaturas ajustadas a cada vista.
- **Orden de caras:** comparación por pares (`solapa`, SAT) + orden topológico; respaldo por distancia.
- **Selección:** `SEL` (id de caja), desde dibujo o botones de pieza. Esc suelta.
- **Giro:** arrastre en `#v-is`, altura 5°-85° // ESTIMADO; toque de menos de 5 px selecciona. Un arrastre con el botón central no gira ni selecciona (es pan).
- **Zoom y pan (v0.8 a v0.9):** zoom 0,6×-4× // ESTIMADO centrado en el puntero; el desplazamiento interno (PAN) se acota para no sacar el mueble y vuelve a cero con zoom ≤ 1×.
- **Aspecto:** Sólido (por defecto) o Alambre, solo isométrica.
- **Color por lado:** casilla `#col`; trazo de color tras dibujar cada cara; leyenda `#ley` visible solo con la casilla encendida.
- **Medidas inválidas:** `ULT` guarda las últimas válidas; se muestra aviso y se dibuja con ellas.
- **Roles:** `REL` define qué selectores ve cada rol; un rol sin entrada no muestra selectores. Color por clase `r-<rol>`; sin clase definida usa `--neutro`.
- **Desarmar:** desplaza lo dibujado (0,18 × la dimensión mayor); no mueve roles futuros.

## 6. Defectos

- Deformación aparente al girar (reportada en v0.3): causa medida (reencuadre en cada fotograma), **corregida en v0.4**.
- Sin defectos abiertos reportados. Las versiones 0.7, 0.8, 0.8.1 y 0.9 no tienen reporte de prueba del usuario.

## 7. Lo que sigue

| Versión | Contenido | Estado |
|---|---|---|
| v0.7 | Correcciones + L. Izq / L. Der | HECHO |
| v0.8 / v0.8.1 | Zoom + Sólido / Alambre; zoom 0,6×-4× centrado | HECHO |
| v0.9 | Pan + Color por lado + miniatura L. Izq | HECHO, falta prueba del usuario |
| v0.10 | Cotas + cantos dibujados | POR APROBAR (falta resumen); los cantos completos dependen del motor |
| Sin versión | Conectar las cajas del motor | Espera `despiece-espacios.js` v0.2 |

**Cambio respecto a la v0.2 del plan:** la v0.9 prevista (cotas y cantos) se corrió a v0.10 porque la v0.9 real entregó pan, colores y miniatura L. Izq. Zoom y colores ya no están pendientes.

Pendiente de ver en pantalla (tema oscuro y claro): colores y grosor del trazo de Color por lado, y el encuadre del pan en teléfono.

Después: integración como módulo `despiece-vistas.js` en `despiece.html` (pantalla v1.7), selección de espacios y WebGL propio solo si hay problemas medidos.

## 8. Plan de implementación con la otra instancia

**Reparto**

| Instancia | Responsable de | No toca |
|---|---|---|
| Motor (otra) | `despiece-espacios.js` v0.2, pruebas Node, **lista de cajas** del contrato (sección 4) | El boceto del visor |
| Visor (esta) | `despiece-vistas-boceto` y luego `despiece-vistas.js` | El motor, `despiece.html` |

**Orden**

1. Motor v0.2 entrega las cajas y las pruebas Node (mismas piezas que hoy, mismos ids).
2. El visor vigente se prueba con las cajas del motor: se reemplaza la función `cajas(p)` del boceto por una lista de ejemplo exportada del motor (JSON), **sin** copiar reglas.
3. Criterio de aceptación: para las 8 combinaciones de la mesa de noche, las medidas de corte de cada caja coinciden con la tabla 2.2 y cada caja tiene el id de su pieza.
4. Cuando ambos estén aprobados, se redacta el resumen de la pantalla v1.7 (integración) y recién entonces se escribe código en `despiece.html`.

**Reglas de trabajo (preferencias del usuario)**

- Resumen previo y aprobación antes de escribir código; no cambiar nada no aprobado; si algo se cambia por necesidad, avisar.
- Archivos completos con versión nueva (v0.4, v0.5…), nombres en el título y changelog en la cabecera.
- Valores sin medir marcados `// ESTIMADO`. No prometer que algo "queda idéntico": el criterio es la comparación medida.
- Resumir o avisar para empezar una conversación nueva cuando sea más económico que seguir con el historial.

## 9. Límites conocidos

- El orden de caras es robusto en lo probado, pero **no hay garantía general**. Si falla: anotar giro, altura, selectores y desarmado.
- Solo tableros rectos alineados a los ejes.
- Sin probar: dedo en teléfono real, rendimiento con muchas piezas, puertas y cajones del motor real.
- La isométrica no es estricta: 40°/28° // ESTIMADO.

## 10. Cómo retomar en una conversación nueva

Subir: `plan_despiece_vistas_v0_3.md`, `plan_despiece_rh_v1_8.md`, `despiece-vistas-boceto_v0_9.html` (y `despiece.html` solo si se va a integrar). Primer mensaje sugerido:

> Retomo el visor de vistas del despiece (plan_despiece_vistas_v0_3.md). Ya probé la v0.9: [resultado]. Dame el resumen de la v0.10 (cotas y cantos) y espera mi aprobación.

## Historial

- **v0.1 del plan (2026-11-30):** consolida boceto v0.1 a v0.3, decisiones, contrato de cajas, defecto de escala al girar (medido), pendientes y reparto con la instancia del motor.
- **v0.2 del plan (2026-11-30):** boceto v0.4 a v0.7, hoja de ruta v0.8 y v0.9, translúcido solo en isométrica, idea de colores por lado, defecto de giro cerrado.

- **v0.3 del plan (2026-11-30):** se alinea con el boceto v0.9 entregado (v0.8, v0.8.1, v0.9), decisiones 14-17, translúcido descartado, cotas y cantos pasan a v0.10, nota sobre la numeración 0.8.1.

### Pruebas de la v0.7 (navegador sin pantalla)

- 64 combinaciones (8 de selectores × armado/desarmado × 4 vistas): dibujos y tabla iguales a la v0.6.
- Con W = 20: aviso visible; vistas, selección, Desarmar, selectores y Perspectiva responden.
- Roles `puerta` y `cajon` (copia temporal): sin errores, sin selectores, con nota.
- Ancho de 375 px sin desplazamiento horizontal. Sin errores de JavaScript.
