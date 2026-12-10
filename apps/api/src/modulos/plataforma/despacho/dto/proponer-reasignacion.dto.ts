import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsUUID } from 'class-validator';
import {
  MOTIVO_REASIGNACION_GENERICO,
  type MotivoReasignacion,
  type ProponerReasignacionDto as ProponerReasignacionContrato,
} from '@circadiano/contracts';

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
    description: 'Motivo generico (PROPUESTO · D-07). Sin texto libre ni datos de salud.',
    enum: [MOTIVO_REASIGNACION_GENERICO],
    example: MOTIVO_REASIGNACION_GENERICO,
  })
  @IsIn([MOTIVO_REASIGNACION_GENERICO])
  motivo!: MotivoReasignacion;
}
