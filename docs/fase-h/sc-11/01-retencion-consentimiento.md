# SC-11 · 01 · Retención y consentimiento (I-01, I-02)

> **PROPUESTO · D-02, D-03.** Requiere visado de RR. HH./Legal (Ley N.° 29733). No es opinión legal.

## 1. Hallazgo
- `I-01` (retención): v1.1 `RN10/RN11` y T02: "vigencia del vínculo + 2 años"; Fase G ítem 6: "borrado lógico + físico a 7 días"; CLAUDE.md §6: `DELETE /me` borra en cascada; ERD07 `audit_log` "inmutable"; ERD09 `averia` "inalterable". Un dato no puede cumplir todo a la vez.
- `I-02` (voluntariedad): `RN11` dice participación voluntaria y 400 sin consentimiento; `RN09`/SC-08/T09 hacen obligatoria la declaración pre-salida. Quien no consiente no declara ni sale → consentimiento posiblemente no libre (riesgo `R-07`).

## 2. Evidencia en el repo (develop `88220dc`)
- `prisma/schema/i1-plataforma.prisma:96-106`: `AuditLog.idUsuario String?` **sin relación ni FK** → sobrevive a `DELETE /me` (corrige I-01 para auditoría; ya anotado en memoria §5).
- `apps/api/src/modulos/plataforma/usuarios/cuenta.controller.ts:12-18`: `DELETE /me` con `@Auditable('borrado_cuenta')`.
- `prisma/schema/i5-trabajador.prisma:51-64`: `aptitud_presalida.id_usuario` `onDelete: Cascade`.
- `prisma/schema/i1-plataforma.prisma:49-50`: `usuario.consentimiento` (booleano) + `fecha_consentimiento`, sin versión ni medio.
- `averia` no existe aún (T20, slice I2).
- Observación: `AuditLog.recurso` es texto libre de 255 caracteres; podría contener rutas con identificadores. Debe revisarse que no incluya PII (sin FK, no se borra).

## 3. Opciones de retención
| Opción | Descripción | Impacto |
|---|---|---|
| A (recomendada, D-02) | **Política por tabla**: ver §4 | Sin cambio de RN; añade función `purgar_audit_log(antes_de)` (IT-04); ERD: ninguna columna nueva. |
| B | Todo a 7 días tras baja | Rompe trazabilidad de auditoría y `averia`; contradice T02/v1.1. |
| C | Todo 2 años, `DELETE /me` solo anonimiza | Contradice §6 de CLAUDE.md (borrado en cascada) y el derecho de cancelación (ARCO). |

## 4. Política por tabla propuesta
| Tabla | Dueño | Al `DELETE /me` | Retención | Nota |
|---|---|---|---|---|
| `usuario`, `evaluacion`, `resultado_indicador` | I1 | Borrado (cascada) | Hasta solicitud o fin del estudio | Datos personales |
| `registro_sueno`, `ingesta_cafeina`, `aptitud_presalida` | I5/I4 | Borrado (cascada) | Vínculo + hasta 2 años si no hay baja | Datos de salud: mínimo necesario |
| `consentimiento_usuario` (T09) | I1 | Se conserva solo `id`, versión y fechas (sin FK a datos personales) como evidencia de consentimiento — **a validar por Legal** | 2 años | Alternativa: borrar también |
| `audit_log` | I1 | Se conserva (ya sin FK) | 2 años; purga solo por `purgar_audit_log(antes_de)` | Solo `codigo_participante`/UUID |
| `averia` (T20) | I2 | Se conserva sin FK en cascada, ref. por `codigo_participante` | 2 años | Pendiente de diseño I2 |
| `reasignacion` (T24) | I2 | Igual que `averia` | 2 años | |
El plazo de 7 días de Fase G se interpreta como **plazo de ejecución del borrado físico tras `DELETE /me`** para las filas de datos personales, no como retención general.

## 5. Voluntariedad (I-02)
| Opción | Descripción | Impacto |
|---|---|---|
| A (recomendada, D-03) | Separar **dato obligatorio mínimo** (aptitud: color + horas declaradas) del **voluntario** (diario, cafeína). Vía alternativa sin app: declaración en papel/verbal validada por el despachador, solo con el color. Se modela `consentimiento_usuario.medio = 'papel'` | RN11 v1.2; T09 `ConsentimientoVigenteGuard` cubre `medio='papel'`; UI no la activa hasta decisión. |
| B | Sin vía alternativa | Riesgo `R-07` alto: consentimiento no libre. |
| C | Aptitud sin datos personales (solo semáforo local, nada al servidor) | Pierde el estudio y T14/T25. |

## 6. Recomendación y decisiones
Opción A en ambos. **D-02** (retención por tabla): Gerencia + RR. HH./Legal. **D-03** (vía alternativa): RR. HH./Legal. Riesgos: `R-07`, `R-09`.
