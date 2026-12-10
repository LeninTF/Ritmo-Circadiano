# SC-11 · 04 · Especificación RN09 v1.2 (I-07, I-08, I-09)

> **PROPUESTO · D-08.** `aptitud.ts` es de I5: aquí solo se propone; I5 re-firma T05.

## 1. Hallazgo
- `I-07`, `T05`: se cita la KSS (1–9) pero el slider es de 1–5; la matriz menciona "KSS/Epworth" (Epworth es 0–24).
- `I-08`, `RN09`: (a) RNAT excedido con sueño ≥ 7 h y somnolencia ≤ 2 no tiene color; (b) hueco entre 6.9 y 7.0 h; (c) sin prioridad entre reglas; (d) las horas salían del diario voluntario.
- `I-09`, `R-06`, `T25`: una declaración en la cola `OutboxService` aparece como "no registró" y dispara el retén sin que el conductor haya incumplido.

## 2. Evidencia en el repo
- `libs/domain/src/aptitud.ts:7-14`: `SOMNOLENCIA_MIN = 1`, `SOMNOLENCIA_MAX = 5` (escala ad hoc); `:63-107`: evalúa rojo → ámbar → verde con `horasSueno24h < 5` / `somnolencia >= 4`.
- `libs/domain/src/constantes.ts:70-72`: `SEMAFORO_VERDE_MIN_H = 7`, `SEMAFORO_AMBAR_MIN_H = 5`, `SEMAFORO_ROJO_SOMNOLENCIA_MIN = 4` (literales en código, no `parametro_sistema`).
- `prisma/schema/i5-trabajador.prisma`: `AptitudPresalida` ya tiene `horasSueno24h` y `somnolencia` (I-08(d) resuelto en código) y **solo** `fechaHora` y `creadoEn` (sin `capturado_en`/`recibido_en`).
- **No hay entrada de RNAT** en `calcularAptitudPresalida` (I-08(a) vigente).

## 3. Especificación propuesta
Orden de evaluación (primera que cumple gana):
1. **ROJO** si `horas < 5` **o** `somnolencia ≥ 4` **o** `rnatExcedido`.
2. **ÁMBAR** si `5 ≤ horas < 7`.
3. **VERDE** si `horas ≥ 7` (y ninguna condición anterior).
Intervalos semiabiertos `[5,7)`; `rnatExcedido` (booleano calculado por `jornada.ts` de I2, RN01/RN14) se pasa como argumento; motivo `rnat_excedido` nuevo. Alternativa a "ROJO" para RNAT: bloqueo aparte con `?forzar=true` auditado (RN01); se recomienda ROJO por simplicidad.
Escala de somnolencia: **autorreporte ad hoc 1–5** (D-08), umbral rojo ≥ 4 "pendiente de validación"; no citar KSS ni Epworth. Alternativa: KSS 1–9 con umbrales nuevos (re-firma T05, cambia `version_algoritmo`).
Horas: el formulario obligatorio pide `horas_sueno_declaradas`; el diario sigue voluntario.
Marcas de hora (R-06): `aptitud_presalida.capturado_en` (dispositivo, `timestamptz`) y `recibido_en` (servidor, default now()). La hora límite (`aptitud_hora_limite_min = 60`) se evalúa con `capturado_en`; antes de disparar el retén (T25) se exige respaldo `wa.me`/llamada.

## 4. Vectores de prueba (para `aptitud.spec.ts`)
| # | horas | somnolencia | rnatExcedido | Resultado | Motivos |
|---|---|---|---|---|---|
| 1 | 4.9 | 1 | no | ROJO | sueno_insuficiente |
| 2 | 5.0 | 1 | no | ÁMBAR | sueno_intermedio |
| 3 | 6.95 | 1 | no | ÁMBAR | sueno_intermedio |
| 4 | 7.0 | 1 | no | VERDE | sueno_suficiente |
| 5 | 8.0 | 2 | **sí** | ROJO | rnat_excedido |
| 6 | 7.0 | 4 | no | ROJO | somnolencia_elevada |
| 7 | 4.0 | 5 | sí | ROJO | los tres (acumula) |
| 8 | sin registro | — | — | sin color; despachador ve `registroHoy: No`; no es ROJO | — |
Los casos 1–4, 6 ya los cumple el código; **5, 7 y 8 requieren cambio** en I5 (parámetro `rnatExcedido`, motivo nuevo, rama "sin registro" en el servicio).

## 5. Opciones (D-08)
| Opción | Impacto |
|---|---|
| A (rec.) mantener 1–5 ad hoc y documentarla | Sin cambio de código; T05 se re-firma con el texto corregido. |
| B KSS 1–9 | Cambia slider, DTO, umbrales, `version_algoritmo` y validación; sin base de umbral aún. |

## 6. Decisiones
**D-08**: Jefe SST / Gerencia; ejecuta I5. Cambios de ERD (`capturado_en`, `recibido_en`) a ERD11 (ver `05-delta-erd.md`).
