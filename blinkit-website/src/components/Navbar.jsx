import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { IoSearch, IoMenu, IoClose, IoNotificationsOutline, IoHeadsetOutline } from 'react-icons/io5';
import { FiShoppingCart, FiHeart } from 'react-icons/fi';

// context imports
import { useAuth, useHomeModals, useWishlist, useCart } from "../context/AppContext";

// image imports
import mainLogo from '../assets/images/delivery-partner-logo.png';
import profileImage from '../assets/images/user-profile-image.jpg';

// notification alert bar component
const NotificationAlertBar = ({ handleClose }) => (
    <div className="notification-alert-bar">
        <div className="container-fluid notification-alert-inner">
            <div className="notification-content-wrapper">
                <p className="notification-alert-line">
                    <span className="notification-alert-title">Order Delivered :</span> Your order has been delivered successfully!
                </p>
                <p className="notification-alert-line">
                    Delivered! Hope you enjoy your purchase.
                </p>
                <p className="notification-alert-line">
                    Order Completed! Thank you for shopping with us.
                </p>
            </div>
            <IoClose
                size={24}
                className="notification-alert-close-icon"
                onClick={handleClose}
            />
        </div>
    </div>
);

const Navbar = () => {
    // usenavigate hook is used
    const navigate = useNavigate();

    // context initialization
    const { isAuthenticated, hasRegistered, logout, registeredUser } = useAuth();
    const { openRegister, openLogin } = useHomeModals();
    const { wishlistCount } = useWishlist();
    const { cartCount } = useCart();

    // state management
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
    const [isNotificationAlertVisible, setIsNotificationAlertVisible] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
        setIsProfileDropdownOpen(false);
        setIsNotificationAlertVisible(false);
    };

    const handleProfileDropdownToggle = () => {
        setIsProfileDropdownOpen(!isProfileDropdownOpen);
        setIsNotificationAlertVisible(false);
    };

    const handleNotificationAlertToggle = () => {
        setIsNotificationAlertVisible(!isNotificationAlertVisible);
        setIsProfileDropdownOpen(false);
    };

    const handleSearch = (e) => {
        if (e.key === 'Enter' && e.target.value.trim() !== '') {
            navigate("/categories");
            setSearchTerm('');
            setIsMenuOpen(false);
        }
    };

    // 1. profile dropdown menu (if logged in) - old logic integrated
    const ProfileDropdown = () => (
        <div className="navbar-profile-dropdown-menu">
            <div className="navbar-dropdown-user-info">
                <div className="navbar-dropdown-header">
                    {registeredUser?.fullName || "My Account"}
                </div>
                <p className="navbar-dropdown-email-text">
                    {registeredUser?.email}
                </p>
            </div>
            <hr className="navbar-dropdown-divider" />

            {/* personal information from old code */}
            <Link
                to="/my-account/personal-info"
                className="navbar-dropdown-link"
                onClick={() => setIsProfileDropdownOpen(false)}
            >
                Personal Information
            </Link>

            {/* password manager from old/new code */}
            <Link
                to="/my-account/password"
                className="navbar-dropdown-link"
                onClick={() => setIsProfileDropdownOpen(false)}
            >
                Password Manager
            </Link>

            {/* disabled link from old code */}
            <div
                className="navbar-dropdown-link disabled-dropdown-link"
            >
                My Order
            </div>

            <div
                className="navbar-dropdown-link disabled-dropdown-link"
            >
                Invoice
            </div>

            {/* logout link - taken from first code */}
            <Link
                to="/my-account/logout-confirm" // goes to confirmation page
                className="navbar-dropdown-link navbar-logout-link"
                onClick={() => setIsProfileDropdownOpen(false)}
            >
                Logout
            </Link>
        </div>
    );

    // 2. auth icons (if logged in)
    const AuthIcons = () => (
        <div className="d-flex align-items-center auth-icons-wrapper">

            {/* notification icon */}
            <div
                className="icon-circle-wrapper notification-icon-wrapper"
                onClick={handleNotificationAlertToggle}
            >
                <IoNotificationsOutline size={22} className="nav-icon" />
            </div>

            {/* cart icon with count badge */}
            <Link to="/cart" className="icon-circle-wrapper position-relative nav-icon-link mx-2">
                <FiShoppingCart size={22} className="nav-icon" />
                {cartCount > 0 && (
                    <span className="badge-count wishlist-badge-count">
                        {cartCount}
                    </span>
                )}
            </Link>

            {/* wishlist icon link */}
            <Link to="/wishlist" className="icon-circle-wrapper position-relative nav-icon-link me-2">
                <FiHeart size={22} className="nav-icon" />
                {wishlistCount > 0 && (
                    <span className="badge-count wishlist-badge-count">{wishlistCount}</span>
                )}
            </Link>

            {/* headphone/support icon */}
            <Link to="/help" className="icon-circle-wrapper position-relative nav-icon-link ms-2">
                <IoHeadsetOutline size={22} className="nav-icon" />
            </Link>

            {/* profile dropdown */}
            <div className="navbar-profile-dropdown-wrapper position-relative">
                <div
                    className="profile-image-wrapper ms-2"
                    onClick={handleProfileDropdownToggle}
                >
                    <img src={profileImage} alt="Profile" className="profile-img" />
                </div>
                {isProfileDropdownOpen && <ProfileDropdown />}
            </div>
        </div>
    );

    // 3. register/login button (if not logged in)
    const AuthButton = () => (
        <button
            className="nav-register-btn"
            onClick={hasRegistered ? openLogin : openRegister}
        >
            {hasRegistered ? "Log In" : "Register Free"}
        </button>
    );

    // common navigation links component
    const NavLinks = ({ isMobile = false }) => {
        const getNavLinkClassName = ({ isActive }) => {
            const baseClass = isMobile ? "nav-mobile-link" : "nav-link";
            const activeClass = isActive ? " navbar-active-link" : "";
            return `${baseClass}${activeClass}`;
        };

        return (
            <nav className={isMobile ? "nav-mobile-links-wrapper" : "nav-links-wrapper"}>
                <NavLink to="/" className={getNavLinkClassName} onClick={isMobile ? toggleMenu : undefined}>Home</NavLink>
                <NavLink to="/shopnow" className={getNavLinkClassName} onClick={isMobile ? toggleMenu : undefined}>Shopnow</NavLink>
                <NavLink to="/categories" className={getNavLinkClassName} onClick={isMobile ? toggleMenu : undefined}>Categories</NavLink>
                <NavLink to="/blogs" className={getNavLinkClassName} onClick={isMobile ? toggleMenu : undefined}>Blogs</NavLink>
                <NavLink to="/contact" className={getNavLinkClassName} onClick={isMobile ? toggleMenu : undefined}>Contact us</NavLink>
                <NavLink to="/about" className={getNavLinkClassName} onClick={isMobile ? toggleMenu : undefined}>About us</NavLink>
            </nav>
        );
    };

    return (
        <>
            <header className="nav-header">
                <div className="container-fluid">
                    <div className="row nav-top-row align-items-center">
                        <div className="col-lg-2 col-md-3 col-sm-6 nav-col nav-logo-col">
                            <Link to="/" className="nav-logo-link">
                                <img src={mainLogo} alt="Delivery Partner Logo" className="nav-logo" />
                            </Link>
                        </div>
                        <div className="col-sm-6 d-lg-none d-md-3 nav-col nav-mobile-menu-col text-end">
                            <div className="nav-mobile-menu-btn">
                                <button className="nav-menu-toggle" onClick={toggleMenu}>
                                    {isMenuOpen ? <IoClose size={30} className="nav-icon" /> : <IoMenu size={30} className="nav-icon" />}
                                </button>
                            </div>
                        </div>
                        <div className="col-lg-7 d-none d-lg-flex nav-col nav-links-col">
                            <NavLinks />
                        </div>
                        <div className="col-lg-3 d-none d-lg-flex nav-col nav-auth-col justify-content-end">
                            {isAuthenticated ? <AuthIcons /> : <AuthButton />}
                        </div>
                    </div>
                    {isMenuOpen && (
                        <div className="nav-mobile-content d-lg-none">
                            <NavLinks isMobile={true} />
                            <div className="nav-mobile-auth-wrapper">
                                <div className="d-flex justify-content-center">
                                    {isAuthenticated ? <AuthIcons /> : <AuthButton />}
                                </div>
                            </div>
                            <div className="nav-mobile-search-wrapper">
                                <div className="nav-search-box">
                                    <input
                                        type="text"
                                        placeholder="Search Products"
                                        className="nav-search-input"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        onKeyDown={handleSearch}
                                    />
                                    <div className="nav-search-icon-wrapper">
                                        <IoSearch className="nav-search-icon" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                    <div className="row nav-bottom-row justify-content-center d-none d-lg-flex">
                        <div className="col-lg-4 col-md-6 col-sm-12">
                            <div className="nav-search-box">
                                <input
                                    type="text"
                                    placeholder="Search Products"
                                    className="nav-search-input"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    onKeyDown={handleSearch}
                                />
                                <div className="nav-search-icon-wrapper">
                                    <IoSearch className="nav-search-icon" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
            {isNotificationAlertVisible && (
                <NotificationAlertBar handleClose={() => setIsNotificationAlertVisible(false)} />
            )}
        </>
    );
};

export default Navbar;