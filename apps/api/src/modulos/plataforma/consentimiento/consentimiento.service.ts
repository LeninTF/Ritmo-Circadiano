import { BadRequestException, Injectable } from '@nestjs/common';
import {
  CLAVE_CONSENTIMIENTO_VERSION,
  CODIGOS_ERROR,
  CONSENTIMIENTO_VERSION_DEFECTO,
  type AceptarConsentimientoDto,
  type ConsentimientoEstadoDto,
  type MotivoConsentimiento,
} from '@circadiano/contracts';
import { PrismaService } from '../../../prisma/prisma.service';
import { ParametrosService } from '../parametros/parametros.service';

@Injectable()
export class ConsentimientoService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly parametros: ParametrosService,
  ) {}

  versionVigente(): Promise<string> {
    return this.parametros.valorDe(CLAVE_CONSENTIMIENTO_VERSION, CONSENTIMIENTO_VERSION_DEFECTO);
  }

  /** Estado del consentimiento: la ultima aceptacion decide (revocar es inmediato). */
  async estado(idUsuario: string): Promise<ConsentimientoEstadoDto> {
    const versionVigente = await this.versionVigente();
    const ultima = await this.prisma.consentimientoUsuario.findFirst({
      where: { idUsuario },
      orderBy: { aceptadoEn: 'desc' },
    });
    let motivo: MotivoConsentimiento | null = null;
    if (!ultima) motivo = 'sin_consentimiento';
    else if (ultima.revocadoEn) motivo = 'revocado';
    else if (ultima.version !== versionVigente) motivo = 'version_desactualizada';
    return {
      versionVigente,
      versionAceptada: ultima && !ultima.revocadoEn ? ultima.version : null,
      aceptadoEn: ultima && !ultima.revocadoEn ? ultima.aceptadoEn.toISOString() : null,
      vigente: motivo === null,
      motivo,
    };
  }

  /** Acepta la version vigente (RN11). Una version distinta se rechaza: hay que leer la actual. */
  async aceptar(idUsuario: string, dto: AceptarConsentimientoDto): Promise<ConsentimientoEstadoDto> {
    const versionVigente = await this.versionVigente();
    if (dto.version !== versionVigente) {
      throw new BadRequestException({
        code: CODIGOS_ERROR.CONSENTIMIENTO_REQUERIDO,
        message: 'Debes aceptar la version vigente del consentimiento',
        details: { motivo: 'version_desactualizada', versionVigente },
      });
    }
    const actual = await this.estado(idUsuario);
    if (!actual.vigente) {
      await this.prisma.$transaction([
        this.prisma.consentimientoUsuario.create({
          data: { idUsuario, version: versionVigente, medio: 'app' },
        }),
        this.prisma.usuario.update({
          where: { id: idUsuario },
          data: { consentimiento: true, fechaConsentimiento: new Date() },
        }),
      ]);
    }
    return this.estado(idUsuario);
  }

  /** Revoca: desde ese instante el guard bloquea las escrituras del trabajador. */
  async revocar(idUsuario: string): Promise<ConsentimientoEstadoDto> {
    await this.prisma.$transaction([
      this.prisma.consentimientoUsuario.updateMany({
        where: { idUsuario, revocadoEn: null },
        data: { revocadoEn: new Date() },
      }),
      this.prisma.usuario.update({
        where: { id: idUsuario },
        data: { consentimiento: false },
      }),
    ]);
    return this.estado(idUsuario);
  }
}
