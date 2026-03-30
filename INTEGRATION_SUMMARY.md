# React Frontend + Laravel Backend API Integration Summary

This document outlines the exact steps and code structures established to connect your React frontend (port 3000) with your Laravel backend (port 8000).

## 1. The Big Picture
- **Frontend (React)**: Runs at `http://localhost:3000`. It is the "client" that the user sees.
- **Backend (Laravel)**: Runs at `http://localhost:8000`. It is the "server" that manages data and logic.
- **Communication**: They talk to each other using **HTTP Requests** (GET, POST, etc.) exchanging **JSON data**.

---

## 2. Backend Setup (Laravel)

### Step A: API Routes
**Location**: `backend/routes/api.php`
We defined endpoints that the frontend can "call".
- `GET /api/skills`: Returns a list of skills.
- `POST /api/contact`: Receives contact form submissions.
- `POST /api/login`: Handles user authentication.

### Step B: CORS Configuration
**Location**: `backend/config/cors.php`
Since the frontend (port 3000) and backend (port 8000) are on different "origins" (ports), browsers block requests by default for security. We configured Laravel to **allow** requests from your frontend.
```php
'allowed_origins' => [
    'http://localhost:3000',
    'http://127.0.0.1:3000', // Just in case
],
```

### Step C: Controllers
**Location**: `backend/app/Http/Controllers/Api/`
- **SkillController**: Logics for fetching/saving skills.
- **ContactController**: Logics for saving messages.
- **AuthController**: Logics for login/logout (using Laravel Sanctum usually, or manual token handling).

---

## 3. Frontend Setup (React)

### Step A: API Service (The Bridge)
**Location**: `frontend/src/services/api.js`
Instead of scattering fetch calls everywhere, we created a centralized service.
1.  **Base URL**: We told axios (the HTTP client) that the backend is at `http://localhost:8000/api`.
    ```javascript
    const API_URL = 'http://localhost:8000/api';
    const client = axios.create({ baseURL: API_URL, ... });
    ```
2.  **Functions**: We made easy-to-use functions like:
    - `apiService.getSkills()` -> Calls `GET /api/skills`
    - `apiService.submitContact(data)` -> Calls `POST /api/contact`

### Step B: Using the Service from Components
In your React components (like `Home.js` or `Contact.js`), you verify connection by importing this service.
- **Example**:
  ```javascript
  import apiService from '../services/api';

  // Inside a component
  useEffect(() => {
      apiService.getSkills().then(data => setSkills(data));
  }, []);
  ```

---

## 4. How Data Flows (Example: Contact Form)

1.  **User** fills out the form on React (`localhost:3000`) and clicks "Send".
2.  **Frontend Code** calls `apiService.submitContact(formData)`.
3.  **Axios** sends a `POST` request to `http://localhost:8000/api/contact`.
4.  **Laravel** receives the request.
    - Checks `cors.php`: "Is this from localhost:3000? Yes? Okay proceed."
    - Routes it via `api.php` to `ContactController@store`.
5.  **Controller** validates data and saves it to the Database.
6.  **Controller** returns a JSON response: `{ "status": "success", "message": "Message sent!" }`.
7.  **Axios** receives the JSON.
8.  **React** updates the UI to show "Message sent successfully".

## Checklist for Troubleshooting
If things stop working, check these:
1.  **Is Laravel running?** (Terminal: `php artisan serve` inside `backend` folder)
2.  **Is React running?** (Terminal: `npm start` inside `frontend` folder)
3.  **Is Database connected?** (Check `.env` in `backend` and ensure XAMPP MySQL is running)
