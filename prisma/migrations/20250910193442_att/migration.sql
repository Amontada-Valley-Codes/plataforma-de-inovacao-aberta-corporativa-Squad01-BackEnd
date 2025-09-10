/*
  Warnings:

  - You are about to drop the column `description` on the `Idea` table. All the data in the column will be lost.
  - You are about to drop the column `stage` on the `Idea` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `Idea` table. All the data in the column will be lost.
  - Added the required column `rating` to the `Challenge` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `Challenge` table without a default value. This is not possible if the table is not empty.
  - Added the required column `comment` to the `Idea` table without a default value. This is not possible if the table is not empty.
  - Added the required column `vote` to the `Idea` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `Poc` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Challenge" ADD COLUMN     "rating" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "stage" "public"."FunnelStagel" NOT NULL DEFAULT 'GERACAO',
ADD COLUMN     "userId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "public"."Idea" DROP COLUMN "description",
DROP COLUMN "stage",
DROP COLUMN "title",
ADD COLUMN     "comment" TEXT NOT NULL,
ADD COLUMN     "vote" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "public"."Poc" ADD COLUMN     "userId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."Challenge" ADD CONSTRAINT "Challenge_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Poc" ADD CONSTRAINT "Poc_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
