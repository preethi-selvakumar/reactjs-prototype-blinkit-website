import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { IoLocationSharp } from 'react-icons/io5';

import mainLogo from '../assets/images/delivery-partner-logo.png';

const Footer = () => {
    return (
        <footer className="ft-section">
            <div className="container">
                <div className="row ft-main-row">

                    {/* Column 1: Logo and Brand Name */}
                    <div className="col-lg-3 col-md-6 col-sm-12 ft-col">
                        <div className="ft-logo-group">
                            <img src={mainLogo} alt="Delivery Partner Logo" className="ft-logo" />
                        </div>
                    </div>

                    {/* Column 2: Home Links */}
                    <div className="col-lg-2 col-md-6 col-sm-12 ft-col">
                        <h4 className="ft-heading">Home</h4>
                        <ul className="ft-list">
                            <li><Link to="/shopnow" className="ft-link">Shopnow</Link></li>
                            <li><Link to="/categories" className="ft-link">Categories</Link></li>
                            <li><Link to="/contact" className="ft-link">Contact</Link></li>
                            <li><Link to="/about" className="ft-link">About us</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Services Links */}
                    <div className="col-lg-2 col-md-6 col-sm-12 ft-col">
                        <h4 className="ft-heading">Services</h4>
                        <ul className="ft-list">
                            <li className="ft-list-item">Customer service</li>
                            <li className="ft-list-item">My account</li>
                            <li className="ft-list-item">Return</li>
                            <li className="ft-list-item">FAQ</li>
                        </ul>
                    </div>

                    {/* Column 4: Customer Support (Details) */}
                    <div className="col-lg-3 col-md-6 col-sm-12 ft-col">
                        <h4 className="ft-heading">Customer Support :</h4>
                        <ul className="ft-list ft-support-list">
                            <li className="ft-list-item">support@deliverypartner.in</li>
                            <li className="ft-list-item">+91 1800-202-2020</li>
                            <li className="ft-list-item ft-company">Ecom delivery Technologies Pvt. Ltd.</li>
                            <li className="ft-list-item ft-location">
                                #45, Tech Park, Bengaluru, India <IoLocationSharp className="ft-location-icon" />
                            </li>
                        </ul>
                    </div>

                    {/* Column 5: Follow Us (Social Icons) */}
                    <div className="col-lg-2 col-md-6 col-sm-12 ft-col">
                        <h4 className="ft-heading">Follow Us</h4>
                        <div className="ft-social-icons">
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="ft-social-link"><FaFacebookF /></a>
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="ft-social-link"><FaInstagram /></a>
                            <a href="https://whatsapp.com" target="_blank" rel="noopener noreferrer" className="ft-social-link"><FaWhatsapp /></a>
                        </div>
                    </div>
                </div>

                {/* Separator Line */}
                <hr className="ft-separator" />

                {/* Copyright Text */}
                <div className="row">
                    <div className="col-12 text-center">
                        <p className="ft-copyright">
                            &copy; 2025 ECOM DELIVERY PARTNER. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;