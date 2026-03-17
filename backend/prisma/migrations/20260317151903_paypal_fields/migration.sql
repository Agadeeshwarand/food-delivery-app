-- AlterEnum
ALTER TYPE "PaymentMethod" ADD VALUE 'PAYPAL';

-- AlterTable
ALTER TABLE "Payment" ADD COLUMN     "paypalCaptureId" TEXT,
ADD COLUMN     "paypalOrderId" TEXT;
