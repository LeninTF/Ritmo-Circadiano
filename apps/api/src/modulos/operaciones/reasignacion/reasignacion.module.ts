import { Module } from '@nestjs/common';
import { ReasignacionController } from './reasignacion.controller';
import { ReasignacionService } from './reasignacion.service';
import { PrismaModule } from '../../../prisma/prisma.module';
import { PlataformaModule } from '../../plataforma/plataforma.module';

@Module({
  imports: [PrismaModule, PlataformaModule],
  controllers: [ReasignacionController],
  providers: [ReasignacionService],
  exports: [ReasignacionService],
})
export class ReasignacionModule {}
