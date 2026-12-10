import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import type { RetenDto } from '@circadiano/contracts';
import { Auditable, Roles } from '../../plataforma/auth';
import { RetenService } from './reten.service';
import { CrearRetenDto } from './dto/crear-reten.dto';

const GESTIONAN_RETEN = ['administrador', 'jefe_operaciones'] as const;

@ApiTags('Operaciones - Retén')
@ApiBearerAuth()
@Controller('operaciones/reten')
export class RetenController {
  constructor(private readonly retenService: RetenService) {}

  @Get()
  @Roles(...GESTIONAN_RETEN, 'despachador')
  @ApiOperation({ summary: 'Consultar conductores de retén por fecha (T23)' })
  @ApiQuery({ name: 'fecha', required: true, type: String, example: '2026-10-25' })
  async listarPorFecha(@Query('fecha') fecha: string): Promise<RetenDto[]> {
    return this.retenService.listarPorFecha(fecha);
  }

  @Post()
  @Roles(...GESTIONAN_RETEN)
  @Auditable('reten_asignado')
  @ApiOperation({ summary: 'Asignar conductor a la lista de retén diario (T23)' })
  async asignar(@Body() dto: CrearRetenDto): Promise<RetenDto> {
    return this.retenService.asignar(dto);
  }

  @Delete(':id')
  @Roles(...GESTIONAN_RETEN)
  @Auditable('reten_eliminado')
  @ApiOperation({ summary: 'Eliminar asignación de retén por ID (T23)' })
  async eliminar(@Param('id', ParseUUIDPipe) id: string): Promise<{ mensaje: string }> {
    return this.retenService.eliminar(id);
  }
}
