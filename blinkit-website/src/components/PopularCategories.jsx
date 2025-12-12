import React from 'react';

import giftCombo from '../assets/images/gift-combo.png';
import fruits from '../assets/images/fruits.jpg';
import dairy from '../assets/images/dairy.jpg';
import electronics from '../assets/images/electronics.jpg';

// Data for Categories
const categories = [
    { id: 1, name: "Gift Combo", image: giftCombo },
    { id: 2, name: "Fruits & Vegetables", image: fruits },
    { id: 3, name: "Dairy & Breakfast", image: dairy },
    { id: 4, name: "Electronics & Accessories", image: electronics },
];

const PopularCategories = () => {
    return (
        <section className="pc-section">
            <div className="container">
                {/* Heading Section - Center Aligned */}
                <div className="row">
                    <div className="col-12 text-center">
                        <h2 className="pc-heading">
                            Popular Categories
                        </h2>
                    </div>
                </div>

                {/* Categories Row */}
                <div className="row pc-list">
                    {categories.map((category) => (
                        <div key={category.id} className="col-lg-3 col-md-6 col-sm-6 pc-card-col">
                            <div className="pc-card">
                                {/* Image Container */}
                                <div className="pc-image-wrapper">
                                    <img
                                        src={category.image}
                                        alt={category.name}
                                        className="pc-image"
                                    />
                                </div>
                                {/* Name */}
                                <p className="pc-name">
                                    {category.name}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PopularCategories;