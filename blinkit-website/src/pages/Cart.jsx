import React from 'react';
import { FiTrash2 } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Context, Data, and Logic Imports
import { useCart } from '../context/AppContext';
import { AllProducts } from '../data/mergedProducts';
import CartLogic from '../components/CartLogic';

// Background Image Import
import cartBgImage from '../assets/images/grocery-cart-bg.jpg';

// Component: Cart Item Row (Item Subtotal is only in the last column)
const CartItem = ({ item }) => {
    const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart();
    // Assuming product data includes image, name, and price
    const product = AllProducts.find(p => p.id === item.id);
    if (!product) return null;

    // Calculate subtotal for the item
    const itemSubtotal = (product.price * item.quantity).toFixed(2);
    const unitPrice = product.price.toFixed(2);

    return (
        // Adjusted column classes to maintain alignment with the header
        <div className="cart-item-row row d-flex align-items-center">

            {/* Column 1: Product Image + Unit Price */}
            <div className="col-3 col-md-3 cart-item-col cart-item-product">
                <div className="cart-item-product-content d-flex">
                    <img src={product.image} alt={product.name} className="cart-item-image" />
                    <span className="cart-item-price-unit">${unitPrice}</span>
                </div>
            </div>

            {/* Column 2: Names (Product Name and Remove Icon) */}
            <div className="col-4 col-md-3 cart-item-col cart-item-name-col">
                <span className="cart-item-name">{product.name}</span>
                <FiTrash2
                    className="cart-item-remove-icon"
                    onClick={() => removeFromCart(item.id)}
                />
            </div>

            {/* Column 3: Quantity Control */}
            <div className="col-3 col-md-3 cart-item-col cart-item-quantity">
                <div className="cart-quantity-control">
                    <button onClick={() => decreaseQuantity(item.id)} className="cart-quantity-btn">-</button>
                    <span className="cart-quantity-value">{item.quantity}</span>
                    <button onClick={() => increaseQuantity(item.id)} className="cart-quantity-btn">+</button>
                </div>
            </div>

            {/* Column 4: Subtotal (This is the correct place for the item's subtotal value) */}
            <div className="col-2 col-md-3 cart-item-col cart-item-subtotal">
                <span className="cart-item-price-text">${itemSubtotal}</span>
            </div>
        </div>
    );
};

// Component: Cart Page
const Cart = () => {
    const { cartItems } = useCart();
    const { subtotal, totalItems, taxes, total } = CartLogic(cartItems, AllProducts);
    // Initialize useNavigate hook
    const navigate = useNavigate();

    // Function to navigate to the home page (assuming home path is '/')
    const handleContinueShopping = () => {
        navigate('/');
    };

    if (cartItems.length === 0) {
        return (
            <>
                <Navbar />

                {/* Centered layout for Cart Empty message and button */}
                <div className="container my-5 text-center">
                    <div className="row justify-content-center">
                        <div className="col-12 col-md-8 col-lg-6">
                            <h2 style={{ fontSize: '2rem', marginBottom: '15px' }}>Your Cart is Empty 🛒</h2>
                            <p style={{ fontSize: '1.1rem', marginBottom: '25px', color: '#6c757d' }}>
                                Add some products to see them here! Explore our wide range of groceries.
                            </p>
                            <button
                                className="cart-checkout-btn"
                                onClick={handleContinueShopping}
                                style={{ maxWidth: '300px', margin: '0 auto', display: 'block' }}
                            >
                                Continue to Shopping
                            </button>
                        </div>
                    </div>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Navbar />

            <section className="cart-page-section">

                {/* cart items list */}
                <div
                    className="cart-page-bg-overlay"
                    style={{ backgroundImage: `url(${cartBgImage})` }}
                >
                    <div className="container cart-content-container">

                        {/* Cart Items Table Header */}
                        <div className="row cart-header-row d-none d-md-flex">
                            <div className="col-md-3 cart-header-col">Product</div>
                            <div className="col-md-3 cart-header-col">Names</div>
                            <div className="col-md-3 cart-header-col">Quantity</div>
                            <div className="col-md-3 cart-header-col">Subtotal</div>
                        </div>

                        {/* Cart Items List */}
                        <div className="cart-items-list">
                            {cartItems.map(item => (
                                <CartItem key={item.id} item={item} />
                            ))}
                        </div>

                    </div>
                </div>

                {/* order summary section */}
                <div className="container cart-summary-container">
                    <div className="row justify-content-center">

                        <div className="col-12 col-lg-5 col-md-6">
                            <div className="cart-summary-card">

                                <h3 className="cart-summary-title">Order Summary</h3>

                                {/* Summary Items */}
                                <div className="cart-summary-item-row">
                                    <span className="cart-summary-label">Items</span>
                                    <span className="cart-summary-value">{totalItems}</span>
                                </div>

                                <div className="cart-summary-item-row">
                                    <span className="cart-summary-label">Subtotal</span>
                                    <span className="cart-summary-value">${subtotal}</span>
                                </div>

                                <div className="cart-summary-item-row">
                                    <span className="cart-summary-label">Shipping</span>
                                    <span className="cart-summary-value">Rs.00.0</span>
                                </div>

                                <div className="cart-summary-item-row border-bottom">
                                    <span className="cart-summary-label">Taxes</span>
                                    <span className="cart-summary-value">Rs.{taxes.toFixed(1)}</span>
                                </div>

                                {/* Total (At the very bottom, right aligned) */}
                                <div className="cart-total-row">
                                    <span className="cart-summary-total-label">Total</span>
                                    <span className="cart-summary-total-value">${total}</span>
                                </div>

                                {/* Checkout Button with Routing */}
                                <button
                                    className="cart-checkout-btn"
                                    onClick={() => navigate('/checkout')}
                                >
                                    Proceed to Checkout
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
};

export default Cart;