import React from 'react';
import { FaStar } from 'react-icons/fa';

import andreyaProfile from '../assets/images/andreya-profile.jpg';
import johnDasProfile from '../assets/images/john-das-profile.jpg';
import liyanasProfile from '../assets/images/liyanas-profile.jpg';

// Review data array
const reviewsData = [
    {
        name: 'Andreya',
        profile: andreyaProfile,
        rating: 5,
        summary: 'Superfast delivery, totally impressed!',
        detail: 'I received my order in just 12 minutes. The items were fresh and well-packed. This has become my go-to app for daily essentials.',
    },
    {
        name: 'John Das',
        profile: johnDasProfile,
        rating: 5,
        summary: 'Great product quality every time.',
        detail: 'All items were fresh and exactly as shown. I love the consistency in quality, especially fruits and vegetables.',
    },
    {
        name: 'Liyanas',
        profile: liyanasProfile,
        rating: 5,
        summary: 'Affordable prices and good offers.',
        detail: 'There are always great discounts and combo packs. Helps me save money every week.',
    },
];

// Reusable Star Rating
const StarRating = ({ count }) => {
    // Render 5 stars, color them yellow if index is less than count
    return (
        <div className="cr-star-rating">
            {[...Array(5)].map((star, index) => (
                <FaStar
                    key={index}
                    className="star"
                    color={index < count ? '#FFD700' : '#e4e5e9'}
                    size={20}
                />
            ))}
        </div>
    );
};

// Review Card Component
const ReviewCard = ({ review }) => (
    <div className="col-lg-4 col-md-4 col-sm-12 cr-card-col">
        <div className="cr-card">

            {/* Profile Image */}
            <img src={review.profile} alt={`${review.name}'s Profile`} className="cr-profile-img" />

            {/* Reviewer Name */}
            <h3 className="cr-reviewer-name">{review.name}</h3>

            {/* Star Rating */}
            <StarRating count={review.rating} />

            {/* Summary Content */}
            <p className="cr-review-summary">{review.summary}</p>

            {/* Detail Content (Orange Text) */}
            <p className="cr-review-detail">{review.detail}</p>

        </div>
    </div>
);

const CustomerReview = () => {
    return (
        <section className="cr-section">
            <div className="container">

                {/* Main Headings */}
                <div className="row justify-content-center text-center">
                    <div className="col-lg-8">
                        <h2 className="cr-main-heading">
                            Our Customer Reviews
                        </h2>
                        <p className="cr-sub-heading">
                            Loved by Millions of Users
                        </p>
                    </div>
                </div>

                {/* Central Introductory Text Box */}
                <div className="row justify-content-center mt-4 mb-5">
                    <div className="col-lg-10">
                        <div className="cr-intro-box text-center">
                            <p className="cr-intro-text">
                                Don't just take our word for it. Here's what our users have to say about Delivery Partner.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Review Cards Row */}
                <div className="row justify-content-center">
                    {reviewsData.map((review, index) => (
                        <ReviewCard key={index} review={review} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CustomerReview;