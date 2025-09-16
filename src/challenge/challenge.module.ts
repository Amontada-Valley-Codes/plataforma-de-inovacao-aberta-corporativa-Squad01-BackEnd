import { Module } from "@nestjs/common";
import { PrismaModule } from "src/prisma/prisma.module";
import { ChallengeController } from "./challenge.controller";
import { ChallengeService } from "./challenge.service";

@Module({
    imports: [PrismaModule],
    providers: [ChallengeService],
    exports: [ChallengeService]
})

export class ChallengeModule {}