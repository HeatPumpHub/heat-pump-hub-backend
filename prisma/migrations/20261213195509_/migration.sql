/*
  Warnings:

  - The values [BUFFER_VESSEL] on the enum `ItemCategory` will be removed. If these variants are still used in the database, this will fail.
  - You are about to alter the column `manualCalculatedPower` on the `building_assessments` table. The data in that column could be lost. The data in that column will be cast from `DoublePrecision` to `Decimal(10,2)`.
  - You are about to drop the column `price` on the `offers` table. All the data in the column will be lost.
  - Added the required column `basePrice` to the `offers` table without a default value. This is not possible if the table is not empty.
  - Added the required column `totalPrice` to the `offers` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "ItemCategory_new" AS ENUM ('OUTDOOR_UNIT', 'INDOOR_UNIT', 'HYDROBOX', 'CONTROLLER', 'HOT_WATER_CYLINDER', 'BUFFER_TANK', 'CIRCULATION_PUMP', 'ACCESSORY');
ALTER TABLE "items" ALTER COLUMN "category" TYPE "ItemCategory_new" USING ("category"::text::"ItemCategory_new");
ALTER TYPE "ItemCategory" RENAME TO "ItemCategory_old";
ALTER TYPE "ItemCategory_new" RENAME TO "ItemCategory";
DROP TYPE "ItemCategory_old";
COMMIT;

-- AlterTable
ALTER TABLE "building_assessments" ALTER COLUMN "manualCalculatedPower" SET DATA TYPE DECIMAL(10,2),
ALTER COLUMN "manualCalculatedDHWVolume" DROP NOT NULL;

-- AlterTable
ALTER TABLE "offers" DROP COLUMN "price",
ADD COLUMN     "basePrice" DECIMAL(10,2) NOT NULL,
ADD COLUMN     "totalPrice" DECIMAL(10,2) NOT NULL;

-- CreateTable
CREATE TABLE "sessions" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "valid" BOOLEAN NOT NULL DEFAULT true,
    "userAgent" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "sessions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "sessions_userId_idx" ON "sessions"("userId");

-- AddForeignKey
ALTER TABLE "sessions" ADD CONSTRAINT "sessions_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
