-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Apr 09, 2026 at 07:51 AM
-- Server version: 8.4.3
-- PHP Version: 8.3.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `ukk-paket1`
--

-- --------------------------------------------------------

--
-- Table structure for table `alat`
--

CREATE TABLE `alat` (
  `id_alat` bigint UNSIGNED NOT NULL,
  `nama_alat` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `deskripsi` text COLLATE utf8mb4_unicode_ci,
  `stok` int NOT NULL DEFAULT '0',
  `harga` decimal(12,0) NOT NULL DEFAULT '0',
  `gambar` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `id_kategori` bigint UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `alat`
--

INSERT INTO `alat` (`id_alat`, `nama_alat`, `deskripsi`, `stok`, `harga`, `gambar`, `id_kategori`) VALUES
(1, 'Proyektor Epson X500', 'Proyektor resolusi tinggi untuk rapat, 3000 lumens.', 4, 100000, 'images/1775698180_Proyektor Epson X500.jpg', 1),
(2, 'Kamera DSLR Canon', 'Kamera lengkap dengan lensa kit untuk dokumentasi acara.', 8, 70000, 'images/1775698381_Kamera DSLR Canon.jpg', 1),
(3, 'Mikrofon Wireless JBL', 'Mikrofon tanpa kabel, frekuensi UHF jernih.', 6, 30000, 'images/1775698389_Mikrofon Wireless JBL.jpg', 1),
(4, 'Speaker Aktif Polytron', 'Speaker besar untuk outdoor ukuran 12 inch.', 3, 50000, 'images/1775698401_Speaker Aktif Polytron.jpg', 1),
(5, 'Bor Listrik Makita', 'Bor tangan multifungsi untuk beton dan kayu.', 4, 20000, 'images/1775698509_bor listrik.jpg', 2),
(6, 'Set Obeng Lengkap (32 pcs)', 'Obeng minus, plus, bintang, set lengkap magnetik.', 8, 50000, 'images/1775698493_Set Obeng Lengkap.jpg', 2),
(7, 'Tang Kombinasi Tekiro', 'Tang kokoh untuk pengerjaan kabel dan logam.', 10, 5000, 'images/1775698479_Tang Kombinasi Tekiro.jpg', 2),
(8, 'Gergaji Mesin Kayu', 'Mesin pemotong / circular saw kecepatan tinggi.', 2, 50000, 'images/1775698452_Gergaji Mesin Kayu.jpg', 2),
(9, 'Mesin Vacuum Cleaner', 'Penyedot debu otomatis 1000 Watt.', 3, 25000, 'images/1775698435_Mesin Vacuum Cleaner.jpg', 3),
(10, 'Sapu dan Pengki Set', 'Sapu lantai standar dengan serokan pengki.', 15, 10000, 'images/1775698420_Sapu dan Pengki Set.jpg', 3);

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `owner` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint UNSIGNED NOT NULL,
  `uuid` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `connection` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `queue` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `exception` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint UNSIGNED NOT NULL,
  `queue` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `attempts` tinyint UNSIGNED NOT NULL,
  `reserved_at` int UNSIGNED DEFAULT NULL,
  `available_at` int UNSIGNED NOT NULL,
  `created_at` int UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `total_jobs` int NOT NULL,
  `pending_jobs` int NOT NULL,
  `failed_jobs` int NOT NULL,
  `failed_job_ids` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `options` mediumtext COLLATE utf8mb4_unicode_ci,
  `cancelled_at` int DEFAULT NULL,
  `created_at` int NOT NULL,
  `finished_at` int DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `kategori`
--

CREATE TABLE `kategori` (
  `id_kategori` bigint UNSIGNED NOT NULL,
  `nama_kategori` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `kategori`
--

INSERT INTO `kategori` (`id_kategori`, `nama_kategori`) VALUES
(1, 'Elektronik & Multimedia'),
(2, 'Perkakas Mekanik'),
(3, 'Alat Kebersihan');

-- --------------------------------------------------------

--
-- Table structure for table `log_aktivitas`
--

CREATE TABLE `log_aktivitas` (
  `id_login` bigint UNSIGNED NOT NULL,
  `id_user` bigint UNSIGNED NOT NULL,
  `deskripsi` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `waktu` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `log_aktivitas`
--

INSERT INTO `log_aktivitas` (`id_login`, `id_user`, `deskripsi`, `waktu`) VALUES
(1, 1, 'Administrator setup database dengan 10 alat realistis', '2026-04-09 01:24:51'),
(2, 3, 'Login ke sistem', '2026-04-09 01:25:21'),
(3, 3, 'Logout dari sistem', '2026-04-09 01:26:57'),
(4, 1, 'Login ke sistem', '2026-04-09 01:27:03'),
(5, 1, 'Logout dari sistem', '2026-04-09 01:28:44'),
(6, 2, 'Login ke sistem', '2026-04-09 01:28:50'),
(7, 2, 'Logout dari sistem', '2026-04-09 01:29:53'),
(8, 3, 'Login ke sistem', '2026-04-09 01:30:00'),
(9, 3, 'Logout dari sistem', '2026-04-09 01:31:42'),
(10, 1, 'Login ke sistem', '2026-04-09 01:31:50'),
(11, 1, 'Logout dari sistem', '2026-04-09 01:37:13'),
(12, 3, 'Login ke sistem', '2026-04-09 01:37:19'),
(13, 3, 'Logout dari sistem', '2026-04-09 01:43:19'),
(14, 1, 'Login ke sistem', '2026-04-09 01:43:26'),
(15, 1, 'Logout dari sistem', '2026-04-09 01:58:41'),
(16, 1, 'Login ke sistem', '2026-04-09 02:01:32'),
(17, 1, 'Logout dari sistem', '2026-04-09 02:01:39'),
(18, 1, 'Login ke sistem', '2026-04-09 02:01:54'),
(19, 1, 'Logout dari sistem', '2026-04-09 02:04:27'),
(20, 1, 'Login ke sistem', '2026-04-09 02:04:32'),
(21, 1, 'Logout dari sistem', '2026-04-09 02:04:41'),
(22, 3, 'Login ke sistem', '2026-04-09 02:04:49'),
(23, 3, 'Logout dari sistem', '2026-04-09 02:06:18'),
(24, 1, 'Login ke sistem', '2026-04-09 02:06:24'),
(25, 1, 'Logout dari sistem', '2026-04-09 02:13:18'),
(26, 2, 'Login ke sistem', '2026-04-09 02:13:29'),
(27, 2, 'Logout dari sistem', '2026-04-09 02:13:35'),
(28, 2, 'Login ke sistem', '2026-04-09 02:13:41'),
(29, 2, 'Logout dari sistem', '2026-04-09 02:15:28'),
(30, 4, 'Login ke sistem', '2026-04-09 02:16:29'),
(31, 4, 'Logout dari sistem', '2026-04-09 02:21:40'),
(32, 2, 'Login ke sistem', '2026-04-09 02:21:46'),
(33, 2, 'Logout dari sistem', '2026-04-09 02:22:53'),
(34, 4, 'Login ke sistem', '2026-04-09 02:23:06'),
(35, 4, 'Logout dari sistem', '2026-04-09 02:30:42'),
(36, 2, 'Login ke sistem', '2026-04-09 02:30:53'),
(37, 2, 'Logout dari sistem', '2026-04-09 02:37:28'),
(38, 4, 'Login ke sistem', '2026-04-09 02:37:35'),
(39, 4, 'Logout dari sistem', '2026-04-09 02:40:53'),
(40, 1, 'Login ke sistem', '2026-04-09 02:40:58'),
(41, 1, 'Logout dari sistem', '2026-04-09 02:41:35'),
(42, 2, 'Login ke sistem', '2026-04-09 02:41:44'),
(43, 2, 'Logout dari sistem', '2026-04-09 02:51:00'),
(44, 4, 'Login ke sistem', '2026-04-09 02:51:09'),
(45, 4, 'Logout dari sistem', '2026-04-09 02:56:51'),
(46, 2, 'Login ke sistem', '2026-04-09 02:56:58'),
(47, 2, 'Logout dari sistem', '2026-04-09 02:58:52'),
(48, 4, 'Login ke sistem', '2026-04-09 02:58:59'),
(49, 4, 'Logout dari sistem', '2026-04-09 03:11:55'),
(50, 2, 'Login ke sistem', '2026-04-09 03:12:07'),
(51, 2, 'Logout dari sistem', '2026-04-09 03:27:35'),
(52, 1, 'Login ke sistem', '2026-04-09 03:27:40'),
(53, 1, 'Logout dari sistem', '2026-04-09 03:29:41'),
(54, 3, 'Login ke sistem', '2026-04-09 03:30:41'),
(55, 3, 'Logout dari sistem', '2026-04-09 03:33:12'),
(56, 4, 'Login ke sistem', '2026-04-09 03:35:22'),
(57, 4, 'Logout dari sistem', '2026-04-09 03:50:09'),
(58, 4, 'Login ke sistem', '2026-04-09 03:50:18'),
(59, 4, 'Logout dari sistem', '2026-04-09 03:50:32'),
(60, 2, 'Login ke sistem', '2026-04-09 03:50:39'),
(61, 2, 'Logout dari sistem', '2026-04-09 03:56:02'),
(62, 3, 'Login ke sistem', '2026-04-09 03:56:10'),
(63, 3, 'Logout dari sistem', '2026-04-09 03:56:36'),
(64, 2, 'Login ke sistem', '2026-04-09 03:56:43'),
(65, 2, 'Logout dari sistem', '2026-04-09 03:58:07'),
(66, 1, 'Login ke sistem', '2026-04-09 03:58:13'),
(67, 1, 'Logout dari sistem', '2026-04-09 04:43:23');

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int UNSIGNED NOT NULL,
  `migration` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `batch` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2026_01_01_000000_create_ukk_tables', 1);

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `peminjaman`
--

CREATE TABLE `peminjaman` (
  `id_peminjaman` bigint UNSIGNED NOT NULL,
  `id_user` bigint UNSIGNED NOT NULL,
  `id_alat` bigint UNSIGNED NOT NULL,
  `tanggal_pinjam` date NOT NULL,
  `tanggal_kembali` date NOT NULL,
  `status` enum('pending','disetujui','ditolak','dikembalikan') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'pending'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `peminjaman`
--

INSERT INTO `peminjaman` (`id_peminjaman`, `id_user`, `id_alat`, `tanggal_pinjam`, `tanggal_kembali`, `status`) VALUES
(1, 3, 1, '2026-04-09', '2026-04-12', 'ditolak'),
(2, 3, 5, '2026-04-07', '2026-04-11', 'dikembalikan'),
(3, 3, 3, '2026-03-30', '2026-04-02', 'dikembalikan'),
(4, 4, 2, '2026-04-09', '2026-04-12', 'dikembalikan'),
(5, 4, 2, '2026-04-09', '2026-04-12', 'dikembalikan'),
(6, 4, 6, '2026-04-09', '2026-04-10', 'pending'),
(7, 4, 5, '2026-04-09', '2026-04-10', 'dikembalikan');

-- --------------------------------------------------------

--
-- Table structure for table `pengembalian`
--

CREATE TABLE `pengembalian` (
  `id_pengembalian` bigint UNSIGNED NOT NULL,
  `id_peminjaman` bigint UNSIGNED NOT NULL,
  `tanggal_kembali` date NOT NULL,
  `denda` decimal(10,0) NOT NULL DEFAULT '0'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pengembalian`
--

INSERT INTO `pengembalian` (`id_pengembalian`, `id_peminjaman`, `tanggal_kembali`, `denda`) VALUES
(1, 3, '2026-04-03', 5000),
(2, 5, '2026-04-09', 0),
(3, 2, '2026-04-09', 0),
(4, 7, '2026-04-09', 0),
(5, 4, '2026-04-09', 0);

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text COLLATE utf8mb4_unicode_ci,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_activity` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sessions`
--

INSERT INTO `sessions` (`id`, `user_id`, `ip_address`, `user_agent`, `payload`, `last_activity`) VALUES
('7FrtSnYAYQqdYFI7SfMo9vlsikMOrv7r8vxVa1iA', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36', 'eyJfdG9rZW4iOiJzWTZqU3V1b2w0YUo1SUJFdGJaa2ZtdnZPbEk2UWl2djN2M1Jzeml5IiwiX2ZsYXNoIjp7Im9sZCI6W10sIm5ldyI6W119fQ==', 1775709804),
('DbnK7nvhqOI9rvkQtQPnq3u7OlfQcCSf6ozRvNlv', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36', 'eyJfdG9rZW4iOiJCOEV3ZDN2MXh6eDU4VDRyc2d5ZWJreW9CNjBMeEtMSk1jTkN6bU0wIiwiX2ZsYXNoIjp7Im9sZCI6W10sIm5ldyI6W119fQ==', 1775709807);

-- --------------------------------------------------------

--
-- Table structure for table `user`
--

CREATE TABLE `user` (
  `id_user` bigint UNSIGNED NOT NULL,
  `username` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('admin','petugas','peminjam') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'peminjam',
  `remember_token` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `user`
--

INSERT INTO `user` (`id_user`, `username`, `email`, `password`, `role`, `remember_token`) VALUES
(1, 'admin', 'admin@demo.com', '$2y$12$9A4PxR8Ld5ia3E24HgTT6O5bw2QYnVyksib.Gr09YRrNyiJwPdxTS', 'admin', NULL),
(2, 'petugas', 'petugas@demo.com', '$2y$12$exKSRmiTumxVyrphIaxl7ejRXa76wg7MMAu5J2spvFT8PcSh10uzK', 'petugas', NULL),
(3, 'peminjam', 'peminjam@demo.com', '$2y$12$VRD9pdj0AFYVwu/M7o5aKe7nNIOjjAYjqF2ss6OH6JB9nujBJbY7G', 'peminjam', NULL),
(4, 'rudin', 'rudin@mail.com', '$2y$12$sUNloMJGyClTXf7565hJpum9h7Z4hL2jKvekSE1a.8Flwu777YpFO', 'peminjam', NULL);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `alat`
--
ALTER TABLE `alat`
  ADD PRIMARY KEY (`id_alat`),
  ADD KEY `alat_id_kategori_foreign` (`id_kategori`);

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_expiration_index` (`expiration`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_locks_expiration_index` (`expiration`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `kategori`
--
ALTER TABLE `kategori`
  ADD PRIMARY KEY (`id_kategori`);

--
-- Indexes for table `log_aktivitas`
--
ALTER TABLE `log_aktivitas`
  ADD PRIMARY KEY (`id_login`),
  ADD KEY `log_aktivitas_id_user_foreign` (`id_user`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `peminjaman`
--
ALTER TABLE `peminjaman`
  ADD PRIMARY KEY (`id_peminjaman`),
  ADD KEY `peminjaman_id_user_foreign` (`id_user`),
  ADD KEY `peminjaman_id_alat_foreign` (`id_alat`);

--
-- Indexes for table `pengembalian`
--
ALTER TABLE `pengembalian`
  ADD PRIMARY KEY (`id_pengembalian`),
  ADD KEY `pengembalian_id_peminjaman_foreign` (`id_peminjaman`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `user`
--
ALTER TABLE `user`
  ADD PRIMARY KEY (`id_user`),
  ADD UNIQUE KEY `user_email_unique` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `alat`
--
ALTER TABLE `alat`
  MODIFY `id_alat` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `kategori`
--
ALTER TABLE `kategori`
  MODIFY `id_kategori` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `log_aktivitas`
--
ALTER TABLE `log_aktivitas`
  MODIFY `id_login` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=68;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `peminjaman`
--
ALTER TABLE `peminjaman`
  MODIFY `id_peminjaman` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `pengembalian`
--
ALTER TABLE `pengembalian`
  MODIFY `id_pengembalian` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `user`
--
ALTER TABLE `user`
  MODIFY `id_user` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `alat`
--
ALTER TABLE `alat`
  ADD CONSTRAINT `alat_id_kategori_foreign` FOREIGN KEY (`id_kategori`) REFERENCES `kategori` (`id_kategori`) ON DELETE CASCADE;

--
-- Constraints for table `log_aktivitas`
--
ALTER TABLE `log_aktivitas`
  ADD CONSTRAINT `log_aktivitas_id_user_foreign` FOREIGN KEY (`id_user`) REFERENCES `user` (`id_user`) ON DELETE CASCADE;

--
-- Constraints for table `peminjaman`
--
ALTER TABLE `peminjaman`
  ADD CONSTRAINT `peminjaman_id_alat_foreign` FOREIGN KEY (`id_alat`) REFERENCES `alat` (`id_alat`) ON DELETE CASCADE,
  ADD CONSTRAINT `peminjaman_id_user_foreign` FOREIGN KEY (`id_user`) REFERENCES `user` (`id_user`) ON DELETE CASCADE;

--
-- Constraints for table `pengembalian`
--
ALTER TABLE `pengembalian`
  ADD CONSTRAINT `pengembalian_id_peminjaman_foreign` FOREIGN KEY (`id_peminjaman`) REFERENCES `peminjaman` (`id_peminjaman`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
