import React from 'react';
import { useParams } from 'react-router-dom';
import { FiShoppingCart } from 'react-icons/fi';

// context imports
import { useCart } from '../context/AppContext'; // import cart context

// image import (profile group)
import profileGroup from '../assets/images/profile-group.png';

// using allproducts to access the product data
import { AllProducts } from '../data/mergedProducts';

const ProductDetails = () => {
    // get product id from url
    const { id } = useParams();

    // use cart context
    const { addToCart } = useCart();

    // find the correct product using the id
    const product = AllProducts.find(p => p.id === id);

    // if product is not found
    if (!product) {
        return <div className="container mt-5">Product not found!</div>;
    }

    // add to cart/buy now handler
    const handleAddToCart = (e) => {
        e.preventDefault();

        // 1. add to cart using context function
        addToCart(product.id, 1);

        // 2. show alert
        alert(`${product.name} added to the cart!`);
    };

    // static description - shown for all pens
    const staticDescription = (
        <>
            <p className="product-details-description-text">
                A smooth and reliable blue ink pen designed for everyday writing. Comfortable grip, quick-drying ink, and consistent flow for clean, effortless writing.
            </p>
            <p className="product-details-description-text">
                High-quality blue ink pen with a fine tip for sharp, neat handwriting. Perfect for school, office, and daily note-taking.
            </p>
        </>
    );

    return (
        <section className="product-details-section">
            <div className="container-fluid">
                <div className="row product-details-card-row">

                    {/* left column: product image */}
                    <div className="col-lg-5 col-md-6 product-details-image-wrapper">
                        <div className="product-details-image-container">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="product-details-main-img"
                            />
                        </div>
                    </div>

                    {/* right column: product details & actions */}
                    <div className="col-lg-7 col-md-6 product-details-info-wrapper">

                        {/* product name */}
                        <h2 className="product-details-name">
                            {product.name}
                        </h2>

                        {/* product description */}
                        <div className="product-details-description-box">
                            <h3 className="product-details-description-heading">Description:</h3>
                            {staticDescription}
                        </div>

                        {/* action row */}
                        <div className="product-details-action-row d-flex align-items-center">

                            {/* cart icon + add to cart button */}
                            <div className="d-flex align-items-center product-details-cart-action-group">
                                <div className="product-details-cart-icon-wrapper">
                                    <FiShoppingCart size={24} className="product-details-cart-icon" />
                                </div>
                                {/* add to cart handler */}
                                <button
                                    className="product-details-add-to-cart-btn"
                                    onClick={handleAddToCart}
                                >
                                    Addcart+
                                </button>
                            </div>

                            {/* buy now button */}
                            <button
                                className="product-details-buy-now-btn"
                                onClick={handleAddToCart}
                            >
                                Buy Now
                            </button>

                            {/* profile group */}
                            <div className="d-flex align-items-center product-card-profile-group-info product-details-profile-group">
                                <img
                                    src={profileGroup}
                                    alt="Customer Profiles"
                                    className="product-card-profile-group-img"
                                />
                                <div className="product-card-plus-icon">+</div>
                            </div>

                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductDetails;