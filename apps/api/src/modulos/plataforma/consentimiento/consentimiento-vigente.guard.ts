import { BadRequestException, CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import {
  CODIGOS_ERROR,
  type ConsentimientoRequeridoDetalleDto,
} from '@circadiano/contracts';
import type { SolicitudAutenticada } from '../auth/usuario-actual.decorator';
import { ConsentimientoService } from './consentimiento.service';

/**
 * RN11: sin consentimiento vigente (aceptado, no revocado y de la version actual)
 * no hay registro: 400 consentimiento_requerido. Va despues de JwtAuthGuard/RolesGuard.
 * Se aplica con @UseGuards en POST /aptitud, /diario y /sync/lote.
 */
@Injectable()
export class ConsentimientoVigenteGuard implements CanActivate {
  constructor(private readonly consentimiento: ConsentimientoService) {}

  async canActivate(contexto: ExecutionContext): Promise<boolean> {
    const idUsuario = contexto.switchToHttp().getRequest<SolicitudAutenticada>().usuario?.sub;
    if (!idUsuario) return true; // sin identidad responde JwtAuthGuard (401)
    const estado = await this.consentimiento.estado(idUsuario);
    if (estado.vigente) return true;
    const details: ConsentimientoRequeridoDetalleDto = {
      motivo: estado.motivo ?? 'sin_consentimiento',
      versionVigente: estado.versionVigente,
    };
    throw new BadRequestException({
      code: CODIGOS_ERROR.CONSENTIMIENTO_REQUERIDO,
      message: 'Debes aceptar el consentimiento vigente para registrar datos',
      details,
    });
  }
}
