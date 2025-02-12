/*
  Warnings:

  - You are about to drop the `phototoalbum` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `phototoalbum` DROP FOREIGN KEY `PhotoToAlbum_albumId_fkey`;

-- DropForeignKey
ALTER TABLE `phototoalbum` DROP FOREIGN KEY `PhotoToAlbum_photoId_fkey`;

-- DropTable
DROP TABLE `phototoalbum`;

-- CreateTable
CREATE TABLE `_AlbumPhotos` (
    `A` INTEGER UNSIGNED NOT NULL,
    `B` INTEGER UNSIGNED NOT NULL,

    UNIQUE INDEX `_AlbumPhotos_AB_unique`(`A`, `B`),
    INDEX `_AlbumPhotos_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `_AlbumPhotos` ADD CONSTRAINT `_AlbumPhotos_A_fkey` FOREIGN KEY (`A`) REFERENCES `Album`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_AlbumPhotos` ADD CONSTRAINT `_AlbumPhotos_B_fkey` FOREIGN KEY (`B`) REFERENCES `Photo`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
