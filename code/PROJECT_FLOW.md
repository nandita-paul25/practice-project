# 🗺️ Complete Real Estate Application System Architecture & Flow Guide

This document outlines the full end-to-end technical workflow, component routing, data flows, and administrative processes of the **MERN Stack Zillow Real Estate Web Application**.

---

## 📋 Table of Contents

1. [System Architecture & Data Flow](#1-system-architecture--data-flow)
2. [User Authentication & Role-Based Access Flow (RBAC)](#2-user-authentication--role-based-access-flow-rbac)
3. [Property Search, Filtering & Interactive Map Engine Flow](#3-property-search-filtering--interactive-map-engine-flow)
4. [MERN Blog & Guides Management Flow](#4-mern-blog--guides-management-flow)
5. [Landlord Rental Manager Dashboard Flow](#5-landlord-rental-manager-dashboard-flow)
6. [Leads & Tour Inquiries CRM Flow](#6-leads--tour-inquiries-crm-flow)
7. [Admin Panel Control & Inventory Management Flow](#7-admin-panel-control--inventory-management-flow)
8. [Centralized API & LocalStorage Fallback Flow](#8-centralized-api--localstorage-fallback-flow)

---

## 1. System Architecture & Data Flow

```mermaid
graph TD
    A["User / Browser (React 19 + Vite 8)"] -->|HTTP REST Requests| B["Express.js Server (Port 5000)"]
    B -->|Mongoose ODM| C[("MongoDB Database")]
    
    subgraph "Frontend Layer (client/)"
        A1["Homepage (/)"]
        A2["Buy & Rent Map Views (/buy, /rent)"]
        A3["Rental Manager (/manage-rentals)"]
        A4["Blog & Guides (/blogs, /blog/:id)"]
        A5["Admin Panel (/admin)"]
    end
    
    subgraph "Backend API Layer (server/)"
        B1["/api/auth (User Auth & Roles)"]
        B2["/api/properties (Property Inventory & Coordinates)"]
        B3["/api/blogs (Articles & Seeding)"]
        B4["/api/inquiries (Leads & Tour Requests)"]
      end
```

### Data Flow Process:
1. **User Interaction**: User visits a page or submits a form in the React SPA frontend.
2. **API Dispatch**: The request is routed via [`apiConfig.js`](file:///Users/eiplmacmini/Desktop/documents/projects-new/real-estate/practice-project/code/client/src/config/apiConfig.js) to the backend REST API (`/api/...`).
3. **Mongoose ODM & MongoDB**: Express controllers process request data, perform validation, and read/write to MongoDB schemas.
4. **Fallback Mechanism**: If the backend database is offline or unreachable, the frontend automatically falls back to `localStorage` caching so the user experience is never interrupted.

---

## 2. User Authentication & Role-Based Access Flow (RBAC)

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant AuthModal
    participant API as /api/auth
    participant Storage as LocalStorage
    participant Router as React Router

    User->>AuthModal: Click Sign In / Register
    AuthModal->>API: POST /api/auth/login or /register
    API-->>AuthModal: Return JWT Token & User Object (role: buyer/agent/admin)
    AuthModal->>Storage: Save 'zillow_token' & 'zillow_user'
    AuthModal->>Router: Update Navbar User Profile Avatar
    Note over User, Router: Admin pages (/admin) check role === 'admin' before rendering
```

### User Roles:
- **Buyer / Renter**: Can search listings, save wishlist homes (`/saved`), schedule property tours, and read blogs.
- **Landlord / Agent**: Can access `/manage-rentals` to track leases, rent payments, and list rental units.
- **Platform Admin**: Has full access to `/admin` to manage property inventory, published blog posts, incoming leads, and user roles.

---

## 3. Property Search, Filtering & Interactive Map Engine Flow

```mermaid
flowchart LR
    H["Homepage Hero Search"] -->|Query Params ?search=City| B["/buy or /rent Page"]
    B --> M["GoogleMapView Engine"]
    M -->|Viewport Change| Bounds["onBoundsChange (Bounds Event)"]
    Bounds --> Filter["Filter Properties within Bounds & Search"]
    Filter --> Cards["Update Right-Side Property Cards"]
    Cards -->|Hover/Click Card| Highlight["Highlight Map Price Pin & Show InfoWindow"]
```

### Key Workflow Features:
1. **Dual Engine Map Support**: Uses Google Maps JS API if `VITE_GOOGLE_MAPS_API_KEY` is defined; otherwise seamlessly falls back to OpenStreetMap (`react-leaflet`).
2. **Real-time Map Bounds Filtering**: As the user zooms or pans the map, the bounds (`north`, `south`, `east`, `west`) trigger real-time card filtering.
3. **Multi-Criterion Filters**: Filters by City/ZIP text, Price ranges (`$300k-$600k`, `$600k-$1M`, `$1M+`), Bedrooms (`2+ Beds`, `3+ Beds`), and Listing Type.

---

## 4. MERN Blog & Guides Management Flow

1. **Public Reading Flow**:
   - Homepage fetches recent guides from `/api/blogs`.
   - `/blogs` page displays category tabs (Buying, Selling, Renting, Market Trends), search input, and article cards.
   - Clicking an article opens `/blog/:id` with full rich content, author details, read time, and related articles.
2. **Admin CRUD Flow**:
   - Admin opens `/admin` ➔ **Blogs & Guides** tab.
   - Admin can add new blogs with title, category, author, excerpt, image, and content.
   - Admin can edit existing articles or delete outdated guides.

---

## 5. Landlord Rental Manager Dashboard Flow

```mermaid
stateDiagram-v2
    [*] --> ViewDashboard: Open /manage-rentals
    ViewDashboard --> AddRentalModal: Click "Add New Rental"
    AddRentalModal --> SaveAPI: Submit Address, Price, Beds, Tenant
    SaveAPI --> ViewDashboard: Update Table & Revenue KPIs
    
    ViewDashboard --> ManageLeaseModal: Click "Manage" on Row
    ManageLeaseModal --> UpdatePayment: Toggle PAID / PENDING
    ManageLeaseModal --> UpdateLease: Toggle ACTIVE / VACANT
    ManageLeaseModal --> DeleteRental: Click Delete Property
    UpdatePayment --> ViewDashboard: Recalculate Monthly Revenue & Occupancy %
```

---

## 6. Leads & Tour Inquiries CRM Flow

1. **Public Lead Capture**:
   - User opens any property page (`/property/:id`) and fills out *"Request a Tour"* or *"Contact Agent"*.
   - Payload is sent via `POST /api/inquiries`.
2. **Admin CRM Processing**:
   - Admin visits `/admin` ➔ **Leads & Tour Inquiries CRM**.
   - Incoming leads appear with badges (`New`, `In Contact`, `Closed`).
   - Admin can change status, send email replies, or remove leads.

---

## 7. Admin Panel Control & Inventory Management Flow

- **Dashboard Overview**: Displays real-time KPIs (Total Portfolio Volume, Active Listings count, Monthly Leads, Premier Agents count), Listing Views Growth chart, Inventory Breakdown bars, and recent lead feed.
- **Property Listings Management**: Table listing all properties, search/filter, mark featured star, view preview modal, edit property modal (with Map Latitude & Longitude inputs), and delete property.
- **Blogs Management**: Full blog post management.
- **Inquiries CRM**: Live lead tracking and response system.
- **User Directory**: View registered accounts and manage role assignments (`buyer`, `agent`, `admin`).

---

## 8. Centralized API & LocalStorage Fallback Flow

All API endpoints are centrally registered in [`apiConfig.js`](file:///Users/eiplmacmini/Desktop/documents/projects-new/real-estate/practice-project/code/client/src/config/apiConfig.js):
- `PROPERTIES.BASE`: `/api/properties`
- `BLOGS.BASE`: `/api/blogs`
- `INQUIRIES.BASE`: `/api/inquiries`
- `AUTH.LOGIN`: `/api/auth/login`

Every major page implements a dual data-fetching strategy:
1. **Attempt Primary REST API Call**: `fetch('/api/...')`
2. **On Error / Network Disconnect**: Fallback to `localStorage` cached data so pages load reliably under all network conditions.
