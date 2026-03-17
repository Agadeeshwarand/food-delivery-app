/*
  Warnings:

  - You are about to drop the column `totalAmount` on the `Order` table. All the data in the column will be lost.
  - Added the required column `deliveryAddress` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `deliveryCity` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `deliveryName` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `deliveryPhone` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `deliveryPincode` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `grandTotal` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `subtotalAmount` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nameSnapshot` to the `OrderItem` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Order" DROP COLUMN "totalAmount",
ADD COLUMN     "deliveryAddress" TEXT NOT NULL,
ADD COLUMN     "deliveryCity" TEXT NOT NULL,
ADD COLUMN     "deliveryFee" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "deliveryLandmark" TEXT,
ADD COLUMN     "deliveryName" TEXT NOT NULL,
ADD COLUMN     "deliveryPhone" TEXT NOT NULL,
ADD COLUMN     "deliveryPincode" TEXT NOT NULL,
ADD COLUMN     "grandTotal" INTEGER NOT NULL,
ADD COLUMN     "subtotalAmount" INTEGER NOT NULL,
ADD COLUMN     "taxes" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "OrderItem" ADD COLUMN     "imageSnapshot" TEXT,
ADD COLUMN     "nameSnapshot" TEXT NOT NULL;
