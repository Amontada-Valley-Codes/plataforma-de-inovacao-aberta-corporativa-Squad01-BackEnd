/*
  Warnings:

  - The values [USUARIO] on the enum `Role` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `comment` on the `Idea` table. All the data in the column will be lost.
  - You are about to drop the column `userId` on the `Idea` table. All the data in the column will be lost.
  - You are about to drop the column `vote` on the `Idea` table. All the data in the column will be lost.
  - You are about to drop the column `corpId` on the `Startup` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `Startup` table. All the data in the column will be lost.
  - You are about to drop the column `maturity` on the `Startup` table. All the data in the column will be lost.
  - You are about to drop the column `problems` on the `Startup` table. All the data in the column will be lost.
  - You are about to drop the column `technologies` on the `Startup` table. All the data in the column will be lost.
  - You are about to drop the column `corpId` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `User` table. All the data in the column will be lost.
  - You are about to drop the `Challenge` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Corp` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Poc` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `authorId` to the `Idea` table without a default value. This is not possible if the table is not empty.
  - Added the required column `companyId` to the `Idea` table without a default value. This is not possible if the table is not empty.
  - Added the required column `description` to the `Idea` table without a default value. This is not possible if the table is not empty.
  - Added the required column `priority` to the `Idea` table without a default value. This is not possible if the table is not empty.
  - Added the required column `stage` to the `Idea` table without a default value. This is not possible if the table is not empty.
  - Added the required column `title` to the `Idea` table without a default value. This is not possible if the table is not empty.
  - Added the required column `votes` to the `Idea` table without a default value. This is not possible if the table is not empty.
  - Added the required column `problem` to the `Startup` table without a default value. This is not possible if the table is not empty.
  - Added the required column `stage` to the `Startup` table without a default value. This is not possible if the table is not empty.
  - Added the required column `technology` to the `Startup` table without a default value. This is not possible if the table is not empty.
  - Added the required column `avatar` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `companyId` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "public"."Type" AS ENUM ('PUBLICO', 'RESTRITO');

-- CreateEnum
CREATE TYPE "public"."Status" AS ENUM ('ATIVO', 'INATIVO', 'PENDENTE');

-- CreateEnum
CREATE TYPE "public"."Stage" AS ENUM ('GERACAO', 'PRE_TRIAGEM', 'IDEACAO', 'TRIAGEM_DETALHADA', 'EXPERIMENTACAO');

-- CreateEnum
CREATE TYPE "public"."Priority" AS ENUM ('ALTA', 'MEDIA', 'BAIXA');

-- CreateEnum
CREATE TYPE "public"."StageStartup" AS ENUM ('IDEACAO', 'OPERACAO', 'TRACAO', 'ESCALA');

-- CreateEnum
CREATE TYPE "public"."StatusConnectios" AS ENUM ('INTERESSE', 'PENDENTE', 'NAO_INTERESSE');

-- AlterEnum
BEGIN;
CREATE TYPE "public"."Role_new" AS ENUM ('ADMIN', 'COMUM', 'AVALIADOR', 'GESTOR');
ALTER TABLE "public"."User" ALTER COLUMN "role" TYPE "public"."Role_new" USING ("role"::text::"public"."Role_new");
ALTER TYPE "public"."Role" RENAME TO "Role_old";
ALTER TYPE "public"."Role_new" RENAME TO "Role";
DROP TYPE "public"."Role_old";
COMMIT;

-- DropForeignKey
ALTER TABLE "public"."Challenge" DROP CONSTRAINT "Challenge_corpId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Challenge" DROP CONSTRAINT "Challenge_userId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Idea" DROP CONSTRAINT "Idea_challengeId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Idea" DROP CONSTRAINT "Idea_userId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Poc" DROP CONSTRAINT "Poc_challengeId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Poc" DROP CONSTRAINT "Poc_startupId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Poc" DROP CONSTRAINT "Poc_userId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Startup" DROP CONSTRAINT "Startup_corpId_fkey";

-- DropForeignKey
ALTER TABLE "public"."User" DROP CONSTRAINT "User_corpId_fkey";

-- AlterTable
ALTER TABLE "public"."Idea" DROP COLUMN "comment",
DROP COLUMN "userId",
DROP COLUMN "vote",
ADD COLUMN     "authorId" TEXT NOT NULL,
ADD COLUMN     "companyId" TEXT NOT NULL,
ADD COLUMN     "description" TEXT NOT NULL,
ADD COLUMN     "priority" "public"."Priority" NOT NULL,
ADD COLUMN     "stage" "public"."Stage" NOT NULL,
ADD COLUMN     "title" TEXT NOT NULL,
ADD COLUMN     "votes" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "public"."Startup" DROP COLUMN "corpId",
DROP COLUMN "createdAt",
DROP COLUMN "maturity",
DROP COLUMN "problems",
DROP COLUMN "technologies",
ADD COLUMN     "problem" TEXT NOT NULL,
ADD COLUMN     "stage" "public"."StageStartup" NOT NULL,
ADD COLUMN     "technology" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "public"."User" DROP COLUMN "corpId",
DROP COLUMN "createdAt",
DROP COLUMN "updatedAt",
ADD COLUMN     "avatar" TEXT NOT NULL,
ADD COLUMN     "companyId" TEXT NOT NULL;

-- DropTable
DROP TABLE "public"."Challenge";

-- DropTable
DROP TABLE "public"."Corp";

-- DropTable
DROP TABLE "public"."Poc";

-- DropEnum
DROP TYPE "public"."FunnelStagel";

-- DropEnum
DROP TYPE "public"."Maturity";

-- CreateTable
CREATE TABLE "public"."Companies" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Companies_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Challenges" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "area" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "type" "public"."Type" NOT NULL,
    "companyId" TEXT NOT NULL,
    "status" "public"."Status" NOT NULL,

    CONSTRAINT "Challenges_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Comments" (
    "id" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "timeStamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "authorId" TEXT NOT NULL,
    "ideaId" TEXT NOT NULL,
    "evaluationsId" TEXT NOT NULL,

    CONSTRAINT "Comments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Evaluations" (
    "id" TEXT NOT NULL,
    "stage" "public"."Stage" NOT NULL DEFAULT 'PRE_TRIAGEM',
    "ideaId" TEXT NOT NULL,
    "evaluatorId" TEXT NOT NULL,

    CONSTRAINT "Evaluations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ModelCriteria" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "value" BOOLEAN NOT NULL,
    "evaluationsId" TEXT NOT NULL,

    CONSTRAINT "ModelCriteria_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Connections" (
    "id" TEXT NOT NULL,
    "status" "public"."StatusConnectios" NOT NULL,
    "challengeId" TEXT NOT NULL,
    "startupId" TEXT NOT NULL,
    "companyId" TEXT NOT NULL,

    CONSTRAINT "Connections_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."History" (
    "id" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "action" TEXT NOT NULL,
    "connectionsId" TEXT NOT NULL,

    CONSTRAINT "History_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Companies_name_key" ON "public"."Companies"("name");

-- AddForeignKey
ALTER TABLE "public"."User" ADD CONSTRAINT "User_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "public"."Companies"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Challenges" ADD CONSTRAINT "Challenges_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "public"."Companies"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Idea" ADD CONSTRAINT "Idea_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Idea" ADD CONSTRAINT "Idea_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "public"."Companies"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Idea" ADD CONSTRAINT "Idea_challengeId_fkey" FOREIGN KEY ("challengeId") REFERENCES "public"."Challenges"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Comments" ADD CONSTRAINT "Comments_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Comments" ADD CONSTRAINT "Comments_ideaId_fkey" FOREIGN KEY ("ideaId") REFERENCES "public"."Idea"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Comments" ADD CONSTRAINT "Comments_evaluationsId_fkey" FOREIGN KEY ("evaluationsId") REFERENCES "public"."Evaluations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Evaluations" ADD CONSTRAINT "Evaluations_ideaId_fkey" FOREIGN KEY ("ideaId") REFERENCES "public"."Idea"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Evaluations" ADD CONSTRAINT "Evaluations_evaluatorId_fkey" FOREIGN KEY ("evaluatorId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ModelCriteria" ADD CONSTRAINT "ModelCriteria_evaluationsId_fkey" FOREIGN KEY ("evaluationsId") REFERENCES "public"."Evaluations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Connections" ADD CONSTRAINT "Connections_challengeId_fkey" FOREIGN KEY ("challengeId") REFERENCES "public"."Challenges"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Connections" ADD CONSTRAINT "Connections_startupId_fkey" FOREIGN KEY ("startupId") REFERENCES "public"."Startup"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Connections" ADD CONSTRAINT "Connections_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "public"."Companies"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."History" ADD CONSTRAINT "History_connectionsId_fkey" FOREIGN KEY ("connectionsId") REFERENCES "public"."Connections"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
