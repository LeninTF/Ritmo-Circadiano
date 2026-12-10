import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { PrismaService } from '../../../prisma/prisma.service';
import { AusenciasService } from './ausencias.service';

describe('AusenciasService', () => {
  const ausencia = { findMany: jest.fn(), create: jest.fn(), deleteMany: jest.fn() };
  const usuario = { findUnique: jest.fn() };
  const servicio = new AusenciasService({ ausencia, usuario } as unknown as PrismaService);
  const dto = { idUsuario: 'u1', tipo: 'vacaciones' as const, desde: '2026-12-15', hasta: '2026-12-20' };

  beforeEach(() => jest.clearAllMocks());

  it('rechaza hasta < desde (400)', async () => {
    await expect(servicio.crear({ ...dto, hasta: '2026-12-01' }, 'adm')).rejects.toThrow(
      BadRequestException,
    );
    expect(ausencia.create).not.toHaveBeenCalled();
  });

  it('404 si el usuario no existe', async () => {
    usuario.findUnique.mockResolvedValue(null);
    await expect(servicio.crear(dto, 'adm')).rejects.toThrow(NotFoundException);
  });

  it('crea y responde solo con codigo de participante, tipo y fechas (anti-PII)', async () => {
    usuario.findUnique.mockResolvedValue({ id: 'u1' });
    ausencia.create.mockResolvedValue({
      id: 'a1',
      tipo: 'vacaciones',
      desde: new Date('2026-12-15'),
      hasta: new Date('2026-12-20'),
      usuario: { codigoParticipante: 'P01' },
    });
    const r = await servicio.crear(dto, 'adm');
    expect(r).toEqual({
      id: 'a1',
      codigoParticipante: 'P01',
      tipo: 'vacaciones',
      desde: '2026-12-15',
      hasta: '2026-12-20',
    });
    expect(Object.keys(r).join()).not.toMatch(/diagnostico|observacion|correo|nombre/i);
    expect(ausencia.create.mock.calls[0][0].data.registradoPor).toBe('adm');
  });

  it('eliminar: 404 si no existe', async () => {
    ausencia.deleteMany.mockResolvedValue({ count: 0 });
    await expect(servicio.eliminar('x')).rejects.toThrow(NotFoundException);
  });

  it('el modelo Ausencia no tiene campos de texto libre ni diagnostico', () => {
    const esquema = readFileSync(
      join(process.cwd(), 'prisma/schema/i1-plataforma.prisma'),
      'utf8',
    );
    const modelo = /model Ausencia \{[\s\S]*?\n\}/.exec(esquema)?.[0] ?? '';
    expect(modelo.length).toBeGreaterThan(0);
    expect(modelo).not.toMatch(/diagnostico|observacion|nota|detalle|texto/i);
  });
});
