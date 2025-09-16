import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { ChallengeModule } from './challenge/challenge.module';
import { ChallengeController } from './challenge/challenge.controller';

@Module({
  imports: [PrismaModule, AuthModule, ChallengeModule],
  controllers: [ChallengeController],
  providers: [],
})
export class AppModule {}
