import { Module } from '@nestjs/common';
import { StartupService } from './startup.service';
import { StartupController } from './startup.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { PrismaService } from 'src/prisma/prisma.service';
import { GestorGuard } from 'src/auth/gestor-auth.guard';
import { RolesOrGuard } from 'src/auth/rolesOrGuard.guard';
import { GuardsModule } from 'src/auth/guards.module';

@Module({
  imports: [PrismaModule, GuardsModule],
  controllers: [StartupController],
  providers: [StartupService, PrismaService],
})
export class StartupModule {}
