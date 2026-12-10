import { PlataformaModule } from '../plataforma/plataforma.module';
import { Module } from '@nestjs/common';
import { OperacionesModule } from '../operaciones/operaciones.module';
import { AptitudController } from './aptitud.controller';
import { AptitudService } from './aptitud.service';
import { AptitudSyncHandler } from './aptitud-sync.handler';

@Module({
  imports: [OperacionesModule, PlataformaModule],
  controllers: [AptitudController],
  providers: [AptitudService, AptitudSyncHandler],
  exports: [AptitudSyncHandler],
})
export class AptitudModule {}
