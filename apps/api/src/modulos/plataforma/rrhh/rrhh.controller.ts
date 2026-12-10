import { Controller, Get, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import type { ConstanciaMensualDto } from '@circadiano/contracts';
import { Auditable } from '../auditoria/auditable.decorator';
import { Roles } from '../auth/roles.decorator';
import { RrhhService } from './rrhh.service';

@ApiTags('RR. HH. (T16 / SC-11)')
@ApiBearerAuth()
@Roles('rrhh')
@Controller('rrhh')
@ApiResponse({ status: 401, description: 'Token ausente, invalido o vencido.' })
@ApiResponse({ status: 403, description: 'Acceso permitido solo para el rol rrhh.' })
export class RrhhController {
  constructor(private readonly rrhh: RrhhService) {}

  @Get('constancia')
  @Auditable('constancia_rrhh_consultada')
  @ApiOperation({
    summary: 'Constancia mensual: conteos de dias registrados por codigo (sin colores, horas ni notas)',
  })
  @ApiQuery({ name: 'mes', example: '2026-10', description: 'AAAA-MM (hora de Lima)' })
  @ApiResponse({ status: 200, description: 'Conteos por participante.' })
  @ApiResponse({ status: 400, description: 'Mes invalido.' })
  obtenerConstancia(@Query('mes') mes: string): Promise<ConstanciaMensualDto> {
    return this.rrhh.obtenerConstancia(mes);
  }
}
