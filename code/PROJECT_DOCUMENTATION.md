# 📘 Zillow Real Estate Application - Complete Project Documentation

> **Last Updated**: August 26, 2026  
> **Project Type**: Full-Stack MERN (MongoDB, Express, React, Node.js) Real Estate Web Application  
> **Maintainer Notes**: This document serves as the master guide to understand the complete codebase, architecture, database schemas, authentication flows, API registries, and setup instructions.

---

## 📋 Table of Contents
1. [Project Overview & Architecture](#1-project-overview--architecture)
2. [Technology Stack](#2-technology-stack)
3. [Folder & File Directory Structure](#3-folder--file-directory-structure)
4. [Quick Start & How to Run](#4-quick-start--how-to-run)
5. [Authentication & User Session Management](#5-authentication--user-session-management)
6. [Role-Based Access Control (RBAC)](#6-role-based-access-control-rbac)
7. [Database Schemas & Data Models](#7-database-schemas--data-models)
8. [Centralized API Endpoints Registry](#8-centralized-api-endpoints-registry)
9. [Implemented Core Features & Page Breakdown](#9-implemented-core-features--page-breakdown)
10. [Continuous Updates & Feature Change Log](#10-continuous-updates--feature-change-log)

---

## 1. Project Overview & Architecture

This application is a **Zillow-Inspired Real Estate Portal** built using the MERN stack. It connects property buyers, renters, real estate agents, landlords, and platform administrators.

### Core Architectural Principles:
- **Client-Server Separation**: Frontend resides in `client/` (React + Vite) and backend API resides in `server/` (Node.js + Express + Mongoose).
- **Stateless JWT Authentication**: Backend issues JSON Web Tokens upon login/register.
- **LocalStorage Data Persistence**: Session tokens and user profiles are stored in the browser's `localStorage`.
- **Centralized API Config**: All API URLs are defined in a single file (`client/src/config/apiConfig.js`).
- **Concurrent Execution**: Both client and server can be launched simultaneously from the root directory using `npm run dev`.

---

## 2. Technology Stack

| Layer | Technology / Library | Description |
| :--- | :--- | :--- |
| **Frontend Core** | React 19, Vite 8, React Router v7 | Fast Single Page Application (SPA) framework |
| **Frontend UI & Styling** | Bootstrap 5.3, React-Bootstrap 2.10, Lucide Icons, Custom CSS | Responsive layout, badges, icons, modals |
| **Backend Core** | Node.js, Express.js | REST API server with middleware architecture |
| **Database & ODM** | MongoDB, Mongoose | NoSQL database for users, properties, inquiries |
| **Security & Auth** | JWT (jsonwebtoken), bcryptjs, crypto | Password hashing, token signing, reset tokens |
| **Process Runner** | Concurrently 9.1 | Running client & server concurrently from root |

---

## 3. Folder & File Directory Structure

```text
code/
├── PROJECT_DOCUMENTATION.md         # Master Project Guide (THIS FILE)
├── PROJECT_NOTES.md                 # Important Auth & System Notes
├── API_DOCUMENTATION.md             # Complete REST API Specification Matrix
├── package.json                     # Root scripts & concurrently config
│
├── client/                          # React + Vite Frontend Application
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/                # AuthModal (Role tabs, Sign In/Register, Forgot Password)
│   │   │   ├── common/              # HeaderBanner, ScrollToTop
│   │   │   ├── footer/              # Extensive Zillow Footer disclosures
│   │   │   ├── map/                 # Interactive Map Preview modals
│   │   │   ├── navbar/              # Top Navbar with Profile Avatar & Logout Dropdown
│   │   │   ├── property/            # PropertyCard, PropertySection grid
│   │   │   └── search/              # HeroSearch bar & category switcher
│   │   ├── config/
│   │   │   └── apiConfig.js         # Centralized API Endpoints Map
│   │   ├── pages/
│   │   │   ├── Home/                # Homepage (/)
│   │   │   ├── Buy/                 # Split Map View for Sale (/buy)
│   │   │   ├── Rent/                # Split Map View for Rent (/rent)
│   │   │   ├── Sell/                # Zestimate Home Valuation (/sell)
│   │   │   ├── HomeLoans/           # Mortgage Rates & EMI Calculator (/home-loans)
│   │   │   ├── AgentFinder/         # Real Estate Agent Directory (/agent-finder)
│   │   │   ├── ManageRentals/       # Landlord Rental Management Dashboard (/manage-rentals)
│   │   │   ├── Admin/               # Admin Control Panel & AdminLogin (/admin, /admin/login)
│   │   │   ├── Auth/                # Password Reset Page (/reset-password/:token)
│   │   │   └── Saved/               # Wishlist Saved Homes (/saved)
│   │   ├── App.jsx                  # React Router Route Definitions
│   │   └── main.jsx                 # Client entry point
│   ├── package.json                 # Frontend dependencies
│   └── vite.config.js               # Vite configuration
│
└── server/                          # Backend Express + Node.js API Server
    ├── config/                      # Database connection (db.js)
    ├── controllers/                 # authController.js, propertyController.js
    ├── middleware/                  # authMiddleware.js, errorMiddleware.js
    ├── models/                      # User.js, Property.js Mongoose Schemas
    ├── routes/                      # authRoutes.js, propertyRoutes.js
    ├── package.json                 # Backend dependencies
    └── server.js                    # Express server entry point
```

---

## 4. Quick Start & How to Run

From the root directory (`code/`):

```bash
# 1. Install all dependencies across root, client, and server
npm install && cd client && npm install && cd ../server && npm install && cd ..

# 2. Run both Frontend (Vite) and Backend (Nodemon) concurrently
npm run dev
```

- **Frontend Application**: Running at `http://localhost:5173/`
- **Backend REST API**: Running at `http://localhost:5000/api`
- **Dedicated Admin Login**: Running at `http://localhost:5173/admin/login`

---

## 5. Authentication & User Session Management

> [!IMPORTANT]
> **LocalStorage Session Persistence Rules**
> 
> When a user logs in or registers through `AuthModal.jsx`, two items are stored in the browser's `localStorage`:
> 1. `zillow_token`: JWT Bearer Token string.
> 2. `zillow_user`: Complete User profile JSON object.

### Data Saved in LocalStorage (`zillow_user`):
```json
{
  "_id": "66ce8f12a3b90...",
  "name": "Jane Doe",
  "email": "jane@example.com",
  "role": "agent",
  "phone": "+1 555-0199",
  "licenseNumber": "DRE# 07492815",
  "token": "eyJhbGciOiJIUzI1Ni..."
}
```

### Auto-Header Profile State:
- `Navbar.jsx` checks `localStorage.getItem('zillow_user')` on mount.
- If logged in, the *"Sign In"* button is replaced by a **User Profile Avatar** (`"JD"`), Name, and Role Badge.
- Clicking the Avatar opens a dropdown menu with profile details, saved homes link, role-specific dashboard link, and a **Logout / Sign Out** button (which clears `localStorage`).

---

## 6. Role-Based Access Control (RBAC)

The application supports 3 distinct user roles:

1. **`buyer` (Home Buyer / Renter)**: Default role. Can search homes, filter listings, save favorite properties to wishlist, and submit tour inquiries.
2. **`agent` (Real Estate Agent / Landlord)**: Can list new properties for sale/rent, access landlord rental management dashboard, and receive buyer inquiries.
   - *Special Feature*: If an agent registers without providing a license number, the backend automatically generates a unique 8-digit license: `DRE# 0` + 7 random digits.
3. **`admin` (System Administrator)**: Access to property moderation, listing approval, inquiry logs, and executive control panel via `/admin` & `/admin/login`.

---

## 7. Database Schemas & Data Models

### 👤 User Schema (`server/models/User.js`)
```javascript
{
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true }, // Hashed with bcryptjs
  role: { type: String, enum: ["buyer", "agent", "admin"], default: "buyer" },
  phone: String,
  licenseNumber: String, // Auto-generated for agents if empty
  resetPasswordToken: String,
  resetPasswordExpire: Date,
  timestamps: true
}
```

### 🏠 Property Schema (`server/models/Property.js`)
```javascript
{
  title: { type: String, required: true },
  price: { type: Number, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  zipCode: { type: String, required: true },
  bedrooms: { type: Number, required: true },
  bathrooms: { type: Number, required: true },
  sqft: { type: Number, required: true },
  type: { type: String, enum: ["Single Family", "Townhouse", "Condo", "Multi-Family", "Land"] },
  listingStatus: { type: String, enum: ["For Sale", "For Rent", "Sold", "Pending"] },
  images: [String],
  description: String,
  agent: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  timestamps: true
}
```

---

## 8. Centralized API Endpoints Registry

All API URLs are centrally registered in [`client/src/config/apiConfig.js`](file:///Users/eiplmacmini/Desktop/documents/projects-new/real-estate/practice-project/code/client/src/config/apiConfig.js):

```javascript
import { API_ENDPOINTS } from '../config/apiConfig';

// Authentication Endpoints
API_ENDPOINTS.AUTH.REGISTER;        // POST /api/auth/register
API_ENDPOINTS.AUTH.LOGIN;           // POST /api/auth/login
API_ENDPOINTS.AUTH.FORGOT_PASSWORD; // POST /api/auth/forgot-password
API_ENDPOINTS.AUTH.RESET_PASSWORD(token); // PUT /api/auth/reset-password/:token

// Property Endpoints
API_ENDPOINTS.PROPERTIES.BASE;       // GET/POST /api/properties
API_ENDPOINTS.PROPERTIES.MAP_MARKERS;// GET /api/properties/map
API_ENDPOINTS.PROPERTIES.DETAILS(id);// GET /api/properties/:id
```

---

## 9. Implemented Core Features & Page Breakdown

1. **Header Navbar & Profile Dropdown**:
   - Centered Zillow logo.
   - Interactive Avatar circle with initials, user name, role badge, and Sign Out button.
2. **Auth Modal (`AuthModal.jsx`)**:
   - Role Segmented Control Tabs (**Home Buyer** vs **Real Estate Agent**).
   - Dynamic inputs (Name, Email, Password with Eye toggle, Phone, License).
   - Google Sign-In button.
   - Integrated **Forgot Password** view.
3. **Forgot & Reset Password System**:
   - `AuthModal` supports email submit for password reset link.
   - Dual-mode reset link generation: Console log & on-screen link for local testing + SMTP ready for production.
   - Dedicated [`ResetPassword.jsx`](file:///Users/eiplmacmini/Desktop/documents/projects-new/real-estate/practice-project/code/client/src/pages/Auth/ResetPassword.jsx) route (`/reset-password/:token`).
4. **Dedicated Admin Portal**:
   - Executive dark-themed Login page at [`/admin/login`](file:///Users/eiplmacmini/Desktop/documents/projects-new/real-estate/practice-project/code/client/src/pages/Admin/AdminLogin.jsx).
   - Full Control Panel Dashboard at `/admin` (Property management, Users list, Inquiries, System Settings).
5. **Interactive Split Map Views**:
   - `/buy` and `/rent` pages render map pin markers alongside property card grids.
6. **Instant Home Valuation (Zestimate)**:
   - `/sell` page valuation estimator calculator.
7. **Mortgage & Home Loans Calculator**:
   - `/home-loans` EMI & interest rate calculator.

---

## 10. Continuous Updates & Feature Change Log

*This section will automatically record all future updates, enhancements, and new feature additions to keep the documentation up-to-date.*

| Date | Feature / Update Added | Affected Files | Description |
| :--- | :--- | :--- | :--- |
| **2026-08-26** | **Concurrent Dev Scripts** | `package.json` | Added root `npm run dev` via `concurrently` to start client and server simultaneously. |
| **2026-08-26** | **Role Tabs & Modern Auth UI** | `AuthModal.jsx`, `AuthModal.css` | Redesigned AuthModal with Buyer/Agent role tabs, password eye toggle, and badge indicators. |
| **2026-08-26** | **Dedicated Admin Portal** | `AdminLogin.jsx`, `AdminLogin.css`, `App.jsx` | Created `/admin/login` page for secure Admin & Superadmin authentication. |
| **2026-08-26** | **Working MERN Auth Integration** | `authController.js`, `User.js`, `AuthModal.jsx` | Connected signup/signin forms to MongoDB with JWT token generation and LocalStorage storage. |
| **2026-08-26** | **Centralized API Config** | `apiConfig.js` | Centralized all API endpoints in `client/src/config/apiConfig.js`. |
| **2026-08-26** | **Profile Avatar & Logout Dropdown** | `Navbar.jsx`, `Navbar.css` | Implemented user profile avatar button, role badge dropdown, and logout handler in Navbar. |
| **2026-08-26** | **Agent License Auto-Generation** | `authController.js`, `AuthModal.jsx` | Added automatic `DRE# 0XXXXXXX` license number generation for agents. |
| **2026-08-26** | **Forgot & Reset Password System** | `authController.js`, `ResetPassword.jsx`, `App.jsx` | Implemented token-based password reset request and `/reset-password/:token` route. |
| **2026-08-26** | **Master Documentation Created** | `PROJECT_DOCUMENTATION.md` | Created comprehensive master documentation file for long-term project understanding. |
| **2026-08-26** | **Mandatory Documentation Policy** | `AGENTS.md` | Added strict development rule requiring AI agents to update `PROJECT_DOCUMENTATION.md` on every new feature addition. |
| **2026-08-26** | **Removed Superadmin Role** | `User.js`, `AdminLogin.jsx`, `Navbar.jsx` | Streamlined user roles to 3 roles (`buyer`, `agent`, `admin`) and removed superadmin concept. |
| **2026-08-26** | **Fixed Controller Error Handling** | `authController.js` | Resolved `next is not a function` error by providing fallback HTTP error JSON response handling. |
| **2026-08-26** | **Agent Dashboard Link in Dropdown** | `Navbar.jsx` | Added "Agent Dashboard" link in profile dropdown for agents, directing to `/admin`. |
| **2026-08-26** | **Restricted Users Tab in Admin** | `AdminLayout.jsx`, `Admin.jsx`, `AdminDashboard.jsx` | Hidden "Users & Agents" tab for agent role so that only Admin can view and manage user accounts. |
| **2026-08-26** | **Admin Login & Auto Redirection** | `AdminLogin.jsx` | Updated `/admin/login` page with REST API authentication and instant redirection to `/admin` dashboard. |
| **2026-08-26** | **Default Admin Auto-Seeding** | `seedAdmin.js`, `server.js` | Auto-seeded default admin account (`admin@gmail.com` / `admin@gmail.com`) into MongoDB database. |
| **2026-08-26** | **Live MongoDB Users Directory** | `authController.js`, `authRoutes.js`, `AdminUsers.jsx` | Connected Admin Users & Agents table to live MongoDB backend API (`GET /api/auth/users`) to display actual database accounts. |
| **2026-08-26** | **Full Admin User CRUD (Add/Edit/Delete)** | `authController.js`, `authRoutes.js`, `AdminUsers.jsx` | Added full user management features for Admin: Create user/agent modal, Edit user info modal, and Delete user confirmation. |
| **2026-08-26** | **My Profile Settings Page** | `AdminProfile.jsx`, `AdminProfile.css`, `AdminLayout.jsx` | Added dedicated "My Profile" tab in Admin portal allowing Agents and Admins to edit their Name, Email, Phone, License, and Security Password. |
| **2026-08-26** | **Profile Update Existing User Fix** | `AdminProfile.jsx`, `AdminLogin.jsx` | Fixed Profile submit to always send REST API update request for existing MongoDB account instead of local mock session fallback. |
| **2026-08-26** | **Button Hover Contrast Fix** | `index.css`, `AdminUsers.css`, `AdminUsers.jsx` | Fixed button text visibility on hover across Admin portal table action buttons and primary controls by enforcing clean white text and SVG icon contrast (`#ffffff !important`). |
| **2026-08-26** | **Root .gitignore Created** | `.gitignore` | Created comprehensive root `.gitignore` ignoring `node_modules`, `.env`, build artifacts (`dist/`), logs, and OS system files. |
| **2026-08-26** | **Git Cache Cleaned (`node_modules`)** | `.gitignore`, Git Repository | Executed `git rm -r --cached .` to remove tracked `node_modules` from Git index without deleting local files. |
| **2026-08-26** | **Local DB Backup Directory Created** | `server/db-backup/`, `.gitignore` | Dumped MongoDB `real-estate-db` into local `server/db-backup/` directory and added `server/db-backup/` to `.gitignore`. |
| **2026-08-27** | **Dynamic Admin User & Agent Counts** | `AdminUsers.jsx`, `AdminDashboard.jsx`, `AdminLayout.jsx` | Updated `/admin` page to dynamically fetch live MongoDB user/agent counts: added summary KPI cards & role filter pill badges in `AdminUsers`, dynamic agent & account counters on `AdminDashboard` KPI cards, and live nav item badge in `AdminLayout` sidebar. |
| **2026-08-27** | **User & Agent Search Functionality** | `AdminUsers.jsx`, `AdminLayout.jsx`, `Admin.jsx` | Implemented search across Name, Email, Phone, License Number, Account Role, and MongoDB ID, complete with inline clear search button, empty results state, and synchronization with top header search bar. |
| **2026-08-27** | **Search Bar Layout Positioning Fix** | `AdminUsers.css`, `AdminLayout.css`, `AdminUsers.jsx`, `AdminLayout.jsx` | Fixed CSS layout bug where clear button expanded search box containers by enforcing absolute positioning (`.clear-search-btn` and `.header-clear-search`). |
| **2026-08-27** | **Minimal & Functional System Settings** | `AdminSettings.jsx`, `AdminSettings.css` | Streamlined System Settings to minimal essential controls (General Config, Listing/Agent Security, Announcement Banner) with working `localStorage` persistence, Save confirmation alerts, and Reset to Defaults handler. |
| **2026-08-27** | **Listings Management Dynamic Data & KPI Counts** | `AdminProperties.jsx`, `AdminLayout.jsx` | Updated `/admin` Listings Management page with 10 rich sample properties, top KPI summary cards (Total Listings, For Sale, For Rent, Featured), live pill badges (`All`, `For Sale`, `For Rent`, `Pending`, `Draft`, `Featured`), `localStorage` persistence, and dynamic sidebar nav count. Removed Reset Sample Data button for clean production UI. |
| **2026-08-27** | **Property Preview & View Modal** | `AdminProperties.jsx`, `AdminProperties.css` | Implemented Property Preview modal triggered by the Eye (View) action button, displaying full property image, address, pricing, specs grid, views analytics, and listing agent info. |
| **2026-08-27** | **Removed Redundant Top Header Search Bar** | `AdminLayout.jsx` | Removed duplicate search input from the top Admin navbar to keep search focused inside dedicated table view controls (`AdminUsers`, `AdminProperties`). |
| **2026-08-27** | **MongoDB Properties Collection Sync** | `AdminProperties.jsx`, `seedProperties.js`, `server.js` | Updated `/admin` Listings Management page to fetch live MongoDB property documents directly via `API_ENDPOINTS.PROPERTIES.BASE`. Seeder updated to 10 full properties so MongoDB Compass and Admin UI reflect the exact same 10 property documents. |
| **2026-08-27** | **Homepage Admin Properties Binding & Code Cleanup** | `Home.jsx` | Connected `Homes For You in Top Markets` and `Trending Rental Homes` homepage sections to live Admin MongoDB property listings. Cleaned up obsolete hardcoded mock property arrays (`SAMPLE_PROPERTIES`, `RENTAL_PROPERTIES`) to make `Home.jsx` 100% dynamic. |
| **2026-08-27** | **Button Hover Effects Fix** | `Button.jsx`, `Button.css` | Fixed button hover text color bug on `Sign In` and `Buy/Sell/Rent a Home` feature cards by extracting styles from inline rules into dedicated CSS (`.zillow-btn-outline`), achieving smooth hover transitions (`background: #006aff`, `color: #ffffff`, subtle elevation shadow). |
| **2026-08-27** | **Homepage Buttons & Links Connectivity** | `FeatureCards.jsx`, `HeroSearch.jsx`, `PropertySection.jsx`, `Home.jsx` | Linked all homepage action buttons, search form, city pills, and guide cards to their respective routes (`/buy`, `/rent`, `/sell`, `/home-loans`, `/help`). |
| **2026-08-27** | **Open Map View Link to Buy Page** | `MapPreviewModal.jsx` | Linked the **Open Map View** button and interactive map preview banner directly to the interactive split map view page (`/buy`). |
| **2026-08-27** | **About Us Page Design Alignment & Consistency** | `AboutUs.jsx`, `AboutUs.css` | Standardized `/about-us` to follow the exact brand design system used across `Help.jsx`, `Home.jsx`, and `Sell.jsx` (Zillow primary blue `#006aff`, shared `<Button>` components, standard Bootstrap card grids, hover transitions, and `useNavigate` routing). |
| **2026-08-27** | **Rental Buildings 100% Dynamic Sync** | `RentalBuildings.jsx` | Verified and updated `/rental-buildings` page to be 100% dynamic, fetching live property listings directly from MongoDB database (`/api/properties`) with zero static mock fallback data. |
| **2026-08-27** | **Apartments & Houses For Rent Dynamic Admin Sync** | `ApartmentsForRent.jsx`, `HousesForRent.jsx` | Connected `/apartments-for-rent` and `/houses-for-rent` pages directly to live Admin MongoDB property listings (`API_ENDPOINTS.PROPERTIES.BASE`), removing static mock arrays. |
| **2026-08-27** | **All Real Estate Listing Pages Dynamic Sync** | `BrowseHomes.jsx`, `Foreclosures.jsx`, `OpenHouses.jsx`, `NewConstruction.jsx` | Connected `/browse-homes`, `/foreclosures`, `/open-houses`, and `/new-construction` pages directly to live Admin MongoDB property listings (`API_ENDPOINTS.PROPERTIES.BASE`), providing real-time property inventory and search/filter support. |
| **2026-08-27** | **Complete Codebase Mock Listing Arrays Cleanup** | `Buy.jsx`, `Rent.jsx` | Removed remaining static mock listing arrays (`BUY_PROPERTIES`, `RENT_PROPERTIES`) across split map view pages. Every single real estate route in the application is now 100% dynamic and powered directly by the Admin MongoDB database. |
| **2026-08-27** | **100% Dynamic Wishlist & Saved Homes System** | `wishlistService.js`, `PropertyCard.jsx`, `Navbar.jsx`, `Saved.jsx` | Created global `wishlistService.js` to manage saved homes in `localStorage` with real-time `CustomEvent` synchronization across `PropertyCard` heart toggles, `Navbar` live red badge count (`Saved (N)`), and `/saved` wishlist page with dynamic empty state and property grid. |
| **2026-08-27** | **Manage Rentals Landlord Portal Dynamic Sync** | `ManageRentals.jsx` | Connected `/manage-rentals` Landlord & Agent dashboard to live Admin MongoDB properties (`API_ENDPOINTS.PROPERTIES.BASE`), calculating real-time revenue stats, occupancy rate, and active lease statuses. |
| **2026-08-27** | **Dynamic Sell Page & Property Details View** | `Sell.jsx`, `PropertyDetails.jsx`, `PropertyCard.jsx`, `App.jsx` | Made `/sell` page 100% dynamic with live Zestimate valuation search, cash offer request modal, and Admin DB comps. Created `/property/:id` Property Details Page with photo gallery, specs grid, and agent tour request widget, linking all `PropertyCard` clicks sitewide to `/property/:id`. |
| **2026-08-27** | **Property Details Theme Redesign & Fullscreen Lightbox** | `PropertyDetails.jsx`, `PropertyDetails.css` | Styled `/property/:id` page according to Zillow brand system (`#006aff` theme, glassmorphism hero badges, interactive specs hover lift). Integrated interactive Fullscreen Image Lightbox Modal with keyboard arrow navigation, thumbnail strip, and image count counter. |
| **2026-08-27** | **Dynamic Agent Directory & Role Authorization** | `AgentFinder.jsx` | Connected `/agent-finder` directly to backend Auth API (`/api/auth/users`) and active user session (`zillow_user`), dynamically filtering directory cards to strictly display logged-in and registered real estate agents with DRE# license numbers and direct Call/Email CTA buttons. |















