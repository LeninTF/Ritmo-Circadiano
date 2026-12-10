import { randomBytes } from 'node:crypto';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { RegistroService } from './registro.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import { RolesGuard } from './roles.guard';

const tokens = { accessToken: 'a', refreshToken: 'r', expiraEnSegundos: 60 };

describe('AuthController (e2e)', () => {
  let app: INestApplication;
  const servicio = {
    iniciarSesion: jest.fn().mockResolvedValue(tokens),
    refrescar: jest.fn().mockResolvedValue(tokens),
    obtenerPerfil: jest.fn(),
  };

  const registro = { registrar: jest.fn().mockResolvedValue({ codigoParticipante: 'P01' }) };

  beforeAll(async () => {
    const modulo = await Test.createTestingModule({
      imports: [JwtModule.register({ secret: randomBytes(32).toString('hex') })],
      controllers: [AuthController],
      providers: [
        { provide: AuthService, useValue: servicio },
        { provide: RegistroService, useValue: registro },
        { provide: APP_GUARD, useClass: JwtAuthGuard },
        { provide: APP_GUARD, useClass: RolesGuard },
      ],
    }).compile();
    app = modulo.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }),
    );
    await app.init();
  });

  afterAll(() => app.close());

  it('POST /auth/login es publico y devuelve 200 con tokens', async () => {
    const res = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ correo: 'ana@ejemplo.pe', clave: 'x' });
    expect(res.status).toBe(200);
    // DV06: el refresco nunca va en el cuerpo, solo en cookie HttpOnly + Strict.
    expect(res.body).toEqual({ accessToken: 'a', expiraEnSegundos: 60, refrescoExpiraEnSegundos: 86400 });
    expect(JSON.stringify(res.body)).not.toContain('refreshToken');
    const cookie = String(res.headers['set-cookie']?.[0]);
    expect(cookie).toContain('circaruta_refresh=r');
    expect(cookie).toContain('HttpOnly');
    expect(cookie).toContain('SameSite=Strict');
    expect(cookie).toContain('Path=/auth');
  });

  it('POST /auth/login con correo invalido -> 400', async () => {
    const res = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ correo: 'no-es-correo', clave: 'x' });
    expect(res.status).toBe(400);
  });

  it('POST /auth/refresh sin cookie -> 401 aunque el cuerpo traiga un token', async () => {
    const res = await request(app.getHttpServer())
      .post('/auth/refresh')
      .send({ refreshToken: 'r' });
    expect(res.status).toBe(401);
  });

  it('POST /auth/refresh con la cookie renueva y rota la cookie', async () => {
    servicio.refrescar.mockClear();
    const res = await request(app.getHttpServer())
      .post('/auth/refresh')
      .set('Cookie', 'otra=1; circaruta_refresh=r')
      .send();
    expect(res.status).toBe(200);
    expect(servicio.refrescar).toHaveBeenCalledWith('r');
    expect(res.body.accessToken).toBe('a');
    expect(String(res.headers['set-cookie']?.[0])).toContain('HttpOnly');
  });

  it('POST /auth/logout borra la cookie de refresco', async () => {
    const res = await request(app.getHttpServer()).post('/auth/logout').send();
    expect(res.status).toBe(204);
    expect(String(res.headers['set-cookie']?.[0])).toMatch(/circaruta_refresh=;.*(Expires=Thu, 01 Jan 1970)/);
  });

  it('POST /auth/registro es publico y devuelve 201', async () => {
    const res = await request(app.getHttpServer())
      .post('/auth/registro')
      .send({
        correo: 'ana@ejemplo.pe',
        clave: 'una-clave-larga',
        idArea: '3f2504e0-4f89-41d3-9a0c-0305e82c3301',
        consentimiento: true,
      });
    expect(res.status).toBe(201);
  });

  it('POST /auth/registro con clave corta o campo ajeno -> 400', async () => {
    const base = {
      correo: 'ana@ejemplo.pe',
      idArea: '3f2504e0-4f89-41d3-9a0c-0305e82c3301',
      consentimiento: true,
    };
    const corta = await request(app.getHttpServer())
      .post('/auth/registro')
      .send({ ...base, clave: 'corta' });
    const ajeno = await request(app.getHttpServer())
      .post('/auth/registro')
      .send({ ...base, clave: 'una-clave-larga', rol: 'administrador' });
    expect(corta.status).toBe(400);
    expect(ajeno.status).toBe(400);
  });

  it('GET /me sin token -> 401', async () => {
    const res = await request(app.getHttpServer()).get('/me');
    expect(res.status).toBe(401);
  });
});
