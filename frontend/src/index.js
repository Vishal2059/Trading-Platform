import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import HomePage from "./landing_page/Home/HomePage";
import AboutPage from "./landing_page/About/AboutPage";
import Account from "./landing_page/Signup/Account"; 
import PricingPage from "./landing_page/Pricing/PricingPage";
import ProductPage from "./landing_page/Products/ProductPage";
import SupportPage from "./landing_page/Support/SupportPage";
import Navbar from "./landing_page/Navbar";
import Footer from "./landing_page/Footer";
import NotFound from "./landing_page/NotFound";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
  <Navbar/>
    <Routes>
      <Route path="/" element={<HomePage />} />
       <Route path="/account" element={<Account />} />
      <Route path="/About" element={<AboutPage />} />
      <Route path="/Pricing" element={<PricingPage />} />
      <Route path="/Product" element={<ProductPage />} />
      <Route path="/Support" element={<SupportPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  <Footer/>
  </BrowserRouter>
);
