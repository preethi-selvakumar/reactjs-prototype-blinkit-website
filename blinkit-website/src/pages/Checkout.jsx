import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/AppContext';
import { AllProducts } from '../data/mergedProducts';
import CartLogic from '../components/CartLogic';

// Simple check for non-empty string
const isRequired = (value) => value && value.trim() !== '';

// Helper to conditionally apply error style to input
const getFormControlClass = (className, hasError) => {
    return `${className} ${hasError ? 'input1-error-border' : ''}`;
};

const Checkout = () => {
    const { cartItems } = useCart();
    const navigate = useNavigate(); // Initialize useNavigate
    // Reusing CartLogic to get summary details
    const { subtotal, totalItems, taxes, total } = CartLogic(cartItems, AllProducts);

    // 1. State for Form Inputs
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        country: '',
        phone: '',
        email: '',
        streetAddress: '',
        state: '',
        zipCode: '',
        deliveryAddress: '',
    });

    // 2. State for Validation Errors
    const [errors, setErrors] = useState({});

    // 3. Handle Input Changes
    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
        // Clear error when user starts typing
        if (errors[id]) {
            setErrors(prev => ({ ...prev, [id]: '' }));
        }
    };

    // 4. Validation Logic
    const validateForm = () => {
        const newErrors = {};
        let isValid = true;
        // Validation Rules
        if (!isRequired(formData.firstName)) { newErrors.firstName = "First Name is required."; isValid = false; }
        if (!isRequired(formData.lastName)) { newErrors.lastName = "Last Name is required."; isValid = false; }
        if (!isRequired(formData.country)) { newErrors.country = "Country is required."; isValid = false; }
        if (!isRequired(formData.phone)) { newErrors.phone = "Phone is required."; isValid = false; }
        else if (formData.phone.length < 10 || !/^\d+$/.test(formData.phone)) { newErrors.phone = "Invalid Phone Number."; isValid = false; }
        if (!isRequired(formData.email)) { newErrors.email = "E-Mail is required."; isValid = false; }
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) { newErrors.email = "Invalid email format."; isValid = false; }
        if (!isRequired(formData.streetAddress)) { newErrors.streetAddress = "Street Address is required."; isValid = false; }
        if (!isRequired(formData.state)) { newErrors.state = "State is required."; isValid = false; }
        if (!isRequired(formData.zipCode)) { newErrors.zipCode = "Zip Code is required."; isValid = false; }
        if (!isRequired(formData.deliveryAddress)) { newErrors.deliveryAddress = "Delivery Address is required."; isValid = false; }

        setErrors(newErrors);
        return isValid;
    };

    // Placeholder function for form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        if (validateForm()) {
            const confirmed = window.confirm('Billing Details validated. Proceed to Payment?');
            if (confirmed) {
                // Navigate to the Payment page
                navigate('/payment');
            }
        } else {
            console.log("Form validation failed.");
        }
    };

    return (
        <>
            <Navbar />

            <section className="checkout-page-section">
                <div className="container checkout-container-fluid">
                    <div className="row justify-content-center">

                        {/* 1. Main Column for Form and Summary (Centered and Stacked) */}
                        <div className="col-12 col-lg-10 mb-4 mx-auto">

                            {/* Billing Details Form (Top Half) */}
                            <div className="checkout-billing-card">

                                <h3 className="checkout-billing-title">Billing Details</h3>

                                <form onSubmit={handleSubmit}>
                                    <div className="row">

                                        {/* Row 1: First Name, Last Name, Country */}
                                        <div className="col-12 col-md-4 mb-3">
                                            <label htmlFor="firstName" className="checkout-label">First Name*</label>
                                            <input
                                                type="text"
                                                id="firstName"
                                                placeholder="Ex.John"
                                                className={getFormControlClass('checkout-input', errors.firstName)}
                                                value={formData.firstName}
                                                onChange={handleChange}
                                                required
                                            />
                                            {errors.firstName && <p className="error1-message">{errors.firstName}</p>}
                                        </div>
                                        <div className="col-12 col-md-4 mb-3">
                                            <label htmlFor="lastName" className="checkout-label">Last Name*</label>
                                            <input
                                                type="text"
                                                id="lastName"
                                                placeholder="Ex.Doe"
                                                className={getFormControlClass('checkout-input', errors.lastName)}
                                                value={formData.lastName}
                                                onChange={handleChange}
                                                required
                                            />
                                            {errors.lastName && <p className="error1-message">{errors.lastName}</p>}
                                        </div>
                                        <div className="col-12 col-md-4 mb-3">
                                            <label htmlFor="country" className="checkout-label">Country*</label>
                                            <select
                                                id="country"
                                                className={getFormControlClass('checkout-input checkout-select', errors.country)}
                                                value={formData.country}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">Select Country</option>
                                                <option value="IN">India</option>
                                                <option value="US">United States</option>
                                            </select>
                                            {errors.country && <p className="error1-message">{errors.country}</p>}
                                        </div>

                                        {/* Row 2: Phone, E-Mail, Street Address */}
                                        <div className="col-12 col-md-4 mb-3">
                                            <label htmlFor="phone" className="checkout-label">Phone*</label>
                                            <input
                                                type="tel"
                                                id="phone"
                                                placeholder="Enter Phone Number"
                                                className={getFormControlClass('checkout-input', errors.phone)}
                                                value={formData.phone}
                                                onChange={handleChange}
                                                required
                                            />
                                            {errors.phone && <p className="error1-message">{errors.phone}</p>}
                                        </div>
                                        <div className="col-12 col-md-4 mb-3">
                                            <label htmlFor="email" className="checkout-label">E-Mail*</label>
                                            <input
                                                type="email"
                                                id="email"
                                                placeholder="Enter E-Mail Id"
                                                className={getFormControlClass('checkout-input', errors.email)}
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                            />
                                            {errors.email && <p className="error1-message">{errors.email}</p>}
                                        </div>
                                        <div className="col-12 col-md-4 mb-3">
                                            <label htmlFor="streetAddress" className="checkout-label">Street Address*</label>
                                            <input
                                                type="text"
                                                id="streetAddress"
                                                placeholder="Enter Street Address"
                                                className={getFormControlClass('checkout-input', errors.streetAddress)}
                                                value={formData.streetAddress}
                                                onChange={handleChange}
                                                required
                                            />
                                            {errors.streetAddress && <p className="error1-message">{errors.streetAddress}</p>}
                                        </div>

                                        {/* Row 3: State, Zip Code, Delivery Address */}
                                        <div className="col-12 col-md-4 mb-3">
                                            <label htmlFor="state" className="checkout-label">State*</label>
                                            <select
                                                id="state"
                                                className={getFormControlClass('checkout-input checkout-select', errors.state)}
                                                value={formData.state}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">Select state</option>
                                                <option value="TN">Tamil Nadu</option>
                                                <option value="KL">Kerala</option>
                                            </select>
                                            {errors.state && <p className="error1-message">{errors.state}</p>}
                                        </div>
                                        <div className="col-12 col-md-4 mb-3">
                                            <label htmlFor="zipCode" className="checkout-label">Zip Code*</label>
                                            <input
                                                type="text"
                                                id="zipCode"
                                                placeholder="Select Zipcode"
                                                className={getFormControlClass('checkout-input', errors.zipCode)}
                                                value={formData.zipCode}
                                                onChange={handleChange}
                                                required
                                            />
                                            {errors.zipCode && <p className="error1-message">{errors.zipCode}</p>}
                                        </div>
                                        <div className="col-12 col-md-4 mb-3">
                                            <label htmlFor="deliveryAddress" className="checkout-label">Delivery Address*</label>
                                            <input
                                                type="text"
                                                id="deliveryAddress"
                                                placeholder="Enter Delivery Address"
                                                className={getFormControlClass('checkout-input', errors.deliveryAddress)}
                                                value={formData.deliveryAddress}
                                                onChange={handleChange}
                                                required
                                            />
                                            {errors.deliveryAddress && <p className="error1-message">{errors.deliveryAddress}</p>}
                                        </div>

                                    </div>
                                </form>
                            </div>

                            {/* Order Summary Card (Bottom Half - Cart Summary Structure) */}
                            <div className="cart-summary-card checkout-summary-card">
                                <h3 className="cart-summary-title">Order Summary</h3>
                                {/* Summary Items (Omitted for brevity) */}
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
                                <div className="cart-total-row">
                                    <span className="cart-summary-total-label">Total</span>
                                    <span className="cart-summary-total-value">${total}</span>
                                </div>

                                {/* Checkout Button (Text changed to Proceed to Payment) */}
                                <button type="submit" className="checkout-place-order-btn" onClick={handleSubmit}>
                                    Proceed to Payment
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

export default Checkout;