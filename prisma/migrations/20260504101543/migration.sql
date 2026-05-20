/*
  Warnings:

  - A unique constraint covering the columns `[addressId]` on the table `Shop` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Shop" ADD COLUMN     "addressId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Shop_addressId_key" ON "Shop"("addressId");

-- AddForeignKey
ALTER TABLE "Shop" ADD CONSTRAINT "Shop_addressId_fkey" FOREIGN KEY ("addressId") REFERENCES "AddressInfo"("id") ON DELETE SET NULL ON UPDATE CASCADE;
