import React from 'react';

import aboutImage1 from '../assets/images/grocery-shopping-lady.jpg';
import aboutImage2 from '../assets/images/founder-full-width-section.jpg';

const AboutSection = () => {
    return (
        <section className="about-section py-5">
            <div className="container">

                {/* Heading (Center Aligned) */}
                <div className="row justify-content-center">
                    <div className="col-12 text-center mb-5">
                        <h2 className="about-main-heading">About Us</h2>
                    </div>
                </div>

                <div className="row align-items-start mb-5 about-content-row-1">

                    {/* Column 1: Image (Left Side) */}
                    <div className="col-12 col-lg-5 d-flex justify-content-center mb-4 mb-lg-0">
                        <div className="about-image-wrapper-1">
                            <img
                                src={aboutImage1}
                                alt="Woman shopping groceries"
                                className="img-fluid about-main-image-1"
                            />
                        </div>
                    </div>

                    {/* Column 2: Content (Right Side */}
                    <div className="col-12 col-lg-7">
                        <div className="about-content-box pe-lg-4">

                            {/* Top Content */}
                            <h3 className="about-title-large">Your Trusted Partner in</h3>
                            <h3 className="about-subtitle-green">Fresh Grocery Delivery</h3>
                            <p className="about-body-text">
                                A grocery store is a retail store that primarily sells a general
                                line of food, such as fruits, vegetables, meat, poultry,
                                canned and frozen foods. Synonyms for grocery stores
                                include supermarkets and food stores.
                            </p>

                            {/* Second Content Block (Founder Details) */}
                            <div className="about-founder-details mt-4 text-lg-start">
                                <h4 className="about-founder-name">Jenny Alexa</h4>
                                <p className="about-founder-role">Our Founder</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {/* Section 2: Full Width Image */}
            <div className="about-full-width-image-container mt-5">
                <img
                    src={aboutImage2}
                    alt="Customer checking phone in grocery store"
                    className="about-full-width-image"
                />
            </div>

        </section>
    );
};

export default AboutSection;