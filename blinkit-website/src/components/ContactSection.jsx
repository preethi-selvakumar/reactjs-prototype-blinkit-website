import React from 'react';

import contactImage from '../assets/images/customer-service-team.jpg';

const ContactSection = () => {
    return (
        <section className="contact-section py-5">
            <div className="container">

                {/* Heading (Center Aligned) */}
                <div className="row justify-content-center">
                    <div className="col-12 text-center mb-4">
                        <h2 className="contact-main-heading">Contact us</h2>
                    </div>
                </div>

                {/* White Background Wrapper */}
                <div className="contact-card-wrapper">
                    <div className="row align-items-center">

                        {/* Column 1: Image (Left Side) */}
                        <div className="col-12 col-lg-4 d-flex justify-content-center contact-image-col">
                            <div className="contact-image-wrapper">
                                <img
                                    src={contactImage}
                                    alt="Customer Service Representatives"
                                    className="img-fluid contact-main-image"
                                />
                            </div>
                        </div>

                        {/* Column 2: Content (Right Side) */}
                        <div className="col-12 col-lg-8 mt-3 mt-lg-0">
                            <div className="contact-content-box">
                                <p className="contact-text-content">
                                    Have questions about Delivery? Need support or want to partner with us?
                                </p>
                                <p className="contact-text-content contact-highlight">
                                    Our team is ready to assist you anytime.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default ContactSection;