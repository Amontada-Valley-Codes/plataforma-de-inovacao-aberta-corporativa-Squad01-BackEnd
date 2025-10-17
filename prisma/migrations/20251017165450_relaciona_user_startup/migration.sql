-- AlterTable
ALTER TABLE "public"."User" ADD COLUMN     "startupId" TEXT;

-- AddForeignKey
ALTER TABLE "public"."User" ADD CONSTRAINT "User_startupId_fkey" FOREIGN KEY ("startupId") REFERENCES "public"."Startup"("id") ON DELETE SET NULL ON UPDATE CASCADE;
