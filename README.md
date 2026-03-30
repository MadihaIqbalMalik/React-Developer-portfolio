# Full-Stack Portfolio Website

This repository contains the full source code for my interactive portfolio, split between a **React frontend** and a **Laravel backend API**.

## 🚀 Quick Start Guide

### 1. Backend Setup (Laravel)
The backend serves as an API and provides a secure admin dashboard to control portfolio content (Skills, Projects, Contact messages, etc.).

**Prerequisites:** PHP 8+, Composer, and MySQL (e.g., XAMPP).

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   composer install
   ```
3. Copy the example environment file and generate an app key:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```
4. Set up your database in `.env` (by default it looks for a database named `portmaddy` on localhost).
5. Run migrations to set up the database structure and create the admin user:
   ```bash
   php artisan migrate --seed
   ```
6. Start the local server:
   ```bash
   php artisan serve
   ```
   *The backend API will run on `http://localhost:8000`.*

---

### 2. Frontend Setup (React)
The frontend is a dynamic, high-performance interface built with React and Framer Motion for smooth animations, fetching data directly from the Laravel backend.

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install node dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
   *The frontend will run on `http://localhost:3000`.*

---

## 🔒 Admin Access & Credentials

The admin dashboard allows you to manage the portfolio's contents without editing the code directly.

- **Admin Login Page:** `http://localhost:8000/login`
- **Username / Email:** `yashwa@gmail.com`
- **Password:** `password`

*(Note: If you run `php artisan migrate:fresh --seed`, the database will automatically re-seed with these admin credentials).*

---

## 🛠️ Tech Stack Overview

- **Frontend:** React, Framer Motion, Axios, React Router, TailwindCSS/Custom CSS.
- **Backend:** Laravel 10/11, Sanctum (for API Authentication), MySQL.
- **Features:**
  - Embedded HTML5/Canvas & external Games
  - Real-time Contact Form Submission
  - Dynamic Skills & Projects managed via Admin Dashboard
  - Secure Authentication & API protection
