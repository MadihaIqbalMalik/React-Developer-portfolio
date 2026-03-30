-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Mar 30, 2026 at 03:09 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `portmaddy`
--

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `cache`
--

INSERT INTO `cache` (`key`, `value`, `expiration`) VALUES
('madihaportfolio-cache-admin@example.com|127.0.0.1', 'i:1;', 1774876052),
('madihaportfolio-cache-admin@example.com|127.0.0.1:timer', 'i:1774876052;', 1774876052),
('madihaportfolio-cache-maddy@example.com|127.0.0.1', 'i:1;', 1774876086),
('madihaportfolio-cache-maddy@example.com|127.0.0.1:timer', 'i:1774876086;', 1774876086),
('yashwaportfolio-cache-admin@example.com|127.0.0.1', 'i:2;', 1769514018),
('yashwaportfolio-cache-admin@example.com|127.0.0.1:timer', 'i:1769514018;', 1769514018),
('yashwaportfolio-cache-admin@portmaddy.com|127.0.0.1', 'i:1;', 1769514230),
('yashwaportfolio-cache-admin@portmaddy.com|127.0.0.1:timer', 'i:1769514230;', 1769514230);

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `contacts`
--

CREATE TABLE `contacts` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `subject` varchar(255) DEFAULT NULL,
  `message` text NOT NULL,
  `is_read` tinyint(1) NOT NULL DEFAULT 0,
  `metadata` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`metadata`)),
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `contacts`
--

INSERT INTO `contacts` (`id`, `name`, `email`, `subject`, `message`, `is_read`, `metadata`, `created_at`, `updated_at`) VALUES
(1, 'Maddy Iqbal', 'mi7886979@gmail.com', 'laravel', 'laravel front', 1, '{\"ip\":\"127.0.0.1\",\"user_agent\":\"Mozilla\\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\\/537.36 (KHTML, like Gecko) Chrome\\/143.0.0.0 Safari\\/537.36\",\"received_at\":\"2025-12-15 14:11:23\"}', '2025-12-15 09:11:23', '2025-12-15 09:11:23');

-- --------------------------------------------------------

--
-- Table structure for table `contact_settings`
--

CREATE TABLE `contact_settings` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `heading` varchar(255) DEFAULT NULL,
  `subheading` varchar(255) DEFAULT NULL,
  `contact_text` text DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `phone` varchar(255) DEFAULT NULL,
  `schedule_call_url` varchar(255) DEFAULT NULL,
  `github_url` varchar(255) DEFAULT NULL,
  `linkedin_url` varchar(255) DEFAULT NULL,
  `twitter_url` varchar(255) DEFAULT NULL,
  `is_available` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `contact_settings`
--

