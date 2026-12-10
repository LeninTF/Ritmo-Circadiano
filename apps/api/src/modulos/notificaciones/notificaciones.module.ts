import { Module } from '@nestjs/common';
import { NotificacionesController } from './notificaciones.controller';
import { NotificacionesService } from './notificaciones.service';
import { COBERTURA_SALIDAS_PORT, CoberturaSalidasNoDisponibleAdapter } from './cobertura-salidas.port';

@Module({
  controllers: [NotificacionesController],
  providers: [
    NotificacionesService,
    CoberturaSalidasNoDisponibleAdapter,
    { provide: COBERTURA_SALIDAS_PORT, useExisting: CoberturaSalidasNoDisponibleAdapter },
  ],
  exports: [NotificacionesService],
})
export class NotificacionesModule {}
