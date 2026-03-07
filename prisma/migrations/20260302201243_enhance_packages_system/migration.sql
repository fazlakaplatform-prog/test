-- AlterTable
ALTER TABLE "PackageVariant" ADD COLUMN     "color" TEXT,
ADD COLUMN     "image" TEXT,
ADD COLUMN     "size" TEXT,
ADD COLUMN     "woodType" TEXT;

-- CreateTable
CREATE TABLE "PackageHeroSlide" (
    "id" TEXT NOT NULL,
    "packageId" TEXT NOT NULL,
    "mediaUrl" TEXT NOT NULL,
    "mediaType" TEXT NOT NULL,
    "title" TEXT,
    "subtitle" TEXT,
    "order" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "PackageHeroSlide_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GlobalPackageHero" (
    "id" TEXT NOT NULL,
    "mediaUrl" TEXT NOT NULL,
    "mediaType" TEXT NOT NULL,
    "title" TEXT,
    "subtitle" TEXT,
    "order" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "GlobalPackageHero_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "PackageHeroSlide_packageId_idx" ON "PackageHeroSlide"("packageId");

-- AddForeignKey
ALTER TABLE "PackageHeroSlide" ADD CONSTRAINT "PackageHeroSlide_packageId_fkey" FOREIGN KEY ("packageId") REFERENCES "Package"("id") ON DELETE CASCADE ON UPDATE CASCADE;
