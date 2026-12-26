-- DropIndex
DROP INDEX "Order_orderNumber_key";
-- AlterTable
ALTER TABLE "Vendor"
ADD COLUMN "lastOrderNumber" INTEGER NOT NULL DEFAULT 0;
-- CreateIndex
CREATE INDEX "Order_vendorId_orderNumber_idx" ON "Order"("vendorId", "orderNumber");
UPDATE "Vendor" v
SET "lastOrderNumber" = COALESCE(
        (
            SELECT MAX("orderNumber")
            FROM "Order" o
            WHERE o."vendorId" = v."id"
        ),
        0
    );