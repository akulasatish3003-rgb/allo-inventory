/*
  Warnings:

  - Added the required column `availableStock` to the `Inventory` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Inventory_productId_warehouseId_key";

-- AlterTable
ALTER TABLE "Inventory" ADD COLUMN     "availableStock" INTEGER NOT NULL,
ALTER COLUMN "reservedStock" DROP DEFAULT;
