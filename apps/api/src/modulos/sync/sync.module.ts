import { PlataformaModule } from '../plataforma/plataforma.module';
import { Module } from '@nestjs/common';
import { CafeinaModule } from '../cafeina/cafeina.module';
import { IngestaSyncHandler } from '../cafeina/ingesta-sync.handler';
import { DiarioSyncHandler } from '../trabajador/diario-sync.handler';
import { AptitudSyncHandler } from '../aptitud/aptitud-sync.handler';
import { AptitudModule } from '../aptitud/aptitud.module';
import { TrabajadorModule } from '../trabajador/trabajador.module';
import { SyncController } from './sync.controller';
import { SyncHandlerRegistry } from './sync-handler.registry';
import { SyncOrchestratorService } from './sync-orchestrator.service';

/** POST /sync/lote (RNF03). Cada operacion nueva: importar su modulo y agregar su handler al registro. */
@Module({
  imports: [TrabajadorModule, CafeinaModule, AptitudModule, PlataformaModule],
  controllers: [SyncController],
  providers: [
    SyncOrchestratorService,
    {
      provide: SyncHandlerRegistry,
      useFactory: (diario: DiarioSyncHandler, ingesta: IngestaSyncHandler, aptitud: AptitudSyncHandler) =>
        new SyncHandlerRegistry([diario, ingesta, aptitud]),
      inject: [DiarioSyncHandler, IngestaSyncHandler, AptitudSyncHandler],
    },
  ],
})
export class SyncModule {}
