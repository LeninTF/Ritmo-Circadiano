import { Module } from '@nestjs/common';
import { OperacionesController } from './operaciones.controller';
import { OperacionesService } from './operaciones.service';
import { UsuarioEliminadoOperacionesListener } from './usuario-eliminado.listener';
import { PrismaModule } from '../../prisma/prisma.module';
import { PlataformaModule } from '../plataforma/plataforma.module';
import { RutasModule } from './rutas/rutas.module';
import { SalidasModule } from './salidas/salidas.module';
import { RetenModule } from './reten/reten.module';

import { ReasignacionModule } from './reasignacion/reasignacion.module';

@Module({
  imports: [PrismaModule, PlataformaModule, RutasModule, SalidasModule, RetenModule, ReasignacionModule],
  controllers: [OperacionesController],
  providers: [OperacionesService, UsuarioEliminadoOperacionesListener],
  exports: [OperacionesService, RutasModule, SalidasModule, RetenModule, ReasignacionModule],
})
export class OperacionesModule {}




