import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsOptional, IsString, IsUUID, Min } from 'class-validator';
import type { CrearRetenDto as CrearRetenContrato } from '@circadiano/contracts';

export class CrearRetenDto implements CrearRetenContrato {
  @ApiProperty({ example: '2026-10-25' })
  @IsString()
  @IsNotEmpty()
  fecha!: string;

  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @IsUUID()
  @IsNotEmpty()
  idUsuario!: string;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsInt()
  @Min(1)
  prioridad?: number;
}
