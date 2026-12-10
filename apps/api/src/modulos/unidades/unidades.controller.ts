import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import type { Paginado, UnidadDto } from '@circadiano/contracts';
import { Auditable } from '../plataforma/auditoria/auditable.decorator';
import { Roles } from '../plataforma/auth/roles.decorator';
import { UnidadesService } from './unidades.service';
import { CrearUnidadDto } from './dto/crear-unidad.dto';
import { ActualizarUnidadDto } from './dto/actualizar-unidad.dto';

@ApiTags('Administración de Unidades (T10)')
@ApiBearerAuth()
@Roles('administrador')
@Controller('admin/unidades')
export class UnidadesController {
  constructor(private readonly unidadesService: UnidadesService) {}

  @Get()
  @ApiOperation({ summary: 'Listar unidades de transporte con paginación y filtro opcional' })
  @ApiQuery({ name: 'pagina', required: false, type: Number })
  @ApiQuery({ name: 'tamanoPagina', required: false, type: Number })
  @ApiQuery({ name: 'estado', required: false, enum: ['operativa', 'mantenimiento', 'fuera_de_servicio'] })
  listar(
    @Query('pagina', new DefaultValuePipe(1), ParseIntPipe) pagina: number,
    @Query('tamanoPagina', new DefaultValuePipe(50), ParseIntPipe) tamanoPagina: number,
    @Query('estado') estado?: string,
  ): Promise<Paginado<UnidadDto>> {
    return this.unidadesService.listar(Math.max(1, pagina), Math.min(100, Math.max(1, tamanoPagina)), estado);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener detalle de una unidad por ID' })
  obtenerPorId(@Param('id', ParseUUIDPipe) id: string): Promise<UnidadDto> {
    return this.unidadesService.obtenerPorId(id);
  }

  @Post()
  @Auditable('unidad_creada')
  @ApiOperation({ summary: 'Crear una nueva unidad de transporte' })
  crear(@Body() dto: CrearUnidadDto): Promise<UnidadDto> {
    return this.unidadesService.crear(dto);
  }

  @Put(':id')
  @Auditable('unidad_actualizada')
  @ApiOperation({ summary: 'Actualizar una unidad existente' })
  actualizar(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: ActualizarUnidadDto,
  ): Promise<UnidadDto> {
    return this.unidadesService.actualizar(id, dto);
  }

  @Patch(':id/desactivar')
  @Auditable('unidad_desactivada')
  @ApiOperation({ summary: 'Desactivar una unidad (cambiar estado a fuera_de_servicio)' })
  desactivar(@Param('id', ParseUUIDPipe) id: string): Promise<UnidadDto> {
    return this.unidadesService.desactivar(id);
  }
}
