import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  Post,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import type { Paginado, SalidaDto, EstadoSalida } from '@circadiano/contracts';
import { Auditable, Roles } from '../../plataforma/auth';
import { SalidasService } from './salidas.service';
import { CrearSalidaDto } from './dto/crear-salida.dto';
import { AsignarSalidaDto } from './dto/asignar-salida.dto';

const GESTIONAN_SALIDAS = ['administrador', 'jefe_operaciones', 'despachador'] as const;

@ApiTags('Operaciones - Salidas')
@ApiBearerAuth()
@Controller('operaciones/salidas')
export class SalidasController {
  constructor(private readonly salidasService: SalidasService) {}

  @Get()
  @Roles(...GESTIONAN_SALIDAS, 'trabajador')
  @ApiOperation({ summary: 'Listar o consultar salidas programadas (T12)' })
  @ApiQuery({ name: 'pagina', required: false, type: Number })
  @ApiQuery({ name: 'tamanoPagina', required: false, type: Number })
  @ApiQuery({ name: 'estado', required: false, enum: ['programada', 'en_curso', 'completada', 'cancelada'] })
  @ApiQuery({ name: 'idRuta', required: false, type: String })
  @ApiQuery({ name: 'idUnidad', required: false, type: String })
  async listar(
    @Query('pagina', new DefaultValuePipe(1), ParseIntPipe) pagina: number,
    @Query('tamanoPagina', new DefaultValuePipe(50), ParseIntPipe) tamanoPagina: number,
    @Query('estado') estado?: EstadoSalida,
    @Query('idRuta') idRuta?: string,
    @Query('idUnidad') idUnidad?: string,
  ): Promise<Paginado<SalidaDto>> {
    return this.salidasService.listar(pagina, tamanoPagina, estado, idRuta, idUnidad);
  }

  @Get(':id')
  @Roles(...GESTIONAN_SALIDAS, 'trabajador')
  @ApiOperation({ summary: 'Obtener detalle de una salida por ID (T12)' })
  async obtenerPorId(@Param('id', ParseUUIDPipe) id: string): Promise<SalidaDto> {
    return this.salidasService.obtenerPorId(id);
  }

  @Post()
  @Roles(...GESTIONAN_SALIDAS)
  @Auditable('salida_creada')
  @ApiOperation({ summary: 'Programar una nueva salida (T12)' })
  async crear(@Body() dto: CrearSalidaDto): Promise<SalidaDto> {
    return this.salidasService.crear(dto);
  }

  @Post(':id/asignar')
  @Roles(...GESTIONAN_SALIDAS)
  @Auditable('salida_asignada')
  @ApiOperation({ summary: 'Asignar bus y conductores (piloto y copiloto) a una salida (T12)' })
  async asignar(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: AsignarSalidaDto,
  ): Promise<SalidaDto> {
    return this.salidasService.asignar(id, dto);
  }
}
