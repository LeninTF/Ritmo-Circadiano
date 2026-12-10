import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsUUID } from 'class-validator';
import type { AsignarSalidaDto as AsignarSalidaContrato } from '@circadiano/contracts';

export class AsignarSalidaDto implements AsignarSalidaContrato {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174002' })
  @IsUUID()
  @IsNotEmpty()
  idUsuarioPiloto!: string;

  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174003' })
  @IsUUID()
  @IsNotEmpty()
  idUsuarioCopiloto!: string;
}
