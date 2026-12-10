import { Module } from '@nestjs/common';
import { NotificacionesController } from './notificaciones.controller';
import { NotificacionesService } from './notificaciones.service';
import { COBERTURA_SALIDAS_PORT, CoberturaSalidasNoDisponibleAdapter } from './cobertura-salidas.port';
import { RECORDATORIOS_APTITUD_PORT } from './recordatorios-aptitud.port';
import { RecordatoriosAptitudPrismaAdapter } from './recordatorios-aptitud.prisma-adapter';
import { RELEVO_CONDUCCION_PORT, RelevoConduccionNoDisponibleAdapter } from './relevo-conduccion.port';

@Module({
  controllers: [NotificacionesController],
  providers: [
    NotificacionesService,
    CoberturaSalidasNoDisponibleAdapter,
    { provide: COBERTURA_SALIDAS_PORT, useExisting: CoberturaSalidasNoDisponibleAdapter },
    RecordatoriosAptitudPrismaAdapter,
    {
      provide: RECORDATORIOS_APTITUD_PORT,
      useExisting: RecordatoriosAptitudPrismaAdapter,
    },
    RelevoConduccionNoDisponibleAdapter,
    {
      provide: RELEVO_CONDUCCION_PORT,
      useExisting: RelevoConduccionNoDisponibleAdapter,
    },
  ],
  exports: [NotificacionesService],
})
export class NotificacionesModule {}
