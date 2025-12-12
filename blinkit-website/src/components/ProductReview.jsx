import React from 'react';
import { FaStar } from 'react-icons/fa';

const ProductReview = () => {
    const totalRating = 4.8;
    const totalReviews = 345;
    const starData = [
        { stars: 5, count: 180 },
        { stars: 4, count: 150 },
        { stars: 3, count: 110 },
        { stars: 2, count: 70 },
        { stars: 1, count: 30 },
    ].map(item => ({
        ...item,
        // Calculating the width percentage for the bar
        percentage: (item.count / 180) * 100
    }));

    return (
        <div className="product-review-container">
            <h2 className="product-review-title">Review</h2>
            <div className="row product-review-content-row">
                {/* Left Section: Overall Rating */}
                <div className="col-12 col-md-4 product-review-summary-left">
                    <div className="product-review-star-icon-container">
                        <FaStar className="product-review-star-icon" />
                        <span className="product-review-rating-score">{totalRating}</span>
                    </div>
                    <p className="product-review-total-reviews-count">({totalReviews} Reviews)</p>
                </div>

                {/* Right Section: Star Distribution Bars */}
                <div className="col-12 col-md-8 product-review-bars-right">
                    {starData.map((data) => (
                        <div className="product-review-bar-item" key={data.stars}>
                            <span className="product-review-star-label">{data.stars} Star</span>
                            <div className="product-review-progress-bar-container">
                                <div
                                    className="product-review-progress-bar-fill"
                                    style={{ width: `${data.percentage}%` }}
                                ></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProductReview;