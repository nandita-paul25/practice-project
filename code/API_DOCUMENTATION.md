# Zillow Real Estate Application - API Documentation & Database Schemas

This document contains the complete API specification, data models, field definitions, HTTP methods, request payloads, and query parameters for the MERN Stack Zillow Real Estate Web Application.

---

## Table of Contents
1. [Authentication & User Management APIs](#1-authentication--user-management-apis)
2. [Property Listings APIs](#2-property-listings-apis)
3. [Saved Homes & Wishlist APIs](#3-saved-homes--wishlist-apis)
4. [Inquiries & Tour Scheduling APIs](#4-inquiries--tour-scheduling-apis)
5. [Agent Directory & Reviews APIs](#5-agent-directory--reviews-apis)
6. [Home Valuation / Zestimate APIs](#6-home-valuation--zestimate-apis)
7. [Landlord & Rental Management APIs](#7-landlord--rental-management-apis)
8. [Complete API Endpoint Summary Table](#8-complete-api-endpoint-summary-table)

---

## 1. Authentication & User Management APIs (`/api/auth` & `/api/users`)

### 👤 User Model Schema (`User.js`)

```javascript
{
  _id: ObjectId,            // Unique User ID (Auto-generated)
  name: String,             // Required: Full Name
  email: String,            // Required, Unique, Lowercase: Email Address
  password: String,         // Required: Hashed Password (bcryptjs)
  phone: String,            // Optional: Phone Number
  role: String,             // Enum: ["buyer", "agent", "admin"] (Default: "buyer")
  profileImage: String,     // Optional: Profile Avatar Image URL
  bio: String,              // Optional: Bio / Professional summary (for Agents)
  specialties: [String],    // Optional: Array of agent specialties (e.g. ["Luxury Homes", "Commercial"])
  location: String,         // Optional: City & State (e.g. "San Francisco, CA")
  createdAt: Date,          // Timestamp
  updatedAt: Date           // Timestamp
}
```

### 🔗 Endpoints

#### 1.1 Register User
- **Method**: `POST`
- **Endpoint**: `/api/auth/register`
- **Access**: Public
- **Request Body**:
  ```json
  {
    "name": "Jane Doe",
    "email": "jane@example.com",
    "password": "secretpassword",
    "role": "buyer"
  }
  ```
- **Response** (`201 Created`):
  ```json
  {
    "_id": "64f8a123...",
    "name": "Jane Doe",
    "email": "jane@example.com",
    "role": "buyer",
    "token": "eyJhbGciOiJIUzI1Ni..."
  }
  ```

#### 1.2 Login User
- **Method**: `POST`
- **Endpoint**: `/api/auth/login`
- **Access**: Public
- **Request Body**:
  ```json
  {
    "email": "jane@example.com",
    "password": "secretpassword"
  }
  ```
- **Response** (`200 OK`):
  ```json
  {
    "_id": "64f8a123...",
    "name": "Jane Doe",
    "email": "jane@example.com",
    "role": "buyer",
    "token": "eyJhbGciOiJIUzI1Ni..."
  }
  ```

#### 1.3 Get Current User Profile
- **Method**: `GET`
- **Endpoint**: `/api/auth/me`
- **Access**: Private (`Bearer Token`)
- **Headers**: `Authorization: Bearer <JWT_TOKEN>`

#### 1.4 Update User Profile
- **Method**: `PUT`
- **Endpoint**: `/api/users/profile`
- **Access**: Private (`Bearer Token`)
- **Request Body**:
  ```json
  {
    "name": "Jane Doe",
    "phone": "+1 555-0199",
    "bio": "Experienced Bay Area real estate consultant",
    "profileImage": "https://example.com/avatar.jpg",
    "specialties": ["First-Time Buyers", "Luxury Condos"]
  }
  ```

---

## 2. Property Listings APIs (`/api/properties`)

### 🏠 Property Model Schema (`Property.js`)

```javascript
{
  _id: ObjectId,            // Unique Property ID (Auto-generated)
  title: String,            // Required: Listing Title
  description: String,      // Optional: Detailed property description
  price: Number,            // Required: Listing price (USD)
  address: String,          // Required: Street address
  city: String,             // Required: City name
  state: String,            // Required: State abbreviation (e.g. "CA")
  zipCode: String,          // Required: Postal Zip code
  coordinates: {            // Optional: Map marker position
    lat: Number,
    lng: Number
  },
  bedrooms: Number,         // Required: Bedroom count
  bathrooms: Number,        // Required: Bathroom count
  sqft: Number,             // Required: Square footage area
  type: String,             // Enum: ["Single Family", "Townhouse", "Condo", "Multi-Family", "Land"]
  listingStatus: String,    // Enum: ["For Sale", "For Rent", "Sold", "Pending"]
  category: String,         // Enum: ["Browse", "Foreclosure", "New Construction", "Rental Building", "Apartment", "House"]
  images: [String],         // Array of Image URLs
  features: [String],       // Array of amenities (e.g. ["Pool", "Garage", "Central AC", "Pet Friendly"])
  yearBuilt: Number,        // Optional: Year constructed
  openHouseDate: Date,      // Optional: Scheduled open house date/time
  agent: ObjectId,          // Reference to User Model (Role: Agent / Landlord)
  createdAt: Date,          // Timestamp
  updatedAt: Date           // Timestamp
}
```

### 🔗 Endpoints

#### 2.1 Get All Properties (Search & Filter)
- **Method**: `GET`
- **Endpoint**: `/api/properties`
- **Access**: Public
- **Query Parameters**:
  - `search` *(string)*: Full text search query
  - `city` *(string)*: City filter
  - `state` *(string)*: State filter
  - `listingStatus` *(string)*: `For Sale` | `For Rent` | `Sold` | `Pending`
  - `type` *(string)*: Property type filter
  - `category` *(string)*: Category tag filter
  - `minPrice` / `maxPrice` *(number)*: Price range filter
  - `bedrooms` / `bathrooms` *(number)*: Minimum bed/bath count filter
  - `page` *(number)*: Page index (Default: `1`)
  - `limit` *(number)*: Items per page (Default: `12`)

#### 2.2 Get Single Property Details
- **Method**: `GET`
- **Endpoint**: `/api/properties/:id`
- **Access**: Public
- **Response**: Full property object with populated `agent` info (`name`, `email`, `phone`, `profileImage`).

#### 2.3 Create Property Listing
- **Method**: `POST`
- **Endpoint**: `/api/properties`
- **Access**: Private (Role: `agent` or `admin`)
- **Request Body**:
  ```json
  {
    "title": "Modern Suburban Villa",
    "price": 750000,
    "address": "123 Maple Street",
    "city": "Austin",
    "state": "TX",
    "zipCode": "78701",
    "bedrooms": 4,
    "bathrooms": 3,
    "sqft": 2850,
    "type": "Single Family",
    "listingStatus": "For Sale",
    "category": "Browse",
    "images": ["https://images.unsplash.com/photo-1580587771525-78b9dba3b914"],
    "features": ["Swimming Pool", "2-Car Garage", "Solar Panels"],
    "description": "Stunning modern home with updated kitchen and spacious backyard."
  }
  ```

#### 2.4 Update Property Listing
- **Method**: `PUT`
- **Endpoint**: `/api/properties/:id`
- **Access**: Private (Property Owner Agent or Admin)

#### 2.5 Delete Property Listing
- **Method**: `DELETE`
- **Endpoint**: `/api/properties/:id`
- **Access**: Private (Property Owner Agent or Admin)

#### 2.6 Get Map Marker Pins
- **Method**: `GET`
- **Endpoint**: `/api/properties/map`
- **Access**: Public
- **Response**: Lightweight JSON array of markers for map components (`Buy.jsx`, `Rent.jsx` split views):
  ```json
  [
    {
      "_id": "64f8b...",
      "title": "Modern Suburban Villa",
      "price": 750000,
      "listingStatus": "For Sale",
      "coordinates": { "lat": 30.2672, "lng": -97.7431 }
    }
  ]
  ```

---

## 3. Saved Homes & Wishlist APIs (`/api/saved-homes`)

### ❤️ SavedHome Model Schema (`SavedHome.js`)

```javascript
{
  _id: ObjectId,            // Unique Saved Entry ID
  user: ObjectId,           // Required: Ref to User Model
  property: ObjectId,       // Required: Ref to Property Model
  createdAt: Date           // Timestamp
}
```

### 🔗 Endpoints

#### 3.1 Get User Wishlist
- **Method**: `GET`
- **Endpoint**: `/api/saved-homes`
- **Access**: Private (`Bearer Token`)
- **Response**: List of saved property objects populated with property details.

#### 3.2 Save a Property
- **Method**: `POST`
- **Endpoint**: `/api/saved-homes/:propertyId`
- **Access**: Private (`Bearer Token`)

#### 3.3 Remove Saved Property
- **Method**: `DELETE`
- **Endpoint**: `/api/saved-homes/:propertyId`
- **Access**: Private (`Bearer Token`)

---

## 4. Inquiries & Tour Scheduling APIs (`/api/inquiries`)

### 📩 Inquiry Model Schema (`Inquiry.js`)

```javascript
{
  _id: ObjectId,            // Unique Inquiry ID
  property: ObjectId,       // Required: Ref to Property Model
  agent: ObjectId,          // Required: Ref to User Model (Recipient Agent)
  buyer: ObjectId,          // Optional: Ref to User Model (Sender if logged in)
  name: String,             // Required: Sender Name
  email: String,            // Required: Sender Email
  phone: String,            // Optional: Sender Phone Number
  message: String,          // Required: Inquiry message body
  tourDate: Date,           // Optional: Scheduled in-person / video tour date
  inquiryType: String,      // Enum: ["Contact Agent", "Schedule Tour", "Ask Question"]
  status: String,           // Enum: ["New", "Contacted", "Closed"] (Default: "New")
  createdAt: Date           // Timestamp
}
```

### 🔗 Endpoints

#### 4.1 Submit Inquiry / Tour Request
- **Method**: `POST`
- **Endpoint**: `/api/inquiries`
- **Access**: Public / Private
- **Request Body**:
  ```json
  {
    "propertyId": "64f8b...",
    "name": "Alex Smith",
    "email": "alex@example.com",
    "phone": "+1 555-0144",
    "message": "Hi, I would like to schedule an in-person tour for this property.",
    "tourDate": "2026-09-01T14:00:00Z",
    "inquiryType": "Schedule Tour"
  }
  ```

#### 4.2 Get Agent's Received Inquiries
- **Method**: `GET`
- **Endpoint**: `/api/inquiries/agent`
- **Access**: Private (Role: `agent`)

#### 4.3 Update Inquiry Status
- **Method**: `PUT`
- **Endpoint**: `/api/inquiries/:id/status`
- **Access**: Private (Role: `agent`)
- **Request Body**: `{ "status": "Contacted" }`

---

## 5. Agent Directory & Reviews APIs (`/api/agents` & `/api/reviews`)

### ⭐️ Review Model Schema (`Review.js`)

```javascript
{
  _id: ObjectId,            // Unique Review ID
  agent: ObjectId,          // Required: Ref to User Model (Agent being reviewed)
  user: ObjectId,           // Required: Ref to User Model (Reviewer)
  rating: Number,           // Required: Rating (1 to 5)
  comment: String,          // Optional: Review text
  createdAt: Date           // Timestamp
}
```

### 🔗 Endpoints

#### 5.1 Get Agent Directory
- **Method**: `GET`
- **Endpoint**: `/api/agents`
- **Access**: Public
- **Query Parameters**: `location`, `name`, `specialty`, `page`, `limit`

#### 5.2 Get Agent Details & Reviews
- **Method**: `GET`
- **Endpoint**: `/api/agents/:id`
- **Access**: Public

#### 5.3 Post Review for Agent
- **Method**: `POST`
- **Endpoint**: `/api/agents/:id/reviews`
- **Access**: Private (`Bearer Token`)
- **Request Body**:
  ```json
  {
    "rating": 5,
    "comment": "Extremely responsive and helped us win our dream house!"
  }
  ```

---

## 6. Home Valuation / Zestimate APIs (`/api/valuation`)

### 🔗 Endpoints

#### 6.1 Get Automated Property Valuation Estimate
- **Method**: `POST`
- **Endpoint**: `/api/valuation/estimate`
- **Access**: Public
- **Request Body**:
  ```json
  {
    "address": "456 Oak Avenue",
    "city": "San Jose",
    "state": "CA",
    "zipCode": "95112",
    "bedrooms": 3,
    "bathrooms": 2,
    "sqft": 1800,
    "type": "Single Family"
  }
  ```
- **Response**:
  ```json
  {
    "estimatedValue": 1250000,
    "valueRangeLow": 1180000,
    "valueRangeHigh": 1320000,
    "comparablePropertiesCount": 5
  }
  ```

---

## 7. Landlord & Rental Management APIs (`/api/rentals`)

### 🏢 Lease Model Schema (`Lease.js`)

```javascript
{
  _id: ObjectId,            // Unique Lease Record ID
  landlord: ObjectId,       // Required: Ref to User Model
  property: ObjectId,       // Required: Ref to Property Model
  tenantName: String,       // Required: Tenant full name
  tenantEmail: String,      // Required: Tenant email
  monthlyRent: Number,      // Required: Monthly rent amount
  leaseStartDate: Date,     // Required: Start of lease agreement
  leaseEndDate: Date,       // Required: End of lease agreement
  paymentStatus: String,    // Enum: ["Paid", "Pending", "Overdue"] (Default: "Paid")
  createdAt: Date           // Timestamp
}
```

### 🔗 Endpoints

#### 7.1 Get Landlord Dashboard Metrics
- **Method**: `GET`
- **Endpoint**: `/api/rentals/dashboard`
- **Access**: Private (Landlord / Agent)
- **Response**:
  ```json
  {
    "totalUnits": 12,
    "occupiedUnits": 10,
    "vacantUnits": 2,
    "monthlyRevenue": 28500,
    "pendingPayments": 1
  }
  ```

#### 7.2 Get Lease Records
- **Method**: `GET`
- **Endpoint**: `/api/rentals/leases`
- **Access**: Private (Landlord / Agent)

#### 7.3 Create New Lease Record
- **Method**: `POST`
- **Endpoint**: `/api/rentals/leases`
- **Access**: Private (Landlord / Agent)

---

## 8. Complete API Endpoint Summary Table

| Category | HTTP Method | Endpoint URL | Description | Access Level |
| :--- | :--- | :--- | :--- | :--- |
| **Auth** | `POST` | `/api/auth/register` | Register new user account | Public |
| **Auth** | `POST` | `/api/auth/login` | Authenticate user & get JWT | Public |
| **Auth** | `GET` | `/api/auth/me` | Fetch logged-in user profile | Private |
| **User** | `PUT` | `/api/users/profile` | Update user details/bio | Private |
| **Properties**| `GET` | `/api/properties` | Search & filter property list | Public |
| **Properties**| `GET` | `/api/properties/:id` | Get property details | Public |
| **Properties**| `POST` | `/api/properties` | Create new property listing | Private (Agent) |
| **Properties**| `PUT` | `/api/properties/:id` | Update property listing | Private (Agent) |
| **Properties**| `DELETE` | `/api/properties/:id` | Delete property listing | Private (Agent) |
| **Properties**| `GET` | `/api/properties/map` | Get map pins for interactive view | Public |
| **Saved** | `GET` | `/api/saved-homes` | Get user saved wishlist | Private |
| **Saved** | `POST` | `/api/saved-homes/:propertyId` | Save property to wishlist | Private |
| **Saved** | `DELETE` | `/api/saved-homes/:propertyId` | Remove from saved wishlist | Private |
| **Inquiries** | `POST` | `/api/inquiries` | Submit contact or tour request | Public / Private |
| **Inquiries** | `GET` | `/api/inquiries/agent` | Get inquiries received by agent | Private (Agent) |
| **Inquiries** | `PUT` | `/api/inquiries/:id/status` | Update inquiry status | Private (Agent) |
| **Agents** | `GET` | `/api/agents` | List agents directory | Public |
| **Agents** | `GET` | `/api/agents/:id` | Get agent profile & reviews | Public |
| **Reviews** | `POST` | `/api/agents/:id/reviews` | Submit review for an agent | Private |
| **Valuation** | `POST` | `/api/valuation/estimate` | Calculate home Zestimate value | Public |
| **Rentals** | `GET` | `/api/rentals/dashboard` | Landlord summary analytics | Private (Landlord) |
| **Rentals** | `GET` | `/api/rentals/leases` | Get active tenant lease records | Private (Landlord) |
| **Rentals** | `POST` | `/api/rentals/leases` | Add new lease record | Private (Landlord) |
