import React from 'react';
import { FaListCheck, FaCartShopping, FaShieldHalved } from 'react-icons/fa6';

// Data for the Feature Cards (Content Updated)
const features = [
    {
        id: 1,
        icon: FaListCheck, // Icon for 'Browse Your Essentials'
        title: "Browse Your Essentials",
        description: "Explore groceries, snacks, fruits, veggies, and daily needs—all organized for quick access."
    },
    {
        id: 2,
        icon: FaCartShopping, // Icon for 'Add to Cart Instantly'
        title: "Add to Cart Instantly",
        description: "Select items with one tap and review your cart anytime."
    },
    {
        id: 3,
        icon: FaShieldHalved, // Icon for 'Secure & Fast Payment'
        title: "Secure & Fast Payment",
        description: "Pay with UPI, Wallet, Card, or choose Cash on Delivery."
    },
];

const FeatureHighlight = () => {
    return (
        <section className="fh-section">
            <div className="container">
                {/* Heading and Sub-Text Section - Center Aligned (Content Updated) */}
                <div className="row">
                    <div className="col-12 text-center mb-4">
                        <h2 className="fh-heading green-text">
                            Everything You Need in a Delivery Partner
                        </h2>
                        <p className="fh-subtext">
                            Order in seconds, delivered in minutes. Your daily needs, solved instantly
                        </p>
                    </div>
                </div>

                {/* Feature Cards Row */}
                <div className="row fh-list">
                    {features.map((feature) => (
                        <div key={feature.id} className="col-lg-4 col-md-4 col-sm-12 fh-card-col">
                            <div className="fh-card">
                                {/* Icon Container (Green Square Box) */}
                                <div className="fh-icon-box">
                                    {/* The icon is rendered here */}
                                    <feature.icon className="fh-icon" />
                                </div>

                                {/* Content */}
                                <h3 className="fh-card-title">{feature.title}</h3>
                                <p className="fh-card-description">{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeatureHighlight;