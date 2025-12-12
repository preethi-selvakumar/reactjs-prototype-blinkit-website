import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/AppContext';
import { AllProducts } from '../data/mergedProducts';

// Image component for product display
const ProductImage = ({ src }) => (
    <div className="thankyou-product-img-container">
        <img src={src || "https://via.placeholder.com/50"} alt="Product" className="thankyou-product-img" />
    </div>
);

// Get current date formatted as 'DD Month YYYY'
const getCurrentDate = () => {
    const today = new Date();
    return today.toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
};

// Currency Formatting
const parsePriceToNumber = (price) => {
    if (typeof price === 'string') {
        const cleanedPrice = price.replace(/[^0-9.]/g, '');
        return parseFloat(cleanedPrice) || 0;
    }
    return price || 0;
};

// Thank You Component
const Thankyou = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { cartItems, clearCart } = useCart();

    const PAYMENT_METHOD = location.state?.paymentMethod || "Cash on Delivery";

    const SHIPPING = 0.00;
    const TAXES = 10.00; // Rs. 10.00 Fixed Tax

    // Dummy values for order info
    const ORDER_ID = `#${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
    const TRANSACTION_ID = `${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    const ESTIMATE_DELIVERY_DATE = "28 December 2025";
    const ORDER_DATE = getCurrentDate();

    // Get actual product details merged with quantity
    const productsInOrder = cartItems
        .map(item => {
            // Ensure comparison handles both string and number IDs correctly.
            const product = AllProducts.find(p => String(p.id) === String(item.id));

            if (!product) {
                console.warn(`Product ID ${item.id} not found in AllProducts.`);
                return null;
            }

            const unitPrice = parsePriceToNumber(product.price);

            return {
                ...product,
                quantity: item.quantity,
                unitPrice: unitPrice,
                itemSubtotal: unitPrice * item.quantity,
            };
        })
        .filter(product => product !== null);

    // Subtotal calculation
    const subtotal = productsInOrder.reduce((total, item) => total + item.itemSubtotal, 0);

    // Final Total calculation now includes Taxes and Shipping, no Discount subtraction
    const total = subtotal + SHIPPING + TAXES;

    // Currency formatting helper
    const formatCurrency = (amount) =>
        `Rs.${amount.toFixed(2)}`;

    // clearCart is now inside handleDownloadInvoice
    const handleDownloadInvoice = () => {
        const confirmDownload = window.confirm(
            `Invoice for Order ID: ${ORDER_ID} is ready to download. Click OK to download and go to the Home Page.`
        );

        if (confirmDownload) {
            // Only clear cart WHEN the user confirms download AND redirection
            clearCart();
            console.log("Invoice simulated download complete. Cart cleared.");
            navigate('/');
        }
    };

    // Fallback for empty cart 
    if (productsInOrder.length === 0) {
        return (
            <>
                <Navbar />
                <section className="thankyou-section-container-fluid">
                    <div className="thankyou-content-wrapper">
                        <div className="thankyou-header-box">
                            <h2 className="thankyou-main-heading">Order Received</h2>
                            <p className="thankyou-sub-text">Thank You. Your order has been placed.</p>
                        </div>
                        <p style={{ textAlign: 'center', margin: '50px 0' }}>
                            Order details are not available. Please check your email for confirmation. (DEBUG: productsInOrder is empty)
                        </p>
                        <div className="text-center">
                            <button className="download-btn" onClick={() => navigate('/')}>
                                Go to Home Page
                            </button>
                        </div>
                    </div>
                </section>
                <Footer />
            </>
        );
    }

    // successful render
    return (
        <>
            <Navbar />

            <section className="thankyou-section-container-fluid">
                <div className="thankyou-content-wrapper">

                    {/* Header */}
                    <div className="thankyou-header-box">
                        <h2 className="thankyou-main-heading">Order Completed</h2>
                        <p className="thankyou-sub-text">Thank You. Your order has been received</p>
                    </div>

                    {/* Order Information Row */}
                    <div className="thankyou-info-row row">

                        {/* Order ID */}
                        <div className="col-12 col-md-2 thankyou-info-item">
                            <span className="info-label">Order ID</span>
                            <span className="info-value">{ORDER_ID}</span>
                        </div>

                        {/* Payment Method */}
                        <div className="col-12 col-md-3 thankyou-info-item">
                            <span className="info-label">Payment Method</span>
                            <span className="info-value thankyou-payment-method-value">{PAYMENT_METHOD}</span>
                        </div>

                        {/* Transaction ID */}
                        <div className="col-12 col-md-3 thankyou-info-item">
                            <span className="info-label">Transaction Id</span>
                            <span className="info-value">{TRANSACTION_ID}</span>
                        </div>

                        {/* Estimate Delivery */}
                        <div className="col-12 col-md-2 thankyou-info-item">
                            <span className="info-label">Estimate Delivery</span>
                            <span className="info-value">{ESTIMATE_DELIVERY_DATE}</span>
                        </div>

                        {/* Download Button */}
                        <div className="col-12 col-md-2 thankyou-info-item thankyou-download-button-col">
                            <button className="download-btn" onClick={handleDownloadInvoice}>
                                Download Invoice
                            </button>
                        </div>
                    </div>

                    {/* Order Details */}
                    <h3 className="thankyou-order-details-heading">Order Details</h3>
                    <h4 className="thankyou-products-heading">Products</h4>

                    {/* Product List */}
                    <div className="thankyou-product-list">
                        {productsInOrder.map((product) => (
                            <div key={product.id} className="thankyou-product-item row">
                                <div className="col-lg-1 col-md-2 col-sm-3 col-3 thankyou-product-image-col">
                                    <ProductImage src={product.image} />
                                </div>

                                {/* Product Name and Date Column */}
                                <div className="col-lg-8 col-md-7 col-sm-6 col-6 thankyou-product-name-col">
                                    {/* Product Name (and Quantity) */}
                                    <span className="thankyou-product-name">
                                        {product.name} ({product.quantity} Qty)
                                    </span>
                                    {/* Order Date */}
                                    <span className="thankyou-product-date">Ordered On: {ORDER_DATE}</span>
                                </div>

                                {/* Product Price/Subtotal Column */}
                                <div className="col-lg-3 col-md-3 col-sm-3 col-3 thankyou-product-price-col">
                                    <span className="thankyou-product-price">
                                        {formatCurrency(product.itemSubtotal)}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Summary Section (Shippping and Taxes only) */}
                    <div className="thankyou-summary-section">

                        {/* Subtotal - Added for clarity */}
                        <div className="thankyou-summary-line thankyou-subtotal-line row">
                            <span className="col-9 thankyou-summary-label">Subtotal</span>
                            <span className="col-3 thankyou-summary-value thankyou-subtotal-amount">
                                {formatCurrency(subtotal)}
                            </span>
                        </div>

                        {/* Shipping */}
                        <div className="thankyou-summary-line thankyou-shipping-line row">
                            <span className="col-9 thankyou-summary-label">Shipping</span>
                            <span className="col-3 thankyou-summary-value thankyou-shipping-amount">
                                {formatCurrency(SHIPPING)}
                            </span>
                        </div>

                        {/* Taxes */}
                        <div className="thankyou-summary-line thankyou-taxes-line row">
                            <span className="col-9 thankyou-summary-label">Taxes</span>
                            <span className="col-3 thankyou-summary-value thankyou-taxes-amount">
                                {formatCurrency(TAXES)}
                            </span>
                        </div>
                    </div>

                    {/* Total */}
                    <div className="thankyou-total-section row">
                        <span className="col-9 thankyou-total-label">Total</span>
                        <span className="col-3 thankyou-total-value">{formatCurrency(total)}</span>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
};

export default Thankyou;