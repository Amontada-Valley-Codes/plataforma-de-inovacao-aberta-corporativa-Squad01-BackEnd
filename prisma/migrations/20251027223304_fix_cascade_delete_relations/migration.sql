-- DropForeignKey
ALTER TABLE "public"."Connections" DROP CONSTRAINT "Connections_challengeId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Idea" DROP CONSTRAINT "Idea_challengeId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Poc" DROP CONSTRAINT "Poc_challengesId_fkey";

-- AddForeignKey
ALTER TABLE "public"."Idea" ADD CONSTRAINT "Idea_challengeId_fkey" FOREIGN KEY ("challengeId") REFERENCES "public"."Challenges"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Connections" ADD CONSTRAINT "Connections_challengeId_fkey" FOREIGN KEY ("challengeId") REFERENCES "public"."Challenges"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Poc" ADD CONSTRAINT "Poc_challengesId_fkey" FOREIGN KEY ("challengesId") REFERENCES "public"."Challenges"("id") ON DELETE CASCADE ON UPDATE CASCADE;
