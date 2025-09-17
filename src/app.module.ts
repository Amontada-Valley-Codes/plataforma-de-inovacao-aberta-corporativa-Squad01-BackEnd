import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { StartupModule } from './startup/startup.module';

@Module({
  imports: [PrismaModule, AuthModule, StartupModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
