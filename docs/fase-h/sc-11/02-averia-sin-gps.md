# SC-11 · 02 · Avería sin GPS (I-04)

> **PROPUESTO · D-04, D-05.** Tarea T20 es del slice I2: aquí solo documentación.

## 1. Hallazgo
`I-04`, `T20`, `ERD09`, `T02`, `R-02`: T20 pide ubicación "solo de ese momento" y foto opcional, pero el informe v1.1 §4 declara fuera de alcance guardar coordenadas en PostgreSQL y Dexie; ERD09 `averia` no tiene campo de ubicación; el consentimiento T02 no menciona ubicación ni foto; la foto puede traer coordenadas en EXIF; el stack (Neon + Dexie) no define almacenamiento de archivos.

## 2. Evidencia en el repo
- No hay tabla `averia` en `prisma/schema/*.prisma` (revisado `i1`…`i5`, `base`).
- `prisma/schema/i3-circadiano.prisma:1-22`: `ubicacion` guarda lat/lng de **ciudad de referencia para el sol**, no GPS de ruta; no debe reutilizarse para averías.
- `prisma/schema/i2-operaciones.prisma`: `Ruta` existe (puede enlazarse por `id_ruta`).
- Rama `feat/i2-fase-h-t12-salidas-asignacion` (`cfd35ed`): aún no define `averia`.

## 3. Opciones de ubicación (D-04)
| Opción | Impacto |
|---|---|
| A (recomendada) | `averia.id_ruta` + `tramo` (texto corto, p. ej. "km 300–320 Panamericana Sur"), **sin lat/lng**. Cumple "cero GPS"; RN: ninguna; ERD: columnas en `averia` (I2). Riesgo menor: precisión baja. |
| B | Punto lat/lng puntual | Rompe el invariante de no guardar coordenadas; exige nuevo consentimiento y actualizar R-02. |

## 4. Opciones de foto (D-05)
| Opción | Impacto |
|---|---|
| A | Sin foto hasta definir almacenamiento (**recomendada por ahora**). Sin riesgo `R-08`. |
| B | Foto re-codificada en el cliente (canvas → JPEG, elimina EXIF), tope p. ej. 1 MB, almacenamiento de objetos (bucket) con URL firmada y retención alineada a D-02. Riesgo `R-08`: EXIF olvidado, rostros/placas, costo de almacenamiento. Requiere servicio de archivos nuevo (Brecha ERD/infra). |

## 5. Impacto en consentimiento T02 y R-02
Si se elige A/A: T02 debe decir "la avería registra la ruta y el tramo textual que usted indique; no se guardan coordenadas GPS ni fotos". Si B: añadir fotos (finalidad, plazo, quién ve) y marcar `R-08` abierto. `R-02` (privacidad) se actualiza con "sin lat/lng".

## 6. Recomendación
Ruta + tramo textual, sin foto en esta fase. Decisión **D-04/D-05**: Gerencia (alcance) con I2 (ejecución) y RR. HH./Legal (consentimiento).
