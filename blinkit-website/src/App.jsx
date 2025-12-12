import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Blogs from './pages/Blogs';
import ContactUs from './pages/ContactUs';
import AboutUs from './pages/AboutUs';
import Categories from './pages/Categories';
import WishlistPage from './pages/Wishlist';
import ProductDescriptionPage from './pages/ProductDescription';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Payment from './pages/Payment';
import Thankyou from './pages/Thankyou';
import HelpPage from './pages/Help';
import ShopNow from './pages/ShopNow';
import MyAccountPage from "./pages/MyAccountPage";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/product-details/:id" element={<ProductDescriptionPage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/thankyou" element={<Thankyou />} />
        <Route path="/help" element={<HelpPage />} />
        <Route path="/shopnow" element={<ShopNow />} />
        <Route path="/my-account/*" element={<MyAccountPage />} />
      </Routes>
    </Router>
  );
};

export default App;