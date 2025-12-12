import React from 'react';
import { IoStar } from 'react-icons/io5';

import reviewImage from '../assets/images/delivery-team-packaging.jpg';

const ReviewAndRating = () => {
    const rating = "4.8";
    const totalReviews = "345 Reviews";

    return (
        <section className="review-rating-section">
            <div className="container-fluid">
                <div className="row align-items-center">

                    {/* Column 1: Image (Left Side) */}
                    <div className="col-12 col-lg-6 d-flex justify-content-center justify-content-lg-end">
                        <div className="review-rating-image-wrapper me-lg-4">
                            <img
                                src={reviewImage}
                                alt="Delivery Team Packaging Boxes"
                                className="img-fluid review-rating-main-image"
                            />
                        </div>
                    </div>

                    {/* Column 2: Review Content (Right Side) */}
                    <div className="col-12 col-lg-6 mt-4 mt-lg-0 d-flex justify-content-center justify-content-lg-start">
                        <div className="review-rating-content-wrapper ps-lg-4 text-center text-lg-start">

                            {/* Review Title */}
                            <h3 className="review-rating-title">Review</h3>

                            {/* Star Icon and Rating */}
                            <div className="review-rating-display-flex d-flex align-items-center justify-content-center justify-content-lg-start mb-2">
                                <IoStar size={50} className="review-rating-star-icon me-3" />
                                <span className="review-rating-number">{rating}</span>
                            </div>

                            {/* Review Count */}
                            <p className="review-rating-count mb-0">({totalReviews})</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ReviewAndRating;