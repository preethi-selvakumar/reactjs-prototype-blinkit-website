import React from 'react';

import deliveryMan from '../assets/images/delivery-man.png';
import profileGroup from '../assets/images/profile-group.png';

const HomeBanner = () => {
    return (
        <section className="hb-section">
            <div className="container-fluid p-0">
                <div className="row g-0 hb-row">

                    {/* Left Column: Green Background Content */}
                    <div className="col-lg-7 col-md-7 col-sm-12 hb-content-col">
                        <div className="hb-content-wrapper">

                            {/* Zig-Zag Heading */}
                            <h1 className="hb-main-heading">
                                <span className="hb-line-1">Superfast Delivery</span>
                                <span className="hb-line-2">Super Easy Life.</span>
                            </h1>

                            {/* Subtext */}
                            <p className="hb-subtext">
                                Your trusted online grocery store for quick, easy, and reliable
                                shopping—freshness delivered within hours.
                            </p>

                            {/* Action Row: Button, Profiles, Rating */}
                            <div className="d-flex align-items-center hb-action-row">
                                {/* Order Now Button */}
                                <button className="hb-order-btn">
                                    Order Now
                                </button>

                                {/* Profile Group and Rating */}
                                <div className="d-flex align-items-center ms-4 hb-rating-group">
                                    {/* Profile Images (Imported Image) */}
                                    <img
                                        src={profileGroup}
                                        alt="Customer Profiles"
                                        className="hb-profile-group"
                                    />

                                    {/* Plus Icon (The round +) */}
                                    <div className="hb-plus-icon">+</div>

                                    {/* Rating Text */}
                                    <div className="hb-rating-text">
                                        <span className="hb-rating-score">4.9k Ratings+</span>
                                        <span className="hb-rating-subtext">Trusted by 50K customers</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Delivery Image */}
                    <div className="col-lg-5 col-md-5 col-sm-12 hb-image-col">
                        <div className="hb-image-wrapper">
                            <img
                                src={deliveryMan}
                                alt="Delivery Man on Scooter"
                                className="hb-delivery-image"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HomeBanner;