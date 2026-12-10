import { Module } from '@nestjs/common';
import { CafeinaModule } from '../cafeina/cafeina.module';
import { OperacionesModule } from '../operaciones/operaciones.module';
import { PlataformaModule } from '../plataforma/plataforma.module';
import { PrismaModule } from '../../prisma/prisma.module';
import { CircadianoController } from './circadiano.controller';
import { CronotipoService } from './cronotipo.service';
import { PlanesService } from './planes.service';
import { CircadianoService } from './services/circadiano.service';
import { TurnoAsignadoListener } from './turno-asignado.listener';
import { UbicacionService } from './ubicacion.service';
import { UsuarioEliminadoCircadianoListener } from './usuario-eliminado.listener';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { OnTurnoAsignadoHandler } from './listeners/on-turno-asignado.handler';

@Module({
  imports: [OperacionesModule, CafeinaModule, PlataformaModule, PrismaModule, EventEmitterModule],
  controllers: [CircadianoController],
  providers: [
    PlanesService,
    UbicacionService,
    CronotipoService,
    CircadianoService,
    TurnoAsignadoListener,
    UsuarioEliminadoCircadianoListener,
    OnTurnoAsignadoHandler,
  ],
  exports: [PlanesService, CircadianoService],
})
export class CircadianoModule {}

