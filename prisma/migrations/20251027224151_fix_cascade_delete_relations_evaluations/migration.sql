-- DropForeignKey
ALTER TABLE "public"."Evaluations" DROP CONSTRAINT "Evaluations_ideaId_fkey";

-- AddForeignKey
ALTER TABLE "public"."Evaluations" ADD CONSTRAINT "Evaluations_ideaId_fkey" FOREIGN KEY ("ideaId") REFERENCES "public"."Idea"("id") ON DELETE CASCADE ON UPDATE CASCADE;
