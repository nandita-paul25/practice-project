import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/common/ScrollToTop';
import Home from './pages/Home/Home';
import Buy from './pages/Buy/Buy';
import Rent from './pages/Rent/Rent';
import Sell from './pages/Sell/Sell';
import HomeLoans from './pages/HomeLoans/HomeLoans';
import AgentFinder from './pages/AgentFinder/AgentFinder';
import ManageRentals from './pages/ManageRentals/ManageRentals';
import Advertise from './pages/Advertise/Advertise';
import Help from './pages/Help/Help';
import Saved from './pages/Saved/Saved';
import AboutUs from './pages/AboutUs/AboutUs';
import Press from './pages/Press/Press';
import InvestorRelations from './pages/InvestorRelations/InvestorRelations';
import BrowseHomes from './pages/BrowseHomes/BrowseHomes';
import Foreclosures from './pages/Foreclosures/Foreclosures';
import OpenHouses from './pages/OpenHouses/OpenHouses';
import NewConstruction from './pages/NewConstruction/NewConstruction';
import RentalBuildings from './pages/RentalBuildings/RentalBuildings';
import ApartmentsForRent from './pages/ApartmentsForRent/ApartmentsForRent';
import HousesForRent from './pages/HousesForRent/HousesForRent';
import PropertyDetails from './pages/PropertyDetails/PropertyDetails';
import Admin from './pages/Admin/Admin';
import AdminLogin from './pages/Admin/AdminLogin';
import { ResetPassword } from './pages/ResetPassword/ResetPassword';
import Blogs from './pages/Blogs/Blogs';
import BlogDetails from './pages/BlogDetails/BlogDetails';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/buy" element={<Buy />} />
        <Route path="/rent" element={<Rent />} />
        <Route path="/sell" element={<Sell />} />
        <Route path="/home-loans" element={<HomeLoans />} />
        <Route path="/agent-finder" element={<AgentFinder />} />
        <Route path="/manage-rentals" element={<ManageRentals />} />
        <Route path="/advertise" element={<Advertise />} />
        <Route path="/help" element={<Help />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blog/:id" element={<BlogDetails />} />
        <Route path="/saved" element={<Saved />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/press" element={<Press />} />
        <Route path="/investor-relations" element={<InvestorRelations />} />
        <Route path="/browse-homes" element={<BrowseHomes />} />
        <Route path="/foreclosures" element={<Foreclosures />} />
        <Route path="/open-houses" element={<OpenHouses />} />
        <Route path="/new-construction" element={<NewConstruction />} />
        <Route path="/rental-buildings" element={<RentalBuildings />} />
        <Route path="/apartments-for-rent" element={<ApartmentsForRent />} />
        <Route path="/houses-for-rent" element={<HousesForRent />} />
        <Route path="/property/:id" element={<PropertyDetails />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
