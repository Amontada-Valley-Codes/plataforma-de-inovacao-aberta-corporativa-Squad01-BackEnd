-- DropForeignKey
ALTER TABLE "public"."Challenges" DROP CONSTRAINT "Challenges_companyId_fkey";

-- AlterTable
ALTER TABLE "public"."Challenges" ALTER COLUMN "companyId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."Challenges" ADD CONSTRAINT "Challenges_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "public"."Companies"("id") ON DELETE SET NULL ON UPDATE CASCADE;
