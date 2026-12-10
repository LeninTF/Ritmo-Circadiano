import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min } from 'class-validator';
import type { CrearUnidadDto as CrearUnidadContrato, EstadoUnidad } from '@circadiano/contracts';

const ESTADOS_UNIDAD: EstadoUnidad[] = ['operativa', 'mantenimiento', 'fuera_de_servicio'];

export class CrearUnidadDto implements CrearUnidadContrato {
  @ApiProperty({ example: 'BUS-01' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  codigo!: string;

  @ApiProperty({ example: 'ABC-123' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  placa!: string;

  @ApiProperty({ example: 40 })
  @IsInt()
  @Min(1)
  capacidad!: number;

  @ApiPropertyOptional({ enum: ESTADOS_UNIDAD, example: 'operativa' })
  @IsOptional()
  @IsEnum(ESTADOS_UNIDAD)
  estado?: EstadoUnidad;
}
