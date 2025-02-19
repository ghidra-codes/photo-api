-- phpMyAdmin SQL Dump
-- version 5.1.2
-- https://www.phpmyadmin.net/
--
-- Värd: localhost:3306
-- Tid vid skapande: 19 feb 2025 kl 14:48
-- Serverversion: 5.7.24
-- PHP-version: 8.3.1

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Databas: `fed24_photos`
--

-- --------------------------------------------------------

--
-- Tabellstruktur `album`
--

CREATE TABLE `album` (
  `id` int(10) UNSIGNED NOT NULL,
  `userId` int(10) UNSIGNED NOT NULL,
  `title` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumpning av Data i tabell `album`
--

INSERT INTO `album` (`id`, `userId`, `title`) VALUES
(1, 1, 'My Great Album'),
(2, 1, 'Cool Photos'),
(3, 2, 'Very Intresting Album'),
(4, 2, 'Great Photos');

-- --------------------------------------------------------

--
-- Tabellstruktur `photo`
--

CREATE TABLE `photo` (
  `id` int(10) UNSIGNED NOT NULL,
  `userId` int(10) UNSIGNED NOT NULL,
  `title` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `url` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `comment` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumpning av Data i tabell `photo`
--

INSERT INTO `photo` (`id`, `userId`, `title`, `url`, `comment`) VALUES
(1, 1, 'Crazy Sausage', 'https://unsplash.com/photos/black-and-tan-short-coat-small-dog-on-green-grass-field-during-daytime-2joVhR1OWSc', NULL),
(2, 1, 'Beautiful Mountain And Lake', 'https://unsplash.com/photos/landscape-photography-of-lake-and-mountain-73F4pKoUkM0', NULL),
(3, 1, 'The Dark Knight', 'https://unsplash.com/photos/batman-standing-under-steel-roof-meqVd5zwylI', 'I\'m Batman'),
(4, 1, 'Cat Trying To Hide', 'https://unsplash.com/photos/black-and-gray-cat-on-black-textile-0LwBfL4fP1g', 'He think\'s he\'s smart trying to hide there. I can clearly see you silly'),
(5, 1, 'Nice Beach', 'https://unsplash.com/photos/ocean-waves-crashing-on-shore-during-sunset-6_L0rex9Iik', NULL),
(6, 1, 'Painting', 'https://unsplash.com/photos/a-painting-of-people-in-a-boat-on-a-river-HEEvYhNzpEo', NULL),
(7, 1, 'Timon', 'https://unsplash.com/photos/brown-and-white-4-legged-animal-U0lLkv3Kb9U', NULL),
(8, 1, 'Scooter Life', 'https://unsplash.com/photos/man-riding-kick-scooter-with-fast-speed-o8koK0E-oRg', NULL),
(9, 2, 'Generic allergy medicine', 'https://unsplash.com/photos/equate-allergy-relief-tablets-100-tablets--aq8RtAjTeI', 'Now easy to swallow! 👌'),
(10, 2, 'Generic Houses', 'https://unsplash.com/photos/white-and-brown-houses-beside-body-of-water-during-daytime-ipUuGGUgR5A', NULL),
(11, 2, 'Generic Office Building', 'https://unsplash.com/photos/photo-of-building-top-under-gray-sky-PHgbWpst8UA', NULL),
(12, 2, 'Generic Happy Meal', 'https://unsplash.com/photos/a-plate-with-a-hamburger-and-french-fries-on-it-959u-fEZhfI', NULL),
(13, 2, 'Generic Cleaning Material', 'https://unsplash.com/photos/clear-spray-bottle-9gzU1mtTzWM', NULL),
(14, 2, 'Generic Brick Wall', 'https://unsplash.com/photos/brown-concrete-brick-t4DuoDHjxrQ', NULL),
(15, 2, 'Generic Battery Details', 'https://unsplash.com/photos/a-person-holding-an-iphone-in-their-hand-OXcf0MbbJg8', NULL);

-- --------------------------------------------------------

--
-- Tabellstruktur `user`
--

CREATE TABLE `user` (
  `id` int(10) UNSIGNED NOT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `first_name` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_name` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumpning av Data i tabell `user`
--

INSERT INTO `user` (`id`, `email`, `password`, `first_name`, `last_name`) VALUES
(1, 'email@adress.se', '$2b$10$fag5I3ahJeq7/lv1lZV8VOaXCnrTwA5AFPONo4oiLRxthtwQJxzf.', 'Alexander', 'Kallin'),
(2, 'generic@user.com', '$2b$10$f0BcoUvDBsX9spyfJeP.0.8BaaiH9c8kgVQBtQXKB35eJY2qoxjK6', 'John', 'Doe');

-- --------------------------------------------------------

--
-- Tabellstruktur `_albumphotos`
--

CREATE TABLE `_albumphotos` (
  `A` int(10) UNSIGNED NOT NULL,
  `B` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumpning av Data i tabell `_albumphotos`
--

INSERT INTO `_albumphotos` (`A`, `B`) VALUES
(1, 1),
(2, 2),
(1, 3),
(2, 3),
(1, 4),
(1, 7),
(2, 8),
(3, 9),
(3, 10),
(4, 12),
(3, 13),
(4, 13),
(4, 14);

-- --------------------------------------------------------

--
-- Tabellstruktur `_prisma_migrations`
--

CREATE TABLE `_prisma_migrations` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `checksum` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `finished_at` datetime(3) DEFAULT NULL,
  `migration_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `logs` text COLLATE utf8mb4_unicode_ci,
  `rolled_back_at` datetime(3) DEFAULT NULL,
  `started_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `applied_steps_count` int(10) UNSIGNED NOT NULL DEFAULT '0'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumpning av Data i tabell `_prisma_migrations`
--

INSERT INTO `_prisma_migrations` (`id`, `checksum`, `finished_at`, `migration_name`, `logs`, `rolled_back_at`, `started_at`, `applied_steps_count`) VALUES
('90c06d44-1cba-4733-8029-e51fc6b063f2', 'bdd64331e98d99e2d52f9eda5d13cbc484214c4ec95c8e13958f0f7c90a058e5', '2025-02-19 14:03:34.292', '20250219134008_new_migration_for_resolving_deploy_issues', NULL, NULL, '2025-02-19 14:03:33.880', 1);

--
-- Index för dumpade tabeller
--

--
-- Index för tabell `album`
--
ALTER TABLE `album`
  ADD PRIMARY KEY (`id`),
  ADD KEY `Album_userId_fkey` (`userId`);

--
-- Index för tabell `photo`
--
ALTER TABLE `photo`
  ADD PRIMARY KEY (`id`),
  ADD KEY `Photo_userId_fkey` (`userId`);

--
-- Index för tabell `user`
--
ALTER TABLE `user`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `User_email_key` (`email`);

--
-- Index för tabell `_albumphotos`
--
ALTER TABLE `_albumphotos`
  ADD UNIQUE KEY `_AlbumPhotos_AB_unique` (`A`,`B`),
  ADD KEY `_AlbumPhotos_B_index` (`B`);

--
-- Index för tabell `_prisma_migrations`
--
ALTER TABLE `_prisma_migrations`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT för dumpade tabeller
--

--
-- AUTO_INCREMENT för tabell `album`
--
ALTER TABLE `album`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT för tabell `photo`
--
ALTER TABLE `photo`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT för tabell `user`
--
ALTER TABLE `user`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Restriktioner för dumpade tabeller
--

--
-- Restriktioner för tabell `album`
--
ALTER TABLE `album`
  ADD CONSTRAINT `Album_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Restriktioner för tabell `photo`
--
ALTER TABLE `photo`
  ADD CONSTRAINT `Photo_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Restriktioner för tabell `_albumphotos`
--
ALTER TABLE `_albumphotos`
  ADD CONSTRAINT `_AlbumPhotos_A_fkey` FOREIGN KEY (`A`) REFERENCES `album` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `_AlbumPhotos_B_fkey` FOREIGN KEY (`B`) REFERENCES `photo` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
