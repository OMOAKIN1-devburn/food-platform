/*
  Warnings:

  - A unique constraint covering the columns `[authUserId]` on the table `Vendor` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Vendor" ADD COLUMN     "authUserId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Vendor_authUserId_key" ON "Vendor"("authUserId");
