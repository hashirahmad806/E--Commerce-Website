import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import GooeyNav from "./components/GooeyNav.jsx";
import ContactUs from "./pages/ContactUs.jsx";
import Home from "./pages/Home";
import React from "react";
import AuthForm from "./pages/AuthForm.jsx";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";
//import Footer from "./components/Footer";
import AboutUs from './pages/AboutUs';

const navItems = [
  { label: "Home", to: "/" },
  { label: "AboutUs", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Login", to: "/auth" }
];

function App() {
  return (
    <Router>
      <GooeyNav items={navItems} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/auth" element={<AuthForm />} />
      </Routes>
    </Router>
  );
}

export default App;
