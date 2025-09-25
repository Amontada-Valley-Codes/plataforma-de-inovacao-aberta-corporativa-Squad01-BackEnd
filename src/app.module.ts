import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { StartupModule } from './startup/startup.module';
import { ChallengeModule } from './challenge/challenge.module';
import { ChallengeController } from './challenge/challenge.controller';
import { CompaniesModule } from './companies/companies.module';
import { InvitationsController } from './invitations/invitations.controller';
import { InvitationsModule } from './invitations/invitations.module';

@Module({
  imports: [PrismaModule, AuthModule, ChallengeModule, CompaniesModule, StartupModule, InvitationsModule],
  controllers: [],
  providers: [],
})

export class AppModule {}
