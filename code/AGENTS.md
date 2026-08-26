# AGENTS.md - Project Context & Guidelines for AI Agents

Welcome! This repository contains a **MERN Stack Zillow-Inspired Real Estate Web Application**.

---

## 1. Project Overview & MERN Architecture

- **Project Type**: Full-Stack MERN (MongoDB, Express, React, Node.js) Real Estate Web Application
- **Frontend (`client/`)**: React 19 (JSX) + Vite 8 + React Router v7 + Bootstrap 5 / React-Bootstrap 2 + Lucide React
- **Backend (`server/` - Target Structure)**: Node.js + Express.js API server connected to MongoDB (Mongoose)
- **Database**: MongoDB (Properties, Users, Saved Homes, Inquiries, Reviews)

---

## 2. Directory Structure

```text
code/
├── AGENTS.md                       # Main AI Agent context & guidelines
├── client/                         # Frontend React + Vite application
│   ├── documentation/
│   │   └── home.md                 # Project & UI route documentation
│   ├── public/                     # Static public assets
│   ├── src/
│   │   ├── assets/                 # Graphics & images
│   │   ├── components/             # Reusable UI components
│   │   │   ├── auth/               # AuthModal (Sign In / Register)
│   │   │   ├── common/             # HeaderBanner, ScrollToTop
│   │   │   ├── footer/             # Footer links & disclosures
│   │   │   ├── map/                # MapPreviewModal & pin previews
│   │   │   ├── navbar/             # Main navigation header
│   │   │   ├── property/           # FeatureCards, PropertyCard, PropertySection
│   │   │   ├── search/             # HeroSearch bar & category tabs
│   │   │   └── ui/                 # Reusable UI primitives (Button, Card)
│   │   └── pages/                  # React Router page components
│   │       ├── Home/               # Main Homepage (/)
│   │       ├── Buy/                # Interactive Split Map View (/buy)
│   │       ├── Rent/               # Interactive Split Map View (/rent)
│   │       ├── Sell/               # Valuation Zestimate® Calculator (/sell)
│   │       ├── HomeLoans/          # Mortgage & EMI Calculator (/home-loans)
│   │       ├── AgentFinder/        # Agent Directory (/agent-finder)
│   │       ├── ManageRentals/      # Landlord Rental Dashboard (/manage-rentals)
│   │       ├── Advertise/          # Premier Agent Ads (/advertise)
│   │       ├── Help/               # Support Hub (/help)
│   │       ├── Saved/              # Saved Wishlist (/saved)
│   │       └── ...                 # Additional property & static pages
│   ├── package.json                # Frontend dependencies
│   └── vite.config.js              # Vite configuration
└── server/                         # Backend Express + Node.js + MongoDB API (Target)
    ├── config/                     # DB connection & environment setup
    ├── controllers/                # Property, User, Auth API controllers
    ├── models/                     # Mongoose Schemas (Property, User, Review, Inquiry)
    ├── routes/                     # Express REST API endpoint routes
    ├── middleware/                 # Auth JWT & error handling middleware
    ├── package.json                # Backend dependencies
    └── server.js                   # Node Express server entry point
```

---

## 3. Technology Stack

| Layer | Technologies / Dependencies |
| :--- | :--- |
| **Frontend Core** | React 19, Vite 8, React Router DOM 7 |
| **Frontend Styling & UI** | Bootstrap 5.3, React-Bootstrap 2.10, Lucide Icons, CSS Modules |
| **Backend Core (MERN)** | Node.js, Express.js |
| **Database & ODM** | MongoDB, Mongoose |
| **Authentication & Security** | JWT (JSON Web Tokens), bcryptjs, cors, dotenv |

---

## 4. Key Commands

### Frontend (`client/`)
```bash
cd client
npm install
npm run dev      # Starts Vite dev server (http://localhost:5173)
npm run lint     # Runs ESLint
npm run build    # Production build
```

### Backend (`server/` - when created)
```bash
cd server
npm install
npm run dev      # Starts nodemon Express server (e.g. http://localhost:5000)
```

---

## 5. Development Conventions & Guidelines for AI Agents

When working on this repository, follow these rules:

1. **Full-Stack MERN Alignment**:
   - Keep frontend client code in `client/` and backend API server code in `server/`.
   - Maintain clear separation of concerns: API calls from React components should hit backend REST API endpoints (`/api/properties`, `/api/auth`, `/api/users`, etc.).
2. **Frontend Styling & Organization**:
   - Co-locate CSS files alongside component `.jsx` files (e.g. `Navbar.jsx` + `Navbar.css`).
   - Use React-Bootstrap grid system (`Container`, `Row`, `Col`) and Lucide React icons.
3. **Route Management**:
   - Update frontend routes in [`client/src/App.jsx`](file:///Users/eiplmacmini/Desktop/documents/projects-new/real-estate/practice-project/code/client/src/App.jsx).
   - Ensure backend API endpoints are clean, RESTful, and properly handled with Express router modules.
4. **Data Schemas & APIs**:
   - Design MongoDB models using Mongoose for Property listings, Users, Saved Homes, and Inquiries.
   - Maintain consistent API JSON response structures across all endpoints.
5. **No Breaking Changes**: Preserve existing page routes and component structure when adding new features or backend integrations.
6. **Mandatory Documentation Synchronization**: Whenever any new feature, functionality, API endpoint, schema change, or UI component is added or modified in the codebase, the AI Agent **MUST ALWAYS** update [`PROJECT_DOCUMENTATION.md`](file:///Users/eiplmacmini/Desktop/documents/projects-new/real-estate/practice-project/code/PROJECT_DOCUMENTATION.md) (specifically Section 10 - Continuous Updates & Feature Change Log, as well as updating relevant schema and API endpoint sections). This keeps the documentation fully accurate and complete for future reference.

