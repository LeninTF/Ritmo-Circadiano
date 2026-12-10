import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty } from 'class-validator';
import type { ResolverReasignacionDto as ResolverReasignacionContrato } from '@circadiano/contracts';

export class ResolverReasignacionDto implements ResolverReasignacionContrato {
  @ApiProperty({ example: 'aprobar', enum: ['aprobar', 'rechazar'] })
  @IsEnum(['aprobar', 'rechazar'])
  @IsNotEmpty()
  accion!: 'aprobar' | 'rechazar';
}