INSERT INTO `contact_settings` (`id`, `heading`, `subheading`, `contact_text`, `location`, `email`, `phone`, `schedule_call_url`, `github_url`, `linkedin_url`, `twitter_url`, `is_available`, `created_at`, `updated_at`) VALUES
(1, 'Ready to Start Your Project?', 'Let\'s create something amazing together. I respond within 24 hours', 'I\'m currently open to new opportunities, whether it\'s freelance work, contract positions, or full-time roles. Feel free to reach out!', 'Lahore, Pakistan', '500yashwagill@gmail.com', '+1 (426) 506-1806', NULL, NULL, NULL, NULL, 1, '2026-01-12 08:02:53', '2026-01-12 08:16:34');

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` tinyint(3) UNSIGNED NOT NULL,
  `reserved_at` int(10) UNSIGNED DEFAULT NULL,
  `available_at` int(10) UNSIGNED NOT NULL,
  `created_at` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2025_12_14_183947_create_skills_table', 1),
(5, '2025_12_14_184001_create_contacts_table', 1),
(6, '2026_01_12_124610_create_contact_settings_table', 2),
(7, '2026_01_12_130113_add_details_to_contact_settings_table', 3),
(8, '2026_01_12_130543_create_projects_table', 4),
(9, '2026_01_12_132136_add_is_confidential_to_projects_table', 5);

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `projects`
--

CREATE TABLE `projects` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `category` varchar(255) NOT NULL DEFAULT 'Web Development',
  `tags` varchar(255) DEFAULT NULL,
  `live_link` varchar(255) DEFAULT NULL,
  `github_link` varchar(255) DEFAULT NULL,
  `is_featured` tinyint(1) NOT NULL DEFAULT 0,
  `order` int(11) NOT NULL DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `projects`
--

INSERT INTO `projects` (`id`, `title`, `description`, `image`, `category`, `tags`, `live_link`, `github_link`, `is_featured`, `order`, `created_at`, `updated_at`) VALUES
(1, 'E-Commerce Platform', 'Full-featured online store with shopping cart, payment integration, user authentication, and admin dashboard. Implemented secure checkout process and inventory management.', 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=250&fit=crop', 'fullstack', 'React, Node.js, MongoDB, Stripe, Redux, Express', NULL, NULL, 1, 1, '2026-01-12 08:11:17', '2026-01-12 08:11:17'),
(2, 'Mobile Fitness Tracking App', 'Cross-platform mobile application for fitness tracking with workout plans, nutrition logging, progress analytics, and social features. Includes wearable device integration.', 'https://images.unsplash.com/photo-1580983561252-463dca6ad904?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TW9iaWxlJTIwRml0bmVzcyUyMFRyYWNraW5nJTIwQXBwfGVufDB8fDB8fHww', 'mobile', 'React Native, Firebase, Redux, Node.js', NULL, NULL, 1, 2, '2026-01-12 08:11:17', '2026-01-12 08:30:22'),
(3, 'Task Management System', 'Enterprise-level collaborative tool with real-time updates, team features, project tracking, and analytics dashboard. Supports multiple workspaces and role-based access.', 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop', 'fullstack', 'React, Socket.io, Node.js, PostgreSQL, Redis', NULL, NULL, 0, 3, '2026-01-12 08:11:17', '2026-01-12 08:11:17'),
(4, 'Real Estate Mobile App', 'Feature-rich mobile app for property listings with virtual tours, mortgage calculator, saved searches, and real-time notifications. Includes map integration and AR property viewing.', 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=250&fit=crop', 'mobile', 'Flutter, Dart, Google Maps API, Firebase', NULL, NULL, 0, 4, '2026-01-12 08:11:17', '2026-01-12 08:11:17'),
(5, 'Weather Analytics Dashboard', 'Real-time weather application with interactive maps, detailed forecasts, historical data analysis, and customizable alerts. Integrates multiple weather APIs for accuracy.', 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=400&h=250&fit=crop', 'frontend', 'React, Weather API, Chart.js, Mapbox, TypeScript', NULL, NULL, 1, 5, '2026-01-12 08:11:17', '2026-01-12 08:11:17'),
(6, 'AI-Powered Code Analysis Tool', 'Machine learning-based code review tool for analyzing pull requests, detecting code smells, suggesting improvements, and enforcing coding standards automatically.', 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=250&fit=crop', 'ai', 'Python, TensorFlow, FastAPI, Docker, PostgreSQL', NULL, NULL, 0, 6, '2026-01-12 08:11:17', '2026-01-12 08:11:17'),
(7, 'Rerum et ipsam maior', 'Aut rem qui laborum', 'https://plus.unsplash.com/premium_photo-1742315136496-f10668d84354?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TW9iaWxlJTIwRml0bmVzcyUyMFRyYWNraW5nJTIwQXBwfGVufDB8fDB8fHww', 'Id atque dignissimos', 'Ipsa possimus non', 'https://www.tipogaququjaco.co.uk', 'https://www.quk.ws', 1, 93, '2026-01-12 08:26:13', '2026-01-12 08:32:02');

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sessions`
--

