import { Module } from '@nestjs/common';
import { NotificacionesController } from './notificaciones.controller';
import { NotificacionesService } from './notificaciones.service';
import { RECORDATORIOS_APTITUD_PORT } from './recordatorios-aptitud.port';
import { RecordatoriosAptitudPrismaAdapter } from './recordatorios-aptitud.prisma-adapter';

@Module({
  controllers: [NotificacionesController],
  providers: [
    NotificacionesService,
    RecordatoriosAptitudPrismaAdapter,
    {
      provide: RECORDATORIOS_APTITUD_PORT,
      useExisting: RecordatoriosAptitudPrismaAdapter,
    },
  ],
  exports: [NotificacionesService],
})
export class NotificacionesModule {}
