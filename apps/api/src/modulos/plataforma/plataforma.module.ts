import { Module } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { AreasController } from './areas/areas.controller';
import { AreasService } from './areas/areas.service';
import { AusenciasController } from './ausencias/ausencias.controller';
import { AusenciasService } from './ausencias/ausencias.service';
import { AuditInterceptor } from './auditoria/audit.interceptor';
import { AuthModule } from './auth/auth.module';
import { DespachoController } from './despacho/despacho.controller';
import { DespachoService } from './despacho/despacho.service';
import { ExportacionController } from './exportacion/exportacion.controller';
import { ExportacionService } from './exportacion/exportacion.service';
import { ParametrosController } from './parametros/parametros.controller';
import { ParametrosService } from './parametros/parametros.service';
import { RrhhController } from './rrhh/rrhh.controller';
import { RrhhService } from './rrhh/rrhh.service';
import { ConsentimientoController } from './consentimiento/consentimiento.controller';
import { ConsentimientoVigenteGuard } from './consentimiento/consentimiento-vigente.guard';
import { ConsentimientoService } from './consentimiento/consentimiento.service';
import { CuentaController } from './usuarios/cuenta.controller';
import { UsuariosAdminController } from './usuarios/usuarios-admin.controller';
import { UsuariosService } from './usuarios/usuarios.service';
import { UnidadesModule } from '../unidades/unidades.module';

@Module({
  imports: [AuthModule, UnidadesModule],
  controllers: [
    AreasController,
    CuentaController,
    ConsentimientoController,
    UsuariosAdminController,
    ParametrosController,
    ExportacionController,
    AusenciasController,
    DespachoController,
    RrhhController,
  ],
  providers: [
    AreasService,
    UsuariosService,
    ParametrosService,
    ConsentimientoService,
    ConsentimientoVigenteGuard,
    ExportacionService,
    AusenciasService,
    DespachoService,
    RrhhService,
    { provide: APP_INTERCEPTOR, useClass: AuditInterceptor },
  ],
  exports: [
    AuthModule,
    ParametrosService,
    UsuariosService,
    DespachoService,
    UnidadesModule,
    ConsentimientoService,
    ConsentimientoVigenteGuard,
  ],

})
export class PlataformaModule {}


