import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';
import type { CrearSalidaDto as CrearSalidaContrato, EstadoSalida } from '@circadiano/contracts';

export class CrearSalidaDto implements CrearSalidaContrato {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @IsUUID()
  @IsNotEmpty()
  idRuta!: string;

  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174001' })
  @IsUUID()
  @IsNotEmpty()
  idUnidad!: string;

  @ApiProperty({ example: '2026-10-25' })
  @IsString()
  @IsNotEmpty()
  fechaProgramada!: string;

  @ApiProperty({ example: '2026-10-25T08:00:00Z' })
  @IsString()
  @IsNotEmpty()
  inicioProgramado!: string;

  @ApiProperty({ example: '2026-10-25T16:00:00Z' })
  @IsString()
  @IsNotEmpty()
  finProgramado!: string;

  @ApiPropertyOptional({ example: 'programada', enum: ['programada', 'en_curso', 'completada', 'cancelada'] })
  @IsOptional()
  @IsEnum(['programada', 'en_curso', 'completada', 'cancelada'])
  estado?: EstadoSalida;
}
