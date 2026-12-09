import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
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
import type { Paginado, RutaDto } from '@circadiano/contracts';
import { Auditable } from '../../plataforma/auditoria/auditable.decorator';
import { Roles } from '../../plataforma/auth/roles.decorator';
import { RutasService } from './rutas.service';
import { CrearRutaDto } from './dto/crear-ruta.dto';
import { ActualizarRutaDto } from './dto/actualizar-ruta.dto';

@ApiTags('Administración de Rutas (T11)')
@ApiBearerAuth()
@Roles('administrador', 'jefe_operaciones')
@Controller('admin/rutas')
export class RutasController {
  constructor(private readonly rutasService: RutasService) {}

  @Get()
  @ApiOperation({ summary: 'Listar rutas con paginación y filtro opcional por activa' })
  @ApiQuery({ name: 'pagina', required: false, type: Number })
  @ApiQuery({ name: 'tamanoPagina', required: false, type: Number })
  @ApiQuery({ name: 'activa', required: false, type: Boolean })
  listar(
    @Query('pagina', new DefaultValuePipe(1), ParseIntPipe) pagina: number,
    @Query('tamanoPagina', new DefaultValuePipe(50), ParseIntPipe) tamanoPagina: number,
    @Query('activa') activa?: string,
  ): Promise<Paginado<RutaDto>> {
    const activaBool = activa !== undefined ? activa === 'true' : undefined;
    return this.rutasService.listar(Math.max(1, pagina), Math.min(100, Math.max(1, tamanoPagina)), activaBool);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener detalle de una ruta por ID' })
  obtenerPorId(@Param('id', ParseUUIDPipe) id: string): Promise<RutaDto> {
    return this.rutasService.obtenerPorId(id);
  }

  @Post()
  @Auditable('ruta_creada')
  @ApiOperation({ summary: 'Crear una nueva ruta' })
  crear(@Body() dto: CrearRutaDto): Promise<RutaDto> {
    return this.rutasService.crear(dto);
  }

  @Put(':id')
  @Auditable('ruta_actualizada')
  @ApiOperation({ summary: 'Actualizar una ruta existente' })
  actualizar(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: ActualizarRutaDto,
  ): Promise<RutaDto> {
    return this.rutasService.actualizar(id, dto);
  }

  @Patch(':id/desactivar')
  @Auditable('ruta_desactivada')
  @ApiOperation({ summary: 'Desactivar una ruta' })
  desactivar(@Param('id', ParseUUIDPipe) id: string): Promise<RutaDto> {
    return this.rutasService.desactivar(id);
  }

  @Delete(':id')
  @Auditable('ruta_eliminada_o_desactivada')
  @ApiOperation({ summary: 'Eliminar ruta o desactivarla si tiene historial asociado' })
  eliminar(@Param('id', ParseUUIDPipe) id: string): Promise<{ mensaje: string; ruta?: RutaDto }> {
    return this.rutasService.eliminar(id);
  }
}
