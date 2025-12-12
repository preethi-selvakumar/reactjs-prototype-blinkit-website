import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import paymentImage from '../assets/images/payment-delivery-rider.png';
import { FcGoogle } from 'react-icons/fc';
import { SiVisa } from 'react-icons/si';
import { BiDollar } from 'react-icons/bi';
import { FaMoneyBillAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const PaymentMethods = [
    { id: 'googlePay', name: 'Google Pay Payment', icon: <FcGoogle size={24} /> },
    { id: 'upi', name: 'UPI Payment Gateway', icon: <FaMoneyBillAlt size={24} color="#00C853" /> },
    { id: 'debit', name: 'Debit Payment Gateway', icon: <SiVisa size={24} color="#0091EA" /> },
    { id: 'cod', name: 'Cash on Delivery ( COD )', icon: <BiDollar size={24} color="#FFA000" /> },
];

const Payment = () => {
    const [selectedMethod, setSelectedMethod] = useState(null);
    const navigate = useNavigate(); // Initialize useNavigate (If needed for success page)

    const handleConfirmPayment = () => {
        if (!selectedMethod) {
            alert("Please select a payment method before confirming.");
            return;
        }

        // Find the full name of the selected payment method for the confirmation message and state passing
        const selectedMethodDetails = PaymentMethods.find(m => m.id === selectedMethod);
        const paymentName = selectedMethodDetails ? selectedMethodDetails.name : selectedMethod;

        // Final confirmation before simulated order placement
        const confirmed = window.confirm(`Confirm order placement using ${paymentName}?`);

        if (confirmed) {
            // Navigate to Thankyou page and pass selectedMethod name in state
            navigate('/thankyou', {
                state: {
                    paymentMethod: paymentName
                }
            });
        }
    };

    return (
        <>
            <Navbar />

            <section className="payment-page-section">
                <div className="container payment-container">
                    <div className="row justify-content-center">

                        {/* Payment Card Container (Centered) */}
                        <div className="col-12 col-md-10 col-lg-8 payment-card-col">
                            <div className="payment-main-card">

                                {/* Top Green Header */}
                                <div className="payment-header-green">
                                    Choose your Payment & Receive the Product
                                </div>

                                {/* Main Content Row */}
                                <div className="row payment-content-row">

                                    {/* Left Side: Image and Text */}
                                    <div className="col-12 col-md-6 payment-image-col">
                                        <div className="payment-one-tab-text">One tab to Pay →</div>

                                        {/* Image Display */}
                                        <div className="payment-rider-image-placeholder">
                                            <img src={paymentImage} alt="Delivery Rider" className="payment-rider-image" />
                                        </div>
                                    </div>

                                    {/* Right Side: Payment Options */}
                                    <div className="col-12 col-md-6 payment-options-col">
                                        {PaymentMethods.map((method) => (
                                            <div
                                                key={method.id}
                                                className={`payment-option ${selectedMethod === method.id ? 'option-selected' : ''}`}
                                                onClick={() => setSelectedMethod(method.id)}
                                            >
                                                <span className="payment-icon">{method.icon}</span>
                                                <span className="payment-name">{method.name}</span>
                                            </div>
                                        ))}
                                    </div>

                                </div>

                                {/* Confirm Payment Button Wrapper */}
                                <div className="confirm-payment-btn-wrapper">
                                    <button
                                        className="confirm-payment-btn"
                                        onClick={handleConfirmPayment}
                                    >
                                        Confirm Payment
                                    </button>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
};

export default Payment;