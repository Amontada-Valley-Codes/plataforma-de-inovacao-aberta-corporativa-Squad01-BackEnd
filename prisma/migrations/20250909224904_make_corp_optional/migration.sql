-- DropForeignKey
ALTER TABLE "public"."User" DROP CONSTRAINT "User_corpId_fkey";

-- AlterTable
ALTER TABLE "public"."User" ALTER COLUMN "corpId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."User" ADD CONSTRAINT "User_corpId_fkey" FOREIGN KEY ("corpId") REFERENCES "public"."Corp"("id") ON DELETE SET NULL ON UPDATE CASCADE;
