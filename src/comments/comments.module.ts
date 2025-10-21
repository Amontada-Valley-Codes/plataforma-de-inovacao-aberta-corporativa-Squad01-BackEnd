import { forwardRef, Module } from '@nestjs/common';
import { CommentsController } from './comments.controller';
import { CommentsService } from './comments.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { AuthModule } from 'src/auth/auth.module';
import { RolesOrGuard } from 'src/auth/rolesOrGuard.guard';

@Module({
  imports: [forwardRef(() => AuthModule)], 
  controllers: [CommentsController],
  providers: [CommentsService, PrismaService, RolesOrGuard],
})
export class CommentsModule {}
