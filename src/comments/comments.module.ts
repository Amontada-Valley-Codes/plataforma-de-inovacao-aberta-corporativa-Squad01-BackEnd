import { forwardRef, Module } from '@nestjs/common';
import { CommentsController } from './comments.controller';
import { CommentsService } from './comments.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { AuthModule } from 'src/auth/auth.module';
import { RolesOrGuard } from 'src/auth/rolesOrGuard.guard';
import { ComumGuard } from "src/auth/comum-auth.guard";
import { AvaliadorGuard } from "src/auth/avaliador-auth.guard";
import { AdminGuard } from "src/auth/admin.guard";
import { GestorGuard } from "src/auth/gestor-auth.guard";
import { StartupGuard } from "src/auth/startup-auth.guard";

@Module({
  imports: [forwardRef(() => AuthModule)], 
  controllers: [CommentsController],
  providers: [CommentsService, PrismaService, RolesOrGuard, ComumGuard, AvaliadorGuard, AdminGuard, GestorGuard, StartupGuard],
})
export class CommentsModule {}
