# How to Connect React & Laravel: A Reusable Guide

Use this guide when you start a NEW project and need to connect a React Frontend to a Laravel Backend.

---

## Part 1: Project Creation (The Automated Way)

### A. Creating the Backend (Laravel)
Yes! If you create a new project using the standard command, **Laravel generates the key automatically**. You usually skip `key:generate`.

Run this to create a fresh backend:
```bash
composer create-project laravel/laravel backend
```
*   **What this does**:
    1.  Downloads Laravel.
    2.  Installs all dependencies (`composer install`).
    3.  Copies `.env.example` to `.env`.
    4.  **Generates the App Key automatically!**

*   **When do you need `key:generate` manually?**
    *   Only if you clone a project from GitHub (because keys are never uploaded to GitHub for security).

### B. Creating the Frontend (React)
Run this to create a fresh frontend:
```bash
npx create-react-app frontend
# OR for a faster modern setup (Recommended)
npm create vite@latest frontend -- --template react
```

---

## Part 2: Mandatory Installations

### A. Backend (Inside `backend` folder)
Even with a new project, you might need specific packages for API work (though Laravel 11 includes most):
```bash
# Optional: helps with API testing
php artisan install:api
```

### B. Frontend (Inside `frontend` folder)
You **MUST** install Axios manually. It is not included by default.
```bash
npm install axios react-router-dom
```
*   `axios`: For talking to the backend.
*   `react-router-dom`: For navigating (e.g., redirecting to login).

---

## Part 3: Configuration (Crucial Steps)

### 1. Configure CORS (Do not skip!)
This is the #1 reason connections fail.
*   **File**: `config/cors.php` (or published config)
*   **Action**: Allow port 3000.
    ```php
    'allowed_origins' => ['http://localhost:3000'],
    ```

### 2. Setup Database
1.  Open `.env` file in the backend.
2.  Set `DB_DATABASE=your_db_name`.
3.  Run `php artisan migrate`.

---

## Part 4: The "Bridge" Code

### The React "Bridge" File (`src/services/api.js`)
Create this file to handle traffic.
```javascript
import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:8000/api' });

export const apiService = {
    saveContact: (data) => API.post('/contact', data),
    getSkills: () => API.get('/skills')
};
```

---

## Part 5: React Router Redirects (Frontend to Backend Login)
To make your React app redirect seamlessly to the Laravel Login page:

**1. Create a Redirect Component**:
```javascript
// In src/App.js
const BackendRedirect = () => {
    window.location.href = 'http://localhost:8000/login'; // Force full page load
    return null;
};
```

**2. Setup Routes**:
```javascript
import { Routes, Route } from 'react-router-dom';

function App() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<BackendRedirect />} />
        </Routes>
    );
}
```

---

## Part 6: Change Logout Redirect (Backend)
To verify you go back to the *Login* page after logging out (instead of the home page):
*   **File**: `app/Http/Controllers/Auth/AuthenticatedSessionController.php`
*   **Function**: `destroy`
*   **Change**: `return redirect('/');` -> `return redirect('/login');`

---

## Part 7: Cheat Sheet (The Runtime)

### How to Run Everything
**YES, you MUST run both servers every time.** They are two separate programs.
1.  **Backend Terminal**: `cd backend` -> `php artisan serve` (Runs on Port 8000)
2.  **Frontend Terminal**: `cd frontend` -> `npm start` (Runs on Port 3000)
