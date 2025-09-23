import { Module } from '@nestjs/common';
import { StartupService } from './startup.service';
import { StartupController } from './startup.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { ComumGuard } from 'src/auth/comum-auth.guard';
import { AvaliadorGuard } from 'src/auth/avaliador-auth.guard';
import { GestorGuard } from 'src/auth/gestor-auth.guard';
import { RolesOrGuard } from 'src/auth/rolesOrGuard.guard';

@Module({
  imports: [PrismaModule],
  controllers: [StartupController],
  providers: [
    StartupService,
    ComumGuard,
    AvaliadorGuard,
    GestorGuard,
    RolesOrGuard
  ],
  exports: [ComumGuard, AvaliadorGuard, GestorGuard, RolesOrGuard]
})
export class StartupModule {}
