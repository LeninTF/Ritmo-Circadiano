import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength, Min } from 'class-validator';
import type { CrearRutaDto as CrearRutaContrato } from '@circadiano/contracts';

export class CrearRutaDto implements CrearRutaContrato {
  @ApiPropertyOptional({ example: 'R-01' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  codigo?: string;

  @ApiProperty({ example: 'Lima' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  origen!: string;

  @ApiProperty({ example: 'Nasca' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  destino!: string;

  @ApiPropertyOptional({ example: 'Ica, Pisco' })
  @IsOptional()
  @IsString()
  paradas?: string;

  @ApiProperty({ example: 450.5 })
  @IsNumber()
  @Min(0.01)
  distanciaKm!: number;

  @ApiProperty({ example: 7.5 })
  @IsNumber()
  @Min(0.1)
  duracionEstimadaHoras!: number;

  @ApiPropertyOptional({ example: false })
  @IsOptional()
  @IsBoolean()
  esNocturno?: boolean;
}
