/*
  Warnings:

  - Changed the type of `type` on the `Challenges` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "public"."TypePublication" AS ENUM ('PUBLICO', 'RESTRITO');

-- AlterTable
ALTER TABLE "public"."Challenges" DROP COLUMN "type",
ADD COLUMN     "type" "public"."TypePublication" NOT NULL;

-- DropEnum
DROP TYPE "public"."Type";
