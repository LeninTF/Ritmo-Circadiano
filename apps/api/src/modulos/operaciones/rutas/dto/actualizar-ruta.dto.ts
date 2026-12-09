import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsNumber, IsOptional, IsString, MaxLength, Min } from 'class-validator';
import type { ActualizarRutaDto as ActualizarRutaContrato } from '@circadiano/contracts';

export class ActualizarRutaDto implements ActualizarRutaContrato {
  @ApiPropertyOptional({ example: 'R-01' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  codigo?: string;

  @ApiPropertyOptional({ example: 'Lima' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  origen?: string;

  @ApiPropertyOptional({ example: 'Nasca' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  destino?: string;

  @ApiPropertyOptional({ example: 'Ica, Pisco' })
  @IsOptional()
  @IsString()
  paradas?: string;

  @ApiPropertyOptional({ example: 450.5 })
  @IsOptional()
  @IsNumber()
  @Min(0.01)
  distanciaKm?: number;

  @ApiPropertyOptional({ example: 7.5 })
  @IsOptional()
  @IsNumber()
  @Min(0.1)
  duracionEstimadaHoras?: number;

  @ApiPropertyOptional({ example: false })
  @IsOptional()
  @IsBoolean()
  esNocturno?: boolean;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  activa?: boolean;
}
