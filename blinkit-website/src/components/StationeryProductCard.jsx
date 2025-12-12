import React from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart } from 'react-icons/fi';

// import wishlist context
import { useWishlist } from '../context/AppContext';

import profileGroup from '../assets/images/profile-group.png';

const StationeryProductCard = ({ product }) => {

    // use wishlist context
    const { isProductWishlisted, addToWishlist, removeFromWishlist } = useWishlist();

    // product's wishlist status
    const isWishlisted = isProductWishlisted(product.id);

    // path used for all links
    const productDetailPath = `/product-details/${product.id}`;

    // wishlist toggle function
    const handleWishlistToggle = (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (isWishlisted) {
            removeFromWishlist(product.id);
            alert(`${product.name} removed from wishlist!`);
        } else {
            addToWishlist(product.id);
            alert(`${product.name} added to wishlist!`);
        }
    };

    return (
        <div className="product-card-wrapper">
            <div className="product-card-container">

                {/* header (wishlist icon & offer tag) */}
                <div className="product-card-header">

                    {/* wishlist icon with dynamic class and onclick handler */}
                    <div
                        className={isWishlisted ? "product-card-wishlist-box-removed" : "product-card-wishlist-box"}
                        onClick={handleWishlistToggle}
                    >
                        <FiHeart
                            size={20}
                            // if iswishlisted is true, class to handle fill style will be added
                            className={`product-card-wishlist-icon ${isWishlisted ? 'wishlist-filled' : ''}`}
                        />
                    </div>

                    {/* offer tag (right) */}
                    <span className="product-card-offer-tag">
                        {product.offer}
                    </span>
                </div>

                {/* product name (center, green color) */}
                <Link to={productDetailPath} className="product-card-name-link-top">
                    <p className="product-card-name-top">{product.name}</p>
                </Link>

                {/* product image (center) */}
                <Link to={productDetailPath} className="product-card-image-link">
                    <div className="product-card-image-container">
                        <img src={product.image} alt={product.name} className="product-card-image" />
                    </div>
                </Link>

                {/* footer (price and cart icon) */}
                <div className="product-card-footer">

                    {/* price info (left) */}
                    <div className="product-card-price-info">
                        <span className="product-card-price-label">Price : </span>
                        <span className="product-card-price">$ {product.price}</span>
                    </div>

                    {/* cart icon (right) */}
                    <div className="product-card-cart-icon-wrapper">
                        <FiShoppingCart size={22} className="product-card-cart-icon" />
                    </div>
                </div>

                {/* action row (button and profile group) */}
                <div className="product-card-shop-action-row">

                    {/* "shop now" button */}
                    <Link to={productDetailPath} className="product-card-shop-now-link">
                        <button className="product-card-shop-now-btn">Shop now</button>
                    </Link>

                    <div className="d-flex align-items-center product-card-profile-group-info">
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
    );
};

export default StationeryProductCard;