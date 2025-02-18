-- phpMyAdmin SQL Dump
-- version 5.1.2
-- https://www.phpmyadmin.net/
--
-- Värd: localhost:3306
-- Tid vid skapande: 18 feb 2025 kl 16:46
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
(5, 9),
(5, 10),
(9, 10),
(9, 11),
(9, 12),
(7, 16),
(7, 19),
(8, 19),
(7, 20),
(8, 22),
(8, 23);

--
-- Index för dumpade tabeller
--

--
-- Index för tabell `_albumphotos`
--
ALTER TABLE `_albumphotos`
  ADD UNIQUE KEY `_AlbumPhotos_AB_unique` (`A`,`B`),
  ADD KEY `_AlbumPhotos_B_index` (`B`);

--
-- Restriktioner för dumpade tabeller
--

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
