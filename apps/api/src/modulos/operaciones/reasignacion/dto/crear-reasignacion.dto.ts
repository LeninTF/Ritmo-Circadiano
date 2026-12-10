import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsOptional, IsUUID } from 'class-validator';
import type { CrearReasignacionDto as CrearReasignacionContrato, RolConductorSalida } from '@circadiano/contracts';

export class CrearReasignacionDto implements CrearReasignacionContrato {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @IsUUID()
  @IsNotEmpty()
  idSalida!: string;

  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174001' })
  @IsUUID()
  @IsNotEmpty()
  idUsuarioSaliente!: string;

  @ApiProperty({ example: 'piloto', enum: ['piloto', 'copiloto'] })
  @IsEnum(['piloto', 'copiloto'])
  @IsNotEmpty()
  rol!: RolConductorSalida;

  @ApiPropertyOptional({ example: '123e4567-e89b-12d3-a456-426614174002' })
  @IsOptional()
  @IsUUID()
  idUsuarioPropuesto?: string;
}
