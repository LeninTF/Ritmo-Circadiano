# Informe del proyecto · borrador v1.2 (DOC-INF v1.2)

> **PROPUESTO · borrador.** Deriva del informe v1.1 y de SC-11. No sustituye ni edita el *Avance del Proyecto Final - II*. Todo lo no decidido lleva `PROPUESTO · D-xx`.

## 1. Matriz de 5 roles
| Recurso | trabajador | despachador | jefe_operaciones | rrhh | administrador |
|---|---|---|---|---|---|
| Diario, cafeína, aptitud propia, `/historial/me`, `/me/consentimiento` | ✔ propios | 403 | 403 | 403 | 403 |
| Estado `{ registroHoy, color }` | — | ✔ | 403 | 403 | 403 |
| Proponer reasignación | — | ✔ | 403 | 403 | 403 |
| Aprobar/rechazar reasignación (motivo `no_disponible`) | — | 403 | ✔ | 403 | 403 |
| Operaciones (rutas, unidades, salidas) | `/me` | lectura | ✔ | 403 | ✔ |
| `/indicadores/panel` (k ≥ 5) | 403 | 403 | ✔ | 403 | ✔ |
| `/rrhh/constancia` (solo conteos) | 403 | 403 | 403 | ✔ | 403 |
| `/admin/*` | 403 | 403 | 403 | 403 | ✔ |

## 2. Reglas RN09–RN15
| Regla | Texto v1.2 | Tipo |
|---|---|---|
| RN09 | ROJO si horas < 5, somnolencia ≥ 4 o RNAT excedido; ÁMBAR si 5 ≤ h < 7; VERDE si h ≥ 7. Escala ad hoc 1–5 (D-08) | Modificada |
| RN10 | Agregados solo con ≥ 5 trabajadores. Despachador ve el color siempre; sin `compartido` (D-06). Jefe ve motivo `no_disponible` (D-07) | Modificada |
| RN11 | Participación voluntaria salvo dato mínimo de aptitud; vía alternativa `papel` (D-03); sin consentimiento vigente → 400 | Modificada |
| RN12 | Declarar ROJO no es falta ni sanción | Nueva |
| RN13 | Bono por constancia, tope S/ 150; días/días; sin-salidas según D-11 | Nueva |
| RN14 | RNAT: 5 h diurna / 4 h nocturna continuas, 10 h en 24 h (D-01), franja 22:00–05:59, aviso de relevo 15 min | Nueva |
| RN15 | Velocímetro condicional (`velocimetro_habilitado=false`, 90 km/h), sin persistir velocidad ni coordenadas (D-13) | Nueva |

## 3. Modelo de datos (hasta ERD11)
ERD07 `audit_log` solo inserción · ERD08 `consentimiento_usuario` · ERD09 `unidad`, `ruta`, `salida`, `asignacion_salida` (con `id_turno`), `averia` (ruta + tramo, sin lat/lng) · ERD10 `reten`, `reasignacion` · ERD11 `ausencia`, `aptitud_presalida.capturado_en/recibido_en`, claves de `parametro_sistema`. Detalle: `sc-11/05-delta-erd.md`.

## 4. Riesgos R-01 … R-10
R-01 distracción/batería (velocímetro) · R-02 exposición de datos · R-03 retraso pre-salida · R-04 subregistro · R-05 incumplimiento RNAT · R-06 visibilidad offline · R-07 consentimiento no libre · R-08 EXIF/fotos · R-09 retención contradictoria · R-10 supresión por k ≥ 5. Mitigaciones en `SC-11.md` §3 y en CLAUDE.md §15.

## 5. Registro de cambios v1.2
**Reglas modificadas:** RN09, RN10, RN11 (filas separadas). **Reglas nuevas:** RN12–RN15. **Corrección editorial:** "T01 a T06" vs "T01–T07"; códigos de documento sin duplicar.

## 6. Anexo · trazabilidad
| SC | Tarea | RN | ERD | Tabla | Endpoint |
|---|---|---|---|---|---|
| SC-07 | T08, T24 | RN10, RN12 | ERD10 | `reasignacion`, `reten` | `/despacho/*` |
| SC-08 | T05, T09, T14 | RN09, RN11 | ERD08, ERD11 | `aptitud_presalida`, `consentimiento_usuario` | `/aptitud`, `/me/consentimiento` |
| SC-09 | T06, T10–T12, T20 | RN14 | ERD09 | `unidad`, `ruta`, `salida`, `averia` | `/operaciones/*` |
| SC-10 | T31 | RN15 | — | `parametro_sistema` | — |
| SC-11 | T13, T16, T27, T35 | RN10, RN13 | ERD11 | `ausencia` | `/admin/ausencias`, `/rrhh/constancia` |
