import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsUUID, MaxLength } from 'class-validator';
import type { ProponerReasignacionDto as ProponerReasignacionContrato } from '@circadiano/contracts';

export class ProponerReasignacionApiDto implements ProponerReasignacionContrato {
  @ApiProperty({ description: 'ID del trabajador original (UUID)', format: 'uuid' })
  @IsUUID()
  idTrabajadorOriginal!: string;

  @ApiProperty({ description: 'ID del trabajador de reten propuesto (UUID)', format: 'uuid' })
  @IsUUID()
  idTrabajadorReten!: string;

  @ApiProperty({ description: 'ID del turno afectado (UUID)', format: 'uuid' })
  @IsUUID()
  idTurno!: string;

  @ApiProperty({
    description: 'Motivo operativo de la reasignacion (RN12 / SC-07, sin datos clinicos)',
    example: 'Cobertura operativa por semaforo rojo (RN12)',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(250)
  motivo!: string;
}
