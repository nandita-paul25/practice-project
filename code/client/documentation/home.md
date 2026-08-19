# Documentation - Zillow Web Application Project

## 1. Project Overview
Yeh project ek **Zillow-Inspired Real Estate Web Application** ka React UI implementation hai. Isme Zillow Homepage ke saath-saath **Buy** (Split Map View), **Rent** (Split Map View), **Sell**, **Home Loans**, **Agent Finder**, **Manage Rentals**, **Advertise**, **Help**, **Saved Homes**, **Browse Homes**, **Foreclosures**, **Open Houses**, **New Construction**, **Rental Buildings**, **Apartments for Rent**, **Houses for Rent**, **About Us**, **Press**, aur **Investor Relations** pages bhi React Router se connected banaye gaye hain.

---

## 2. Directory & Folder Structure
Project ka directory structure User ki requirement ke anusar is tarah organize kiya gaya hai:

```text
code/client/
├── documentation/
│   └── home.md                     # Detailed project documentation (This File)
└── src/
    ├── assets/                     # Images aur static graphics assets
    ├── components/
    │   ├── auth/
    │   │   ├── AuthModal.jsx        # Sign In / Register popup modal component
    │   │   └── AuthModal.css        # Auth modal styling
    │   ├── common/
    │   │   ├── HeaderBanner.jsx     # Top announcement header banner component
    │   │   └── ScrollToTop.jsx      # Instant route scroll-to-top handler
    │   ├── footer/
    │   │   ├── Footer.jsx           # Extensive Zillow bottom footer links & disclosures
    │   │   └── Footer.css           # Footer layout styling
    │   ├── map/
    │   │   ├── MapPreviewModal.jsx   # Map preview section with property pins
    │   │   └── MapPreviewModal.css   # Map section styling
    │   ├── navbar/
    │   │   ├── Navbar.jsx           # Top sticky header bar with centered logo
    │   │   └── Navbar.css           # Navbar styling & flex layout
    │   ├── property/
    │   │   ├── FeatureCards.jsx      # Buy / Sell / Rent action cards component
    │   │   ├── FeatureCards.css      # Feature cards layout styling
    │   │   ├── PropertyCard.jsx      # Individual listing card component
    │   │   ├── PropertySection.jsx   # Property listings grid container
    │   │   └── Property.css          # Listing cards & grid styling
    │   ├── search/
    │   │   ├── HeroSearch.jsx       # Hero section search bar & tab switcher
    │   │   └── HeroSearch.css       # Hero section CSS
    │   └── ui/
    │       ├── Button.jsx           # Reusable custom Button component (React-Bootstrap)
    │       └── Card.jsx             # Reusable Card primitive (React-Bootstrap)
    └── pages/
        ├── AboutUs/
        │   ├── AboutUs.jsx          # About Us static info page (/about-us)
        │   └── AboutUs.css          # About Us styling
        ├── Advertise/
        │   ├── Advertise.jsx        # Premier Agent & Media Advertising page (/advertise)
        │   └── Advertise.css        # Advertise styling
        ├── AgentFinder/
        │   ├── AgentFinder.jsx      # Real Estate Agents Directory (/agent-finder)
        │   └── AgentFinder.css      # Agent Finder styling
        ├── ApartmentsForRent/
        │   ├── ApartmentsForRent.jsx# Apartments for Rent page (/apartments-for-rent)
        │   └── ApartmentsForRent.css# Apartments for Rent styling
        ├── BrowseHomes/
        │   ├── BrowseHomes.jsx      # Browse Homes listings page (/browse-homes)
        │   └── BrowseHomes.css      # Browse Homes styling
        ├── Buy/
        │   ├── Buy.jsx              # Buy Split-Screen Interactive Map View (/buy)
        │   └── Buy.css              # Buy split layout styling
        ├── Foreclosures/
        │   ├── Foreclosures.jsx     # Foreclosures & Bank REO page (/foreclosures)
        │   └── Foreclosures.css     # Foreclosures styling
        ├── Help/
        │   ├── Help.jsx             # Support Center & FAQ Hub page (/help)
        │   └── Help.css             # Help styling
        ├── Home/
        │   ├── Home.jsx             # Main Zillow Homepage page container (/)
        │   └── Home.css             # Homepage global section styles
        ├── HomeLoans/
        │   ├── HomeLoans.jsx        # Mortgage Rates & EMI Calculator page (/home-loans)
        │   └── HomeLoans.css        # Home Loans styling
        ├── HousesForRent/
        │   ├── HousesForRent.jsx    # Single Family Houses for Rent (/houses-for-rent)
        │   └── HousesForRent.css    # Houses for Rent styling
        ├── InvestorRelations/
        │   ├── InvestorRelations.jsx# Investor relations & financial reports page (/investor-relations)
        │   └── InvestorRelations.css# Investor relations styling
        ├── ManageRentals/
        │   ├── ManageRentals.jsx    # Landlord Rental Management Dashboard (/manage-rentals)
        │   └── ManageRentals.css    # Manage Rentals styling
        ├── NewConstruction/
        │   ├── NewConstruction.jsx  # New Construction builds page (/new-construction)
        │   └── NewConstruction.css  # New Construction styling
        ├── OpenHouses/
        │   ├── OpenHouses.jsx       # Open Houses weekend tour schedule (/open-houses)
        │   └── OpenHouses.css       # Open Houses styling
        ├── Press/
        │   ├── Press.jsx            # Newsroom & press releases page (/press)
        │   └── Press.css            # Press styling
        ├── Rent/
        │   ├── Rent.jsx             # Rent Split-Screen Interactive Map View (/rent)
        │   └── Rent.css             # Rent split layout styling
        ├── RentalBuildings/
        │   ├── RentalBuildings.jsx  # Luxury Managed Rental Buildings page (/rental-buildings)
        │   └── RentalBuildings.css  # Rental Buildings styling
        ├── Saved/
        │   ├── Saved.jsx            # Saved Homes & Saved Searches Wishlist (/saved)
        │   └── Saved.css            # Saved page styling
        └── Sell/
            ├── Sell.jsx             # Home Valuation Estimate & Selling Options (/sell)
            └── Sell.css             # Sell page styling
```

