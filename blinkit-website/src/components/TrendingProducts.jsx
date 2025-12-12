import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart } from 'react-icons/fi';

// Image Imports
import penImage from '../assets/images/ink-blue-pen.png';
import headphoneImage from '../assets/images/headphone.png';
import fruitsVegetablesImage from '../assets/images/fruits.jpg';
import electronicsImage from '../assets/images/electronics.jpg';
import carrotImage from '../assets/images/carrot.png';
import giftComboImage from '../assets/images/gift-combo.png';

// Context Imports
import { useWishlist } from '../context/AppContext';

// Product Data
const ROTATIONAL_DATA = [
    { id: 't1', name: 'INK BLUE PEN', price: 29, image: penImage, category: 'Stationery', offer: '25% Big Offer Coming Soon' },
    { id: 't2', name: 'Airpod Bond', price: 29, image: headphoneImage, category: 'Electronics', offer: '25% Big Offer Coming Soon' },
    { id: 't3', name: 'Gift Combo Pack', price: 49, image: giftComboImage, category: 'Gifts', offer: 'New Launch Offer' },
    { id: 't4', name: 'Fresh Carrot Pack', price: 15, image: carrotImage, category: 'Vegetables', offer: 'Daily Fresh Discount' },
    { id: 't5', name: 'Fruits & Vegetables', price: 35, image: fruitsVegetablesImage, category: 'Produce', offer: 'Seasonal Sale' },
    { id: 't6', name: 'Gadget Accessories', price: 55, image: electronicsImage, category: 'Electronics', offer: 'Winter Clearance' },
];

// Rotation Logic
const useRotation = (data, interval = 3000) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex(prevIndex => (prevIndex + 1) % data.length);
        }, interval);
        return () => clearInterval(timer);
    }, [data.length, interval]);

    const product1 = data[currentIndex];
    const nextIndex = (currentIndex + 1) % data.length;
    const product2 = data[nextIndex];

    return [product1, product2];
};

// Custom Product Card Component
const TrendingProductCard = React.memo(({ product }) => {
    const { isProductWishlisted, addToWishlist, removeFromWishlist } = useWishlist();
    const isWishlisted = isProductWishlisted(product.id);

    const shopNowPath = '/shopnow';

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
        <div className="trending-card-wrapper">
            <div className="trending-card-container">

                {/* Header (Wishlist Icon) */}
                <div className="trending-card-header">
                    <div
                        className={isWishlisted ? "product-card-wishlist-box-removed" : "product-card-wishlist-box"}
                        onClick={handleWishlistToggle}
                    >
                        <FiHeart
                            size={20}
                            className={`product-card-wishlist-icon ${isWishlisted ? 'wishlist-filled' : ''}`}
                        />
                    </div>
                </div>

                {/* Product Image (Center) */}
                <Link to={shopNowPath} className="trending-card-image-link">
                    <div className="trending-card-image-container">
                        <img src={product.image} alt={product.name} className="trending-card-image" />
                    </div>
                </Link>

                {/* Product Details */}
                <div className="trending-product-details-wrapper">

                    {/* Price & Cart Icon */}
                    <div className="trending-price-cart-row">
                        <div className="product-card-price-info">
                            <span className="product-card-price-label">Price : </span>
                            <span className="product-card-price">$ {product.price}</span>
                        </div>
                        <div className="product-card-cart-icon-wrapper">
                            <Link to={shopNowPath}>
                                <FiShoppingCart size={22} className="product-card-cart-icon" />
                            </Link>
                        </div>
                    </div>

                    {/* Offer Text */}
                    <p className="product-card-offer-tag">{product.offer}</p>

                    {/* Product Name */}
                    <Link to={shopNowPath} className="product-card-name-link-top">
                        <p className="product-card-name-top">{product.name}</p>
                    </Link>
                </div>

                {/* Action Row (Shop now Button) */}
                <div className="trending-action-row">
                    <Link to={shopNowPath} className="trending-card-shop-now-link">
                        <button className="trending-card-shop-now-btn">Shop now</button>
                    </Link>
                </div>

            </div>
        </div>
    );
});

const TrendingProducts = () => {
    const [product1, product2] = useRotation(ROTATIONAL_DATA);

    return (
        <section className="trending-products-section">
            <div className="container-fluid">

                {/* Heading */}
                <h2 className="trending-main-heading">Trending Products Today</h2>

                <div className="row trending-products-row justify-content-center">

                    {/* Rotational Card 1 */}
                    <div className="col-lg-3 col-md-5 col-sm-6 trending-card-col">
                        <TrendingProductCard product={product1} />
                    </div>

                    {/* Rotational Card 2 */}
                    <div className="col-lg-3 col-md-5 col-sm-6 trending-card-col">
                        <TrendingProductCard product={product2} />
                    </div>

                </div>
            </div>
        </section>
    );
};

export default TrendingProducts;