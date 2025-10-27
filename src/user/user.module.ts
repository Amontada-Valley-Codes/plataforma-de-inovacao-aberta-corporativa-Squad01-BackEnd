import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { GuardsModule } from 'src/auth/guards.module';
import { CloudinaryService } from 'src/auth/cloudinary.service';

@Module({
  imports: [GuardsModule],
  controllers: [UserController],
  providers: [UserService, PrismaService, CloudinaryService]
})
export class UserModule {}
