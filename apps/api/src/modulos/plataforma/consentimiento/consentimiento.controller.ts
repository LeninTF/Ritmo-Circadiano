import { Body, Controller, Delete, Get, HttpCode, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import type {
  AceptarConsentimientoDto,
  ConsentimientoEstadoDto,
  UsuarioJwtPayload,
} from '@circadiano/contracts';
import { Auditable } from '../auditoria/auditable.decorator';
import { Roles } from '../auth/roles.decorator';
import { UsuarioActual } from '../auth/usuario-actual.decorator';
import { ConsentimientoService } from './consentimiento.service';

@ApiTags('Consentimiento (RN11, T09)')
@ApiBearerAuth()
@Roles('trabajador')
@Controller('me/consentimiento')
export class ConsentimientoController {
  constructor(private readonly consentimiento: ConsentimientoService) {}

  @Get()
  @ApiOperation({ summary: 'Estado de mi consentimiento y version vigente' })
  estado(@UsuarioActual() usuario: UsuarioJwtPayload): Promise<ConsentimientoEstadoDto> {
    return this.consentimiento.estado(usuario.sub);
  }

  @Post()
  @Auditable('consentimiento_aceptado')
  @ApiOperation({ summary: 'Aceptar la version vigente del consentimiento' })
  @ApiResponse({ status: 400, description: 'La version enviada no es la vigente.' })
  aceptar(
    @Body() dto: AceptarConsentimientoDto,
    @UsuarioActual() usuario: UsuarioJwtPayload,
  ): Promise<ConsentimientoEstadoDto> {
    return this.consentimiento.aceptar(usuario.sub, dto);
  }

  @Delete()
  @HttpCode(200)
  @Auditable('consentimiento_revocado')
  @ApiOperation({ summary: 'Revocar mi consentimiento (bloquea las escrituras al instante)' })
  revocar(@UsuarioActual() usuario: UsuarioJwtPayload): Promise<ConsentimientoEstadoDto> {
    return this.consentimiento.revocar(usuario.sub);
  }
}
