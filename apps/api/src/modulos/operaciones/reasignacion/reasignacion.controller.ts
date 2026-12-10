import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { ReasignacionDto } from '@circadiano/contracts';
import { Auditable, Roles, UsuarioActual } from '../../plataforma/auth';
import type { UsuarioJwtPayload } from '@circadiano/contracts';
import { ReasignacionService } from './reasignacion.service';
import { CrearReasignacionDto } from './dto/crear-reasignacion.dto';
import { ResolverReasignacionDto } from './dto/resolver-reasignacion.dto';

const ROLES_REASIGNACION = ['administrador', 'jefe_operaciones', 'despachador'] as const;

@ApiTags('Operaciones - Reasignaciones')
@ApiBearerAuth()
@Controller('operaciones/reasignaciones')
export class ReasignacionController {
  constructor(private readonly reasignacionService: ReasignacionService) {}

  @Get()
  @Roles(...ROLES_REASIGNACION)
  @ApiOperation({ summary: 'Listar solicitudes de reasignación (T24)' })
  async listar(): Promise<ReasignacionDto[]> {
    return this.reasignacionService.listar();
  }

  @Post()
  @Roles('despachador', 'administrador')
  @Auditable('reasignacion_propuesta')
  @ApiOperation({ summary: 'Proponer una reasignación de turno/salida (T24)' })
  async proponer(
    @Body() dto: CrearReasignacionDto,
    @UsuarioActual() user: UsuarioJwtPayload,
  ): Promise<ReasignacionDto> {
    return this.reasignacionService.proponer(dto, user.id);
  }

  @Post(':id/resolver')
  @Roles('jefe_operaciones', 'administrador')
  @Auditable('reasignacion_resuelta')
  @ApiOperation({ summary: 'Aprobar o rechazar propuesta de reasignación (T24)' })
  async resolver(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: ResolverReasignacionDto,
    @UsuarioActual() user: UsuarioJwtPayload,
  ): Promise<ReasignacionDto> {
    return this.reasignacionService.resolver(id, dto, user.id);
  }

  @Post(':id/escalar-reten')
  @Roles(...ROLES_REASIGNACION)
  @Auditable('reasignacion_por_reten')
  @ApiOperation({ summary: 'Escalar automáticamente al retén del día si venció el plazo X (T24)' })
  async escalarReten(@Param('id', ParseUUIDPipe) id: string): Promise<ReasignacionDto> {
    return this.reasignacionService.escalarReten(id);
  }
}
