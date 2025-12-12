import React from 'react';
import { IoCall, IoMail, IoLogoFacebook, IoLogoInstagram, IoLogoTwitter, IoLogoYoutube } from 'react-icons/io5';

import supportImage from '../assets/images/delivery-app-illustration.png';

const SupportContact = () => {
    return (
        <section className="support-contact-section py-5">
            <div className="container">

                {/* 1. Top Content Text (Full Width) */}
                <div className="row justify-content-center">
                    <div className="col-12 col-lg-10">
                        <p className="support-main-text text-center text-lg-start">
                            Need support with your order, delivery, or account? Our team is always ready to assist you. Whether it's a question, feedback, or a concern, reach out anytime — we ensure a quick and helpful response.
                        </p>
                    </div>
                </div>

                {/* 2. Support Boxes (Left) and Image (Right) */}
                <div className="row align-items-center mt-4">

                    {/* Column 1: Support Boxes & Social Icons */}
                    <div className="col-12 col-lg-6">
                        <div className="support-details-wrapper pe-lg-4">

                            {/* Phone Support Box */}
                            <div className="support-box phone-support-box mb-3">
                                <h4 className="support-box-title">
                                    Phone Support: <IoCall size={20} className="ms-2" />
                                </h4>
                                <p className="support-info">+91 98765 43210 (Mon-Sat, 9 AM – 7 PM IST)</p>
                            </div>

                            {/* Email Support Box */}
                            <div className="support-box email-support-box mb-4">
                                <h4 className="support-box-title">
                                    Email Support: <IoMail size={20} className="ms-2" />
                                </h4>
                                <p className="support-info">support@ecom.com (For product queries & help)</p>
                                <p className="support-info mb-0">business@ecom.com (For partnerships & collaborations)</p>
                            </div>

                            {/* Follow On Section (Below Green Boxes) */}
                            <div className="support-follow-on-section mt-4">
                                <h4 className="support-follow-on-title">Follow on :</h4>

                                <div className="support-social-icons d-flex flex-wrap">
                                    {/* Facebook Icon with Label */}
                                    <a href="#" className="support-social-link d-flex flex-column align-items-center text-decoration-none" aria-label="Facebook">
                                        <IoLogoFacebook size={30} className="support-social-icon support-facebook-icon" />
                                        <span className="support-social-label">[Facebook]</span>
                                    </a>

                                    {/* Instagram Icon with Label */}
                                    <a href="#" className="support-social-link d-flex flex-column align-items-center text-decoration-none" aria-label="Instagram">
                                        <IoLogoInstagram size={30} className="support-social-icon support-instagram-icon" />
                                        <span className="support-social-label">[Instagram]</span>
                                    </a>

                                    {/* Twitter Icon with Label */}
                                    <a href="#" className="support-social-link d-flex flex-column align-items-center text-decoration-none" aria-label="Twitter">
                                        <IoLogoTwitter size={30} className="support-social-icon support-twitter-icon" />
                                        <span className="support-social-label">[Twitter]</span>
                                    </a>

                                    {/* YouTube Icon with Label */}
                                    <a href="#" className="support-social-link d-flex flex-column align-items-center text-decoration-none" aria-label="YouTube">
                                        <IoLogoYoutube size={30} className="support-social-icon support-youtube-icon" />
                                        <span className="support-social-label">[YouTube]</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Image Right Side */}
                    <div className="col-12 col-lg-6 order-first order-lg-last d-flex justify-content-center">
                        <div className="support-image-wrapper">
                            <img
                                src={supportImage}
                                alt="Delivery App Illustration"
                                className="img-fluid support-main-image"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SupportContact;