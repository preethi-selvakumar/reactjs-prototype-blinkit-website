import React from 'react';
import Navbar from '../components/Navbar';
import HomeBanner from '../components/HomeBanner';
import FeatureHighlight from '../components/FeatureHighlight';
import PopularCategories from '../components/PopularCategories';
import CustomerReview from '../components/CustomerReview';
import FAQSection from '../components/FAQSection';
import Footer from '../components/Footer';

// RegisterModal is currently your Login Form
import RegisterModal from '../components/RegisterModal';
// SignUpModal is the new Sign Up Form
import SignUpModal from '../components/SignUpModal';

// Context Imports
import { useAuth, useHomeModals } from "../context/AppContext"; // useAuth is also imported for completeness (e.g., if checking isLoading)
import TrendingProducts from '../components/TrendingProducts';

const Home = () => {
    // get modal states from context
    const {
        showRegisterModal, // State to show the SIGN UP form (SignUpModal.jsx)
        closeRegister,
        showLoginModal,    // State to show the LOGIN form (RegisterModal.jsx)
        closeLogin
    } = useHomeModals();

    // check loading state from useAuth, if implemented
    const { isLoading } = useAuth();

    // Loading state check for smooth experience
    if (isLoading) {
        return (
            <div className="loading-spinner-container">
                <div className="spinner">Loading...</div>
            </div>
        );
    }

    return (
        <div className="home-page-wrapper">
            {/* Main Page Content */}
            <Navbar />
            <HomeBanner />
            <FeatureHighlight />
            <PopularCategories />
            <TrendingProducts />
            <CustomerReview />
            <FAQSection />
            <Footer />

            {/* Modals (Rendered based on Context State) */}
            {/* 1. Login Modal Component (Mapped to showLoginModal) */}
            <RegisterModal
                // showLoginModal state controls this modal
                show={showLoginModal}
                handleClose={closeLogin}
            // switchToRegister logic is handled internally by RegisterModal.jsx using useHomeModals.switchToRegister
            />

            {/* 2. Sign Up Modal Component (Mapped to showRegisterModal) */}
            <SignUpModal
                // showRegisterModal state controls this modal
                show={showRegisterModal}
                handleClose={closeRegister}
            // switchToLogin logic is handled internally by SignUpModal.jsx using useHomeModals.switchToLogin
            />
        </div>
    );
};

export default Home;