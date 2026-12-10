import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import type {
  ConsultarEstadoOperativoResponse,
  PropuestaReasignacionDto,
  UsuarioJwtPayload,
} from '@circadiano/contracts';
import { Auditable } from '../auditoria/auditable.decorator';
import { Roles } from '../auth/roles.decorator';
import { UsuarioActual } from '../auth/usuario-actual.decorator';
import { DespachoService } from './despacho.service';
import { ProponerReasignacionApiDto } from './dto/proponer-reasignacion.dto';

@ApiTags('Despacho operativo (T02 / SC-07)')
@ApiBearerAuth()
@Roles('despachador')
@Controller('despacho')
@ApiResponse({ status: 401, description: 'Token ausente, invalido o vencido.' })
@ApiResponse({ status: 403, description: 'Acceso permitido solo para el rol despachador.' })
export class DespachoController {
  constructor(private readonly despacho: DespachoService) {}

  @Get('estado-operativo')
  @ApiOperation({
    summary:
      'Consultar estado operativo del dia: registro (Si/No), semaforo, lista de guardia (reten) y wa.me (sin datos clinicos)',
  })
  @ApiQuery({ name: 'fecha', example: '2026-10-24', description: 'Dia en hora de Lima (AAAA-MM-DD)' })
  @ApiQuery({ name: 'codigo', required: false, example: 'P01', description: 'Filtro opcional por codigo de participante' })
  @ApiResponse({ status: 200, description: 'Estado operativo acotado segun T02 / RN10.' })
  @ApiResponse({ status: 400, description: 'Fecha o codigo invalidos.' })
  consultarEstadoOperativo(
    @Query('fecha') fecha: string,
    @Query('codigo') codigo?: string,
  ): Promise<ConsultarEstadoOperativoResponse> {
    return this.despacho.consultarEstadoOperativo(fecha, codigo);
  }

  @Post('reasignaciones')
  @Auditable('reasignacion_propuesta')
  @ApiOperation({
    summary: 'Proponer reasignacion operativa hacia un trabajador de reten (RN12 / SC-07, auditado en audit_log)',
  })
  @ApiResponse({ status: 201, description: 'Propuesta registrada y auditada en audit_log.' })
  @ApiResponse({ status: 400, description: 'Datos de reasignacion invalidos.' })
  @ApiResponse({ status: 404, description: 'Trabajador original o de reten no encontrado.' })
  proponerReasignacion(
    @Body() dto: ProponerReasignacionApiDto,
    @UsuarioActual() usuario: UsuarioJwtPayload,
  ): Promise<PropuestaReasignacionDto> {
    return this.despacho.proponerReasignacion(usuario.sub, dto);
  }
}
