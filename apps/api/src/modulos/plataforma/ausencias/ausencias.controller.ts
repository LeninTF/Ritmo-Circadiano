import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Post,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { AusenciaDto, UsuarioJwtPayload } from '@circadiano/contracts';
import { Auditable } from '../auditoria/auditable.decorator';
import { Roles } from '../auth/roles.decorator';
import { UsuarioActual } from '../auth/usuario-actual.decorator';
import { AusenciasService } from './ausencias.service';
import { CrearAusenciaDto } from './dto/crear-ausencia.dto';

@ApiTags('Administracion · Ausencias (T13)')
@ApiBearerAuth()
@Roles('administrador')
@Controller('admin/ausencias')
export class AusenciasController {
  constructor(private readonly ausencias: AusenciasService) {}

  @Get()
  @ApiOperation({ summary: 'Listar ausencias (solo codigo de participante, tipo y fechas)' })
  listar(): Promise<AusenciaDto[]> {
    return this.ausencias.listar();
  }

  @Post()
  @Auditable('ausencia_registrada')
  @ApiOperation({ summary: 'Registrar ausencia: tipo y rango de fechas, sin diagnostico' })
  crear(
    @Body() dto: CrearAusenciaDto,
    @UsuarioActual() usuario: UsuarioJwtPayload,
  ): Promise<AusenciaDto> {
    return this.ausencias.crear(dto, usuario.sub);
  }

  @Delete(':id')
  @HttpCode(204)
  @Auditable('ausencia_eliminada')
  @ApiOperation({ summary: 'Eliminar una ausencia' })
  eliminar(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return this.ausencias.eliminar(id);
  }
}