---

## 3. Installed Packages & Dependencies
1. **`react` & `react-dom`**: Core React framework.
2. **`react-router-dom`**: Multi-page routing (`BrowserRouter`, `Routes`, `Route`, `Link`).
3. **`bootstrap` & `react-bootstrap`**: Responsive grid system (Container, Row, Col), Navbar, Offcanvas, Modal, Forms, Badges, Table ke liye.
4. **`lucide-react`**: Zillow-style modern UI icons (Home, Search, Heart, User, Menu, MapPin, Building2, Megaphone, HelpCircle, Table).

---

## 4. Routes Overview (`App.jsx`)

| Route Path | Component Page | Description |
| :--- | :--- | :--- |
| `/` | `Home.jsx` | Main Zillow Homepage UI |
| `/buy` | `Buy.jsx` | **Interactive Split-Screen Map View** (Left: Price Pins Map, Right: Homes for Sale) |
| `/rent` | `Rent.jsx` | **Interactive Split-Screen Map View** (Left: Rental Pins Map, Right: Rentals List) |
| `/sell` | `Sell.jsx` | Instant Home Valuation Zestimate® Calculator & Seller Options |
| `/home-loans` | `HomeLoans.jsx` | Today's Mortgage Rates & Interactive EMI Calculator |
| `/agent-finder` | `AgentFinder.jsx` | Premier Real Estate Agents Directory & Reviews |
| `/manage-rentals` | `ManageRentals.jsx` | **Landlord Rental Management Dashboard** (Lease tracking, rent collection, occupancy) |
| `/advertise` | `Advertise.jsx` | Premier Agent Marketing & Multifamily ad solutions |
| `/help` | `Help.jsx` | Zillow Help & Support Knowledge Base Center |
| `/saved` | `Saved.jsx` | **Saved Homes Wishlist & Saved Search Alerts** |
| `/browse-homes` | `BrowseHomes.jsx` | Active property listings with filters |
| `/foreclosures` | `Foreclosures.jsx` | Bank-owned REO properties and auction deals |
| `/open-houses` | `OpenHouses.jsx` | Weekend open houses schedule and live tour times |
| `/new-construction` | `NewConstruction.jsx` | Newly built homes and master planned communities |
| `/rental-buildings` | `RentalBuildings.jsx` | Luxury apartment complexes and managed rental communities |
| `/apartments-for-rent` | `ApartmentsForRent.jsx` | Verified apartment listings |
| `/houses-for-rent` | `HousesForRent.jsx` | Single-family rental houses |
| `/about-us` | `AboutUs.jsx` | Company mission, monthly user statistics, and core values |
| `/press` | `Press.jsx` | Newsroom and press releases |
| `/investor-relations` | `InvestorRelations.jsx` | Stock information and downloadable SEC filings |

---

## 5. How to Run the Project

```bash
# Navigate into the client directory
cd client

# Install dependencies
npm install

# Run the development server
npm run dev

# Build for production
npm run build
```

Dev server `http://localhost:5173/` par live run kar raha hai!
