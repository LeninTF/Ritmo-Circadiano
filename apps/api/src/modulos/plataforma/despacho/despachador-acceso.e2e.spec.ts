import { ConsentimientoService } from '../consentimiento';
import { randomBytes, randomUUID } from 'node:crypto';
import { Logger, ValidationPipe, type INestApplication } from '@nestjs/common';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { EventEmitterModule, EventEmitter2 } from '@nestjs/event-emitter';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import {
  PROVEEDOR_ESTADO_OPERATIVO,
  REASIGNACION_PROPUESTA,
  type ProveedorEstadoOperativo,
  type Rol,
} from '@circadiano/contracts';
import { PrismaService } from '../../../prisma/prisma.service';
import { AptitudController } from '../../aptitud/aptitud.controller';
import { AptitudService } from '../../aptitud/aptitud.service';
import { CafeinaController } from '../../cafeina/cafeina.controller';
import { CafeinaService } from '../../cafeina/cafeina.service';
import { HistorialController } from '../../historial/historial.controller';
import { HistorialService } from '../../historial/historial.service';
import { IndicadoresController } from '../../indicadores/indicadores.controller';
import { IndicadoresService } from '../../indicadores/indicadores.service';
import { DiarioController } from '../../trabajador/diario.controller';
import { DiarioService } from '../../trabajador/diario.service';
import { AuditInterceptor } from '../auditoria/audit.interceptor';
import { JwtAuthGuard, RolesGuard } from '../auth';
import { ExportacionController } from '../exportacion/exportacion.controller';
import { ExportacionService } from '../exportacion/exportacion.service';
import { ParametrosController } from '../parametros/parametros.controller';
import { ParametrosService } from '../parametros/parametros.service';
import { UsuariosAdminController } from '../usuarios/usuarios-admin.controller';
import { UsuariosService } from '../usuarios/usuarios.service';
import { DespachoController } from './despacho.controller';
import { DespachoService } from './despacho.service';

const ID_DESPACHADOR = '11111111-1111-4111-8111-111111111111';
const ID_TRABAJADOR_ROJO = '22222222-2222-4222-8222-222222222222';
const ID_TRABAJADOR_RETEN = '33333333-3333-4333-8333-333333333333';
const ID_TURNO = '44444444-4444-4444-8444-444444444444';

