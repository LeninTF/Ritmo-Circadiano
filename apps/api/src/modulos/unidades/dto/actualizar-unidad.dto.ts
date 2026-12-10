import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsInt, IsOptional, IsString, MaxLength, Min } from 'class-validator';
import type { ActualizarUnidadDto as ActualizarUnidadContrato, EstadoUnidad } from '@circadiano/contracts';

const ESTADOS_UNIDAD: EstadoUnidad[] = ['operativa', 'mantenimiento', 'fuera_de_servicio'];

export class ActualizarUnidadDto implements ActualizarUnidadContrato {
  @ApiPropertyOptional({ example: 'BUS-01' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  codigo?: string;

  @ApiPropertyOptional({ example: 'ABC-123' })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  placa?: string;

  @ApiPropertyOptional({ example: 40 })
  @IsOptional()
  @IsInt()
  @Min(1)
  capacidad?: number;

  @ApiPropertyOptional({ enum: ESTADOS_UNIDAD, example: 'operativa' })
  @IsOptional()
  @IsEnum(ESTADOS_UNIDAD)
  estado?: EstadoUnidad;
}
