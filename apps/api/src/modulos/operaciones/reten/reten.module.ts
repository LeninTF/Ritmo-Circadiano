import { Module } from '@nestjs/common';
import { RetenController } from './reten.controller';
import { RetenService } from './reten.service';
import { PrismaModule } from '../../../prisma/prisma.module';
import { PlataformaModule } from '../../plataforma/plataforma.module';

@Module({
  imports: [PrismaModule, PlataformaModule],
  controllers: [RetenController],
  providers: [RetenService],
  exports: [RetenService],
})
export class RetenModule {}