describe('T08 · Rol despachador: RBAC (403), estado operativo, reasignacion y audit_log', () => {
  let app: INestApplication;
  let jwt: JwtService;
  let eventEmitter: EventEmitter2;

  const auditLogs: Array<{ idUsuario: string | null; accion: string; recurso: string; ip: string | null }> = [];
  const eventosEmitidos: unknown[] = [];

  const prismaMock = {
    usuario: {
      findFirst: jest.fn(async ({ where }: { where: { id: string } }) => {
        if (where.id === ID_TRABAJADOR_ROJO) return { id: ID_TRABAJADOR_ROJO, codigoParticipante: 'P01' };
        if (where.id === ID_TRABAJADOR_RETEN) return { id: ID_TRABAJADOR_RETEN, codigoParticipante: 'P02' };
        return null;
      }),
      findMany: jest.fn(async () => []),
    },
    auditLog: {
      create: jest.fn(async ({ data }: { data: (typeof auditLogs)[0] }) => {
        auditLogs.push(data);
        return data;
      }),
    },
  };

  const proveedorMock: ProveedorEstadoOperativo = {
    obtenerFuentesOperativas: jest.fn(async (_fecha: string, codigo?: string) => {
      const fuentes = [
        {
          idUsuario: ID_TRABAJADOR_ROJO,
          codigo: 'P01',
          color: 'rojo' as const,
          compartido: true,
          enGuardiaReten: false,
          idTurno: ID_TURNO,
          telefonoOperativo: '+51 999 111 222',
          horasSueno24h: 3.5,
          somnolencia: 5,
          kss: 8,
          epworth: 15,
          cafeina: 300,
          notas: 'nota privada',
          diagnostico: 'clinico',
          correo: 'p01@ejemplo.pe',
        },
        {
          idUsuario: ID_TRABAJADOR_RETEN,
          codigo: 'P02',
          color: 'verde' as const,
          compartido: false,
          enGuardiaReten: true,
          disponibleReten: true,
          telefonoOperativo: '+51 988 333 444',
        },
      ];
      return codigo ? fuentes.filter((f) => f.codigo === codigo) : fuentes;
    }),
  };

  const token = (rol: Rol, sub = ID_DESPACHADOR) =>
    jwt.signAsync({ sub, rol, codigoParticipante: rol === 'despachador' ? 'D01' : 'P01' }).then((t) => `Bearer ${t}`);

  beforeAll(async () => {
    const modulo = await Test.createTestingModule({
      imports: [
        EventEmitterModule.forRoot(),
        JwtModule.register({ secret: randomBytes(32).toString('hex') }),
      ],
      controllers: [
        DespachoController,
        ParametrosController,
        UsuariosAdminController,
        ExportacionController,
        IndicadoresController,
        DiarioController,
        CafeinaController,
        AptitudController,
        HistorialController,
      ],
      providers: [
        DespachoService,
        // RN11: el guard de consentimiento se prueba en consentimiento.service.spec.ts.
        { provide: ConsentimientoService, useValue: { estado: () => Promise.resolve({ vigente: true }) } },
        { provide: PrismaService, useValue: prismaMock },
        { provide: PROVEEDOR_ESTADO_OPERATIVO, useValue: proveedorMock },
        { provide: ParametrosService, useValue: { listar: jest.fn(), actualizar: jest.fn() } },
        { provide: UsuariosService, useValue: { listar: jest.fn(), actualizar: jest.fn() } },
        { provide: ExportacionService, useValue: { generarCsv: jest.fn() } },
        { provide: IndicadoresService, useValue: { obtenerPanel: jest.fn() } },
        { provide: DiarioService, useValue: { consultarRango: jest.fn(), guardar: jest.fn() } },
        { provide: CafeinaService, useValue: { registrarIngesta: jest.fn(), obtenerConsumoDelDia: jest.fn() } },
        { provide: AptitudService, useValue: { crearAptitud: jest.fn(), consultarDespacho: jest.fn() } },
        { provide: HistorialService, useValue: { obtenerMiHistorial: jest.fn() } },
        { provide: APP_GUARD, useClass: JwtAuthGuard },
        { provide: APP_GUARD, useClass: RolesGuard },
        { provide: APP_INTERCEPTOR, useClass: AuditInterceptor },
      ],
    }).compile();

    app = modulo.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
    await app.init();
    jwt = app.get(JwtService);
    eventEmitter = app.get(EventEmitter2);
    eventEmitter.on(REASIGNACION_PROPUESTA, (ev) => eventosEmitidos.push(ev));
  });

  beforeEach(() => {
    auditLogs.length = 0;
    eventosEmitidos.length = 0;
  });

  afterAll(() => app.close());

  it('401 sin token y 403 si otro rol consulta /despacho/*', async () => {
    const http = request(app.getHttpServer());
    await http.get('/despacho/estado-operativo?fecha=2026-10-24').expect(401);
    for (const rol of ['trabajador', 'jefe_operaciones', 'administrador'] as Rol[]) {
      await http.get('/despacho/estado-operativo?fecha=2026-10-24').set('Authorization', await token(rol)).expect(403);
      await http
        .post('/despacho/reasignaciones')
        .set('Authorization', await token(rol))
        .send({
          idTrabajadorOriginal: ID_TRABAJADOR_ROJO,
          idTrabajadorReten: ID_TRABAJADOR_RETEN,
          idTurno: ID_TURNO,
          motivo: 'no_disponible',
        })
        .expect(403);
    }
  });

  it('despachador recibe 403 Forbidden en rutas admin, RRHH/indicadores, diario, cafeina, historial y aptitud individual', async () => {
    const auth = await token('despachador');
    const http = request(app.getHttpServer());

    await http.get('/admin/parametros').set('Authorization', auth).expect(403);
    await http.get('/admin/usuarios').set('Authorization', auth).expect(403);
    await http.get('/admin/export/indicadores.csv').set('Authorization', auth).expect(403);
    await http.get('/indicadores/panel').set('Authorization', auth).expect(403);
    await http.get('/diario?desde=2026-10-01&hasta=2026-10-24').set('Authorization', auth).expect(403);
    await http.get('/cafeina').set('Authorization', auth).expect(403);
    await http.get('/historial/me').set('Authorization', auth).expect(403);
    await http.post(`/aptitud/${randomUUID()}`).set('Authorization', auth).send({ somnolencia: 2 }).expect(403);
  });

  it('rrhh recibe 403 en todas las rutas (T08b: solo su reporte, que llega con T16) y token vencido recibe 401', async () => {
    const http = request(app.getHttpServer());
    const auth = await token('rrhh');
    const bloqueadas = [
      '/despacho/estado-operativo?fecha=2026-10-24',
      '/admin/parametros',
      '/admin/usuarios',
      '/admin/export/indicadores.csv',
      '/indicadores/panel',
      '/diario?desde=2026-10-01&hasta=2026-10-24',
      '/cafeina',
      '/historial/me',
    ];
    for (const ruta of bloqueadas) {
      await http.get(ruta).set('Authorization', auth).expect(403);
    }
    await http.post(`/aptitud/${randomUUID()}`).set('Authorization', auth).send({ somnolencia: 2 }).expect(403);

    const vencido = await jwt.signAsync({ sub: ID_DESPACHADOR, rol: 'despachador' }, { expiresIn: -60 });
    await http.get('/despacho/estado-operativo?fecha=2026-10-24').set('Authorization', `Bearer ${vencido}`).expect(401);
  });

  it('despachador -> 200 en GET /despacho/estado-operativo con listaGuardia, wa.me y sin campos prohibidos ni logs sensibles', async () => {
    const logSpy = jest.spyOn(Logger.prototype, 'log').mockImplementation(() => undefined);
    const warnSpy = jest.spyOn(Logger.prototype, 'warn').mockImplementation(() => undefined);
    const auth = await token('despachador');

    const { body } = await request(app.getHttpServer())
      .get('/despacho/estado-operativo?fecha=2026-10-24')
      .set('Authorization', auth)
      .expect(200);

    expect(body).toEqual({
      fecha: '2026-10-24',
      trabajadores: [
        {
          idUsuario: ID_TRABAJADOR_ROJO,
          codigo: 'P01',
          registroDelDia: 'Sí',
          color: 'rojo',
          semaforoAptitud: 'Rojo',
          enlaceOperativo: 'https://wa.me/51999111222',
          idTurno: ID_TURNO,
        },
        {
          idUsuario: ID_TRABAJADOR_RETEN,
          codigo: 'P02',
          registroDelDia: 'Sí', // PROPUESTO · D-06: color visible aunque compartido=false
          color: 'verde',
          semaforoAptitud: 'Verde',
          enlaceOperativo: 'https://wa.me/51988333444',
        },
      ],
      listaGuardia: [
        {
          idUsuario: ID_TRABAJADOR_RETEN,
          codigo: 'P02',
          disponible: true,
          enlaceOperativo: 'https://wa.me/51988333444',
        },
      ],
    });
    expect(JSON.stringify(body)).not.toMatch(/horasSueno|somnolencia|kss|epworth|cafeina|notas|diagnostico|correo/);
    expect(logSpy).not.toHaveBeenCalled();
    expect(warnSpy).not.toHaveBeenCalled();
    logSpy.mockRestore();
    warnSpy.mockRestore();
  });

  it('despachador -> 201 en POST /despacho/reasignaciones, emite evento y registra en audit_log sin PII', async () => {
    const auth = await token('despachador');
    const res = await request(app.getHttpServer())
      .post('/despacho/reasignaciones')
      .set('Authorization', auth)
      .send({
        idTrabajadorOriginal: ID_TRABAJADOR_ROJO,
        idTrabajadorReten: ID_TRABAJADOR_RETEN,
        idTurno: ID_TURNO,
        motivo: 'no_disponible',
      })
      .expect(201);

    expect(res.body).toMatchObject({
      idTrabajadorOriginal: ID_TRABAJADOR_ROJO,
      idTrabajadorReten: ID_TRABAJADOR_RETEN,
      idTurno: ID_TURNO,
      motivo: 'no_disponible',
      estado: 'propuesta',
    });
    expect(res.body.idPropuesta).toBeDefined();
    expect(eventosEmitidos).toHaveLength(1);
    expect(auditLogs).toHaveLength(1);
    expect(auditLogs[0]).toMatchObject({
      idUsuario: ID_DESPACHADOR,
      accion: 'reasignacion_propuesta',
      recurso: 'POST /despacho/reasignaciones',
    });
  });
});
