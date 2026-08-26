# Zillow Real Estate Application - Project Architecture & Auth Notes

This document contains important technical notes, authentication workflow details, role management, API structures, and local storage data persistence rules for the Zillow Real Estate Web Application.

---

## 📌 Important Notes Summary

> [!IMPORTANT]
> **User LocalStorage Session Persistence**
> 
> Jab bhi koi user ya agent application me **Sign In (Login)** ya **Register** karta hai, to browser ke `localStorage` me 2 key-value pairs save hote hain:
> 
> 1. **`zillow_token`**: Backend Node.js Express server se milne wala secure JWT (JSON Web Token) string.
> 2. **`zillow_user`**: Logged-in user ka complete profile data (JSON object format me).

```json
// zillow_user key stored in browser LocalStorage:
{
  "_id": "66ce8f12a3b...",
  "name": "Jane Doe",
  "email": "jane@example.com",
  "role": "agent",                  // "buyer" | "agent" | "admin"
  "phone": "+1 555-0199",           // (Present for Agents)
  "licenseNumber": "DRE# 07492815", // (Auto-generated or custom for Agents)
  "token": "eyJhbGciOiJIUzI1..."
}
```

> [!NOTE]
> **Navbar UI State Refresh**
> 
> `Navbar.jsx` component page load hote hi `localStorage.getItem('zillow_user')` read karta hai.
> - Agar user logged in hai → *"Sign In"* button ki jagah User **Avatar Circle** (Initials e.g. `"JD"`), **Name**, aur **Role Badge** (`BUYER` / `AGENT` / `ADMIN`) render hota hai.
> - **Logout** click karne par `localStorage.removeItem('zillow_token')` aur `localStorage.removeItem('zillow_user')` execute hota hai.

---

## 🔐 1. Authentication & Role Management

Application supports 3 distinct user roles stored in MongoDB (`User.js`):

| Role | Role Tag | Description & Access Rights |
| :--- | :--- | :--- |
| **Home Buyer / Renter** | `buyer` | Save favorite properties, schedule home tours, request agent contact. |
| **Real Estate Agent** | `agent` | Post property listings, receive buyer leads, manage rental properties. |
| **System Admin** | `admin` | Moderating property listings, user review management, and control panel via `/admin`. |

---

## 🆔 2. Real Estate Agent License Auto-Generation

> [!TIP]
> **Automatic DRE# License Generation**
> 
> Jab koi user **Real Estate Agent** tab select karke Register karta hai:
> - Agar woh **License / BRE Number** field khali (blank) chhodta hai, to backend controller (`authController.js`) automatically ek unique **8-digit License Number** generate karke database me save karta hai:
>   - **Format**: `DRE# 0` + 7 Random Digits (e.g. `DRE# 08394120`).

---

## 🌐 3. Centralized API URLs Configuration

All frontend API calls are centrally mapped in a single file:
📄 [`client/src/config/apiConfig.js`](file:///Users/eiplmacmini/Desktop/documents/projects-new/real-estate/practice-project/code/client/src/config/apiConfig.js)

```javascript
import { API_ENDPOINTS } from '../config/apiConfig';

// Endpoint Examples:
API_ENDPOINTS.AUTH.REGISTER;        // http://localhost:5000/api/auth/register
API_ENDPOINTS.AUTH.LOGIN;           // http://localhost:5000/api/auth/login
API_ENDPOINTS.AUTH.FORGOT_PASSWORD; // http://localhost:5000/api/auth/forgot-password
API_ENDPOINTS.AUTH.RESET_PASSWORD(token); // http://localhost:5000/api/auth/reset-password/:token
```

---

## 🔑 4. Forgot Password & Reset Password Workflow

1. **Forgot Password Request**:
   - User inputs email in `AuthModal.jsx` → `POST /api/auth/forgot-password`.
   - Backend verifies user & generates a **Crypto Token** valid for 15 minutes (`resetPasswordToken` and `resetPasswordExpire`).

2. **Local Dev vs Production Email Handling**:
   - **Local Mode**: Node.js console log me direct clickable URL print hota hai aur frontend UI par instant test link milta hai:  
     `http://localhost:5173/reset-password/<secret_token>`
   - **Production Mode**: SMTP (Nodemailer / Mailgun) email notification to user inbox.

3. **Reset Password Page**:
   - Link opens [`ResetPassword.jsx`](file:///Users/eiplmacmini/Desktop/documents/projects-new/real-estate/practice-project/code/client/src/pages/Auth/ResetPassword.jsx).
   - User sets new password → `PUT /api/auth/reset-password/:token`.
   - Password is re-hashed using `bcryptjs` in MongoDB and session is updated.

---

## 🛡️ 5. Dedicated Admin Portal

> [!CAUTION]
> **Admin Authentication Endpoint**
> 
> System Admins & Superadmins access the dedicated executive portal at:  
> **`http://localhost:5173/admin/login`**
> 
> Normal public users on the homepage (`/`) do not see Admin login controls, ensuring maximum security against brute-force attacks.
