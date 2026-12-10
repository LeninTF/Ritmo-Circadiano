import { BadRequestException, type ExecutionContext } from '@nestjs/common';
import type { PrismaService } from '../../../prisma/prisma.service';
import type { ParametrosService } from '../parametros/parametros.service';
import { ConsentimientoVigenteGuard } from './consentimiento-vigente.guard';
import { ConsentimientoService } from './consentimiento.service';

describe('Consentimiento versionado (RN11, T09)', () => {
  const buscar = jest.fn();
  const crear = jest.fn();
  const revocarMuchos = jest.fn();
  const actualizarUsuario = jest.fn();
  const transaccion = jest.fn((ops: unknown[]) => Promise.all(ops));
  let version = '1.0';
  let servicio: ConsentimientoService;

  const fila = (extra: Record<string, unknown> = {}) => ({
    version: '1.0',
    aceptadoEn: new Date('2026-10-20T10:00:00Z'),
    revocadoEn: null,
    ...extra,
  });

  beforeEach(() => {
    jest.clearAllMocks();
    version = '1.0';
    servicio = new ConsentimientoService(
      {
        consentimientoUsuario: { findFirst: buscar, create: crear, updateMany: revocarMuchos },
        usuario: { update: actualizarUsuario },
        $transaction: transaccion,
      } as unknown as PrismaService,
      { valorDe: () => Promise.resolve(version) } as unknown as ParametrosService,
    );
  });

  it('sin filas: no vigente por sin_consentimiento', async () => {
    buscar.mockResolvedValue(null);
    expect(await servicio.estado('u-1')).toMatchObject({
      vigente: false,
      motivo: 'sin_consentimiento',
      versionAceptada: null,
    });
  });

  it('aceptada y de la version vigente: vigente', async () => {
    buscar.mockResolvedValue(fila());
    expect(await servicio.estado('u-1')).toMatchObject({ vigente: true, motivo: null, versionAceptada: '1.0' });
  });

  it('revocada: no vigente al instante', async () => {
    buscar.mockResolvedValue(fila({ revocadoEn: new Date() }));
    expect(await servicio.estado('u-1')).toMatchObject({ vigente: false, motivo: 'revocado', versionAceptada: null });
  });

  it('cambio de version: obliga a re-aceptar', async () => {
    buscar.mockResolvedValue(fila());
    version = '1.1';
    expect(await servicio.estado('u-1')).toMatchObject({ vigente: false, motivo: 'version_desactualizada' });
  });

  it('aceptar una version que no es la vigente -> 400', async () => {
    await expect(servicio.aceptar('u-1', { version: '0.9' })).rejects.toMatchObject({
      response: { code: 'consentimiento_requerido', details: { versionVigente: '1.0' } },
    });
    expect(crear).not.toHaveBeenCalled();
  });

  it('aceptar la vigente crea la fila con medio app y marca el usuario', async () => {
    buscar.mockResolvedValueOnce(null).mockResolvedValueOnce(fila());
    const estado = await servicio.aceptar('u-1', { version: '1.0' });
    expect(crear).toHaveBeenCalledWith({ data: { idUsuario: 'u-1', version: '1.0', medio: 'app' } });
    expect(actualizarUsuario).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ consentimiento: true }) }),
    );
    expect(estado.vigente).toBe(true);
  });

  it('aceptar de nuevo sin cambios no duplica filas (idempotente)', async () => {
    buscar.mockResolvedValue(fila());
    await servicio.aceptar('u-1', { version: '1.0' });
    expect(crear).not.toHaveBeenCalled();
  });

  it('revocar fija revocado_en y baja el indicador del usuario', async () => {
    buscar.mockResolvedValue(fila({ revocadoEn: new Date() }));
    await servicio.revocar('u-1');
    expect(revocarMuchos).toHaveBeenCalledWith(
      expect.objectContaining({ where: { idUsuario: 'u-1', revocadoEn: null } }),
    );
    expect(actualizarUsuario).toHaveBeenCalledWith(
      expect.objectContaining({ data: { consentimiento: false } }),
    );
  });

  describe('ConsentimientoVigenteGuard', () => {
    const contexto = (usuario?: { sub: string }) =>
      ({ switchToHttp: () => ({ getRequest: () => ({ usuario }) }) }) as unknown as ExecutionContext;

    it('deja pasar con consentimiento vigente', async () => {
      buscar.mockResolvedValue(fila());
      await expect(new ConsentimientoVigenteGuard(servicio).canActivate(contexto({ sub: 'u-1' }))).resolves.toBe(true);
    });

    it.each([
      ['sin filas', null, '1.0', 'sin_consentimiento'],
      ['revocado', fila({ revocadoEn: new Date() }), '1.0', 'revocado'],
      ['version nueva', fila(), '1.1', 'version_desactualizada'],
    ])('400 consentimiento_requerido: %s', async (_n, ultima, vigente, motivo) => {
      buscar.mockResolvedValue(ultima);
      version = vigente;
      const guard = new ConsentimientoVigenteGuard(servicio);
      const error = await guard.canActivate(contexto({ sub: 'u-1' })).catch((e: unknown) => e);
      expect(error).toBeInstanceOf(BadRequestException);
      expect((error as BadRequestException).getResponse()).toMatchObject({
        code: 'consentimiento_requerido',
        details: { motivo, versionVigente: vigente },
      });
    });

    it('sin identidad no decide (responde el guard de JWT)', async () => {
      await expect(new ConsentimientoVigenteGuard(servicio).canActivate(contexto())).resolves.toBe(true);
      expect(buscar).not.toHaveBeenCalled();
    });
  });
});
