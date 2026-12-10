import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsIn, IsUUID } from 'class-validator';
import {
  TIPOS_AUSENCIA,
  type CrearAusenciaDto as CrearAusenciaContrato,
  type TipoAusencia,
} from '@circadiano/contracts';

export class CrearAusenciaDto implements CrearAusenciaContrato {
  @ApiProperty({ format: 'uuid' })
  @IsUUID()
  idUsuario!: string;

  @ApiProperty({ enum: TIPOS_AUSENCIA })
  @IsIn(TIPOS_AUSENCIA)
  tipo!: TipoAusencia;

  @ApiProperty({ example: '2026-12-15' })
  @IsDateString({ strict: true })
  desde!: string;

  @ApiProperty({ example: '2026-12-20' })
  @IsDateString({ strict: true })
  hasta!: string;
}
