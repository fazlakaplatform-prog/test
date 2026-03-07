-- AlterTable
ALTER TABLE "ProductVariant" ADD COLUMN     "image" TEXT;

-- CreateTable
CREATE TABLE "ProductHeroSlide" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "mediaUrl" TEXT NOT NULL,
    "mediaType" TEXT NOT NULL,
    "title" TEXT,
    "subtitle" TEXT,
    "order" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "ProductHeroSlide_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GlobalProductHero" (
    "id" TEXT NOT NULL,
    "mediaUrl" TEXT NOT NULL,
    "mediaType" TEXT NOT NULL,
    "title" TEXT,
    "subtitle" TEXT,
    "order" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "GlobalProductHero_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ProductHeroSlide_productId_idx" ON "ProductHeroSlide"("productId");

-- AddForeignKey
ALTER TABLE "ProductHeroSlide" ADD CONSTRAINT "ProductHeroSlide_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;
