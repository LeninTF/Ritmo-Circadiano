# SC-11 · 07 · Estado real del TODO y versionado (I-16 a I-21)

> **PROPUESTO.** El TODO de Notion es de solo lectura para el agente: los cambios propuestos están en la memoria §7. Contrastado con el TODO (copia del 09/12/2026 18:48) y con `git ls-remote` (10/12/2026).

## 1. Hallazgos (IDs exactos)
`I-16` firmas · `I-17` T10/T11 sin fusionar · `I-18` RF15 y DV06 ausentes · `I-19` k ≥ 5 con 8 conductores · `I-20` versiones duplicadas · `I-21` registro de cambios.

## 2. Evidencia en el repo y estado real T01–T35
| Tarea | Notion | Realidad verificada | Corrección propuesta |
|---|---|---|---|
| T01–T05 | [x] | Su "terminado" exige firma de Gerencia/legal; el repo no contiene actas firmadas (solo plantillas pendientes, IT-03) | Anotar "contenido cerrado, firma pendiente" + enlace al acta, o desmarcar (`I-16`) |
| T06 | [x] | Nota técnica en PR #83 (D.S. 016-2022-MTC; 10 h, `PROPUESTO · D-01`); rama `feat/sc-t06-parametros-rnat` `0046a09` solo `prisma/seed.ts`, PR #80, base desfasada | Dejar [x] solo cuando D-01 esté decidida y el seed fusionado |
| T07 | [ ] | Rama `feat/sc-t07-documentacion` `2d72605` (+38 líneas CLAUDE.md), PR #81 | Abierta |
| T08 | [ ] | `feat/i1-t08-rol-despachador` `78c2341`, PR #82, +1298 líneas (incl. graphify); sin rol `rrhh` | Abierta; ver `03-roles-visibilidad.md` |
| T09, T13 | [ ] | Sin rama; `usuario.consentimiento` booleano, sin `ausencia` | Abiertas (IT-06/07) |
| T10 | [x] | Solo en `feat/I2-fase-h-t10-crud-unidades` `0b79147`, **no en develop**; rama con mayúscula (CLAUDE.md §10) | `I-17`: marcar "hecho en rama, sin fusionar" y registro retroactivo (PR/etiqueta SC-09) sin tocar Avance II |
| T11 | [x] | Solo en `feat/i2-fase-h-t11-crud-rutas` `d18762f`, no en develop | Ídem |
| T10/T11 dependen de T07 [ ] | — | Dependencia violada (`I-17`) | Registrar excepción en SC-11 |
| T12 | [ ] | `feat/i2-fase-h-t12-salidas-asignacion` `cfd35ed` no define `salida` | En curso |
| T15 | [ ] | `feat/i4-t15-recordatorio-aptitud-limite` `3620dcd` | En curso |
| T20 | [ ] | El TODO dice responsable **I5**; memoria/auditoría lo tratan como I2 | Aclarar dueño (afecta `02-averia-sin-gps.md`) |
| **RF15** | ausente | **Ya en develop** (`f59da39`, `/historial/me`) | `I-18`: no crear T34; registrar como hecho |
| **DV06 (T35)** | ausente | Vigente: `apps/pwa/src/app/auth/sesion.service.ts` guarda tokens en `localStorage` | Agregar T35, I1, P1 (IT-08) |

## 3. Cambios propuestos al TODO (no aplicados; para §7 de la memoria)
1. Agregar **T35 · DV06**: tokens fuera de `localStorage` preservando uso sin conexión; responsable I1; antes de liberar `rrhh`.
2. **T34 (RF15)**: innecesaria; ya fusionada (`f59da39`).
3. Agregar **T08b**: rol `rrhh` (I1).
4. Marcar T01–T05 "contenido cerrado, firma pendiente"; T10/T11 "en rama, sin fusionar".
5. Aclarar dueño de T20.

## 4. Códigos de documento (I-20)
`DOC-INF v1.x` (informe), `DOC-PAQ v1.x` (paquete SC), `CONS v1.0` (consentimiento), `ACTA-JUNTA-0x`, `COM-RN12`, `ACTA-RIESGOS-SC10`. La introducción "T01 a T06" vs título "T01–T07" se corrige en v1.2.

## 5. Reglas modificadas vs nuevas (I-21)
| Regla | Tipo de cambio | Motivo |
|---|---|---|
| RN09 | **Modificada** | prioridad ROJO→ÁMBAR→VERDE, `[5,7)`, RNAT excedido |
| RN10 | **Modificada** | despachador ve el color siempre; sin `compartido` (D-06) |
| RN11 | **Modificada** | dato obligatorio mínimo + vía alternativa (D-03) |
| RN12 | Nueva | declarar rojo no se sanciona |
| RN13 | Nueva | bono por constancia (+ variante sin salidas, D-11) |
| RN14 | Nueva | RNAT y relevo |
| RN15 | Nueva | velocímetro condicional (D-13) |
RN10 y RN11 van en filas separadas (no en un solo punto).

## 6. k ≥ 5 con 8 conductores (I-19)
Cualquier corte por sede o turno queda casi siempre < 5 y devuelve `{ suficiente: false }` (`libs/domain/src/k-anonymity.ts`, `assertKAnonymity`). T27 solo es viable a nivel global; documentar en T27 y `R-10`. Implementación en IT-07 (WU-22).

## 7. Decisión
Gerencia + Junta (firmas, estado T01–T05); I2 (T10/T11 retroactivo, dueño T20).
