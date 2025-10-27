-- DropForeignKey
ALTER TABLE "public"."ModelCriteria" DROP CONSTRAINT "ModelCriteria_evaluationsId_fkey";

-- AddForeignKey
ALTER TABLE "public"."ModelCriteria" ADD CONSTRAINT "ModelCriteria_evaluationsId_fkey" FOREIGN KEY ("evaluationsId") REFERENCES "public"."Evaluations"("id") ON DELETE CASCADE ON UPDATE CASCADE;