INSERT INTO `sessions` (`id`, `user_id`, `ip_address`, `user_agent`, `payload`, `last_activity`) VALUES
('1oJs5H3nwra1Ol3vxKiuJCYZoXQCn71QSk4qrKQI', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36', 'YToyOntzOjY6Il90b2tlbiI7czo0MDoiYWRIam5IejJpVDc4anBnWmprTWo5aUZKelBMQU55TktKcVhnMWVjNyI7czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319fQ==', 1769514757),
('jLxVq6p2b55GiNMPGpKSkztHpujTuEKaywvlWMUH', 1, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36', 'YTo0OntzOjY6Il90b2tlbiI7czo0MDoiRmhCSUV6VUNudVRSbXF5VmJYTGE3UmdUc3htTDcyeEhnUmNMWWF3ViI7czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6Mzc6Imh0dHA6Ly9sb2NhbGhvc3Q6ODAwMC9hZG1pbi9kYXNoYm9hcmQiO3M6NToicm91dGUiO3M6MTU6ImFkbWluLmRhc2hib2FyZCI7fXM6NjoiX2ZsYXNoIjthOjI6e3M6Mzoib2xkIjthOjA6e31zOjM6Im5ldyI7YTowOnt9fXM6NTA6ImxvZ2luX3dlYl81OWJhMzZhZGRjMmIyZjk0MDE1ODBmMDE0YzdmNThlYTRlMzA5ODlkIjtpOjE7fQ==', 1769514795),
('Xn1Mg4t79ZeS7Q9JxM99GC2r2ivVG5rb87V4T3kd', 1, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36', 'YTo1OntzOjY6Il90b2tlbiI7czo0MDoiTVFEY0JqNXE1QkEyOVJ0bDVkaE44SFJEZzdZUEdHVGZuMk9ua1QxayI7czozOiJ1cmwiO2E6MDp7fXM6OToiX3ByZXZpb3VzIjthOjI6e3M6MzoidXJsIjtzOjM3OiJodHRwOi8vMTI3LjAuMC4xOjgwMDAvYWRtaW4vZGFzaGJvYXJkIjtzOjU6InJvdXRlIjtzOjE1OiJhZG1pbi5kYXNoYm9hcmQiO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX1zOjUwOiJsb2dpbl93ZWJfNTliYTM2YWRkYzJiMmY5NDAxNTgwZjAxNGM3ZjU4ZWE0ZTMwOTg5ZCI7aToxO30=', 1774876139);

-- --------------------------------------------------------

--
-- Table structure for table `skills`
--

CREATE TABLE `skills` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `level` int(11) NOT NULL,
  `category` varchar(255) NOT NULL,
  `color` varchar(255) DEFAULT NULL,
  `icon` varchar(255) DEFAULT NULL,
  `order` int(11) NOT NULL DEFAULT 0,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `skills`
--

INSERT INTO `skills` (`id`, `name`, `level`, `category`, `color`, `icon`, `order`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'React', 95, 'Frontend Development', '#61DAFB', 'FaReact', 1, 1, '2025-12-15 08:30:39', '2025-12-15 08:30:39'),
(2, 'TypeScript', 90, 'Frontend Development', '#3178C6', 'SiTypescript', 2, 1, '2025-12-15 08:30:39', '2025-12-15 08:30:39'),
(3, 'JavaScript', 95, 'Frontend Development', '#F7DF1E', 'FaJs', 3, 1, '2025-12-15 08:30:39', '2025-12-15 08:30:39'),
(4, 'HTML5', 98, 'Frontend Development', '#E34F26', 'FaHtml5', 4, 1, '2025-12-15 08:30:39', '2025-12-15 08:30:39'),
(5, 'CSS3', 96, 'Frontend Development', '#1572B6', 'FaCss3Alt', 5, 1, '2025-12-15 08:30:39', '2025-12-15 08:30:39'),
(6, 'Node.js', 92, 'Backend Development', '#339933', 'FaNodeJs', 1, 1, '2025-12-15 08:30:39', '2025-12-15 08:30:39'),
(7, 'Express', 93, 'Backend Development', '#000000', 'SiExpress', 2, 1, '2025-12-15 08:30:39', '2025-12-15 08:30:39'),
(8, 'MongoDB', 88, 'Backend Development', '#47A248', 'SiMongodb', 3, 1, '2025-12-15 08:30:39', '2025-12-15 08:30:39'),
(9, 'Python', 87, 'Backend Development', '#3776AB', 'FaPython', 4, 1, '2025-12-15 08:30:39', '2025-12-15 08:30:39'),
(10, 'PostgreSQL', 85, 'Backend Development', '#336791', 'FaDatabase', 5, 1, '2025-12-15 08:30:39', '2025-12-15 08:30:39'),
(11, 'Unity', 90, 'Game Development', '#FFFFFF', 'FaUnity', 1, 1, '2025-12-15 08:30:40', '2025-12-15 08:30:40'),
(12, 'C#', 88, 'Game Development', '#239120', 'FaGamepad', 2, 1, '2025-12-15 08:30:40', '2025-12-15 08:30:40'),
(13, 'Game Design', 92, 'Game Development', '#FF6B6B', 'FaGamepad', 3, 1, '2025-12-15 08:30:40', '2025-12-15 08:30:40'),
(14, 'Git', 92, 'DevOps & Tools', '#F05032', 'FaGitAlt', 1, 1, '2025-12-15 08:30:40', '2025-12-15 08:30:40'),
(15, 'Docker', 84, 'DevOps & Tools', '#2496ED', 'FaDocker', 2, 1, '2025-12-15 08:30:40', '2025-12-15 08:30:40'),
(16, 'AWS', 80, 'DevOps & Tools', '#FF9900', 'FaAws', 3, 1, '2025-12-15 08:30:40', '2025-12-15 08:30:40');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `is_admin` tinyint(1) NOT NULL DEFAULT 0,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `email_verified_at`, `password`, `is_admin`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, 'Admin', 'yashwa@gmail.com', NULL, '$2y$12$jXo3flmfEAs5u2ZccFSyVeCt4qegVxllpZpOBtasectpwOKw8iIuS', 1, 'AWYuloEEIGtUUNQrTPVWKebWEQUUcxwNkyupfrVl3LTvu35cFGKUyT9h5YaD', '2025-12-15 08:30:39', '2026-01-27 06:50:11');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`);

--
-- Indexes for table `contacts`
--
ALTER TABLE `contacts`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `contact_settings`
--
ALTER TABLE `contact_settings`
  ADD PRIMARY KEY (`id`);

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
-- Indexes for table `projects`
--
ALTER TABLE `projects`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `skills`
--
ALTER TABLE `skills`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `contacts`
--
ALTER TABLE `contacts`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `contact_settings`
--
ALTER TABLE `contact_settings`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `projects`
--
ALTER TABLE `projects`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `skills`
--
ALTER TABLE `skills`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
