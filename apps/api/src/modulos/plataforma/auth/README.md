# Auth (RF02)
- Todas las rutas exigen JWT por defecto (guard global). Sin token o vencido: 401.
- `@Roles('jefe_operaciones')` en el metodo o la clase: otro rol recibe 403. Sin `@Roles`, basta estar autenticado.
- `@Publica()` solo para excepciones explicitas (`/health`, `/auth/login`, `/auth/refresh`).
- `@UsuarioActual() u: UsuarioJwtPayload` entrega `{ sub, rol, codigoParticipante }`.
- Importa desde `modulos/plataforma/auth`; no hace falta registrar guards en tu modulo.

## Sesion segura (DV06 · PROPUESTO · D-12)

- `POST /auth/login` y `/auth/refresh` devuelven solo `{ accessToken, expiraEnSegundos, refrescoExpiraEnSegundos }`.
  El refresco va en la cookie `circaruta_refresh` (`HttpOnly; Secure; SameSite=Strict; Path=/auth`, 24 h).
- `/auth/refresh` lee la cookie (el cuerpo se ignora); `POST /auth/logout` la borra.
- CORS con `credentials: true` y origen exacto (`CORS_ORIGIN`).
- **Despliegue:** `SameSite=Strict` exige que PWA y API sean del mismo sitio (p. ej. `app.dominio.pe` y `api.dominio.pe`, o un proxy). Con dominios distintos (pages.dev y onrender.com) el navegador no enviara la cookie.
