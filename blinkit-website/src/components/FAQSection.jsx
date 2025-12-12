import React, { useState } from 'react';
import { IoIosArrowUp, IoIosArrowDown } from 'react-icons/io';

// FAQ Data
const faqData = [
    {
        id: 1,
        question: '1. How do I place an order on the website?',
        answer: 'You can browse the categories, select your products, add them to your cart, and proceed to checkout. Choose your delivery address and complete payment to place the order.',
    },
    {
        id: 2,
        question: '2. Do I need an account to place an order?',
        answer: 'Yes, creating an account is necessary. It helps us save your details for faster future checkouts and easy tracking of your orders.',
    },
    {
        id: 3,
        question: '3. How do I find products quickly?',
        answer: 'Use the search bar at the top of the page. You can also browse through the "Popular Categories" section or filter products within each category.',
    },
    {
        id: 4,
        question: '4. Are all products available for instant delivery?',
        answer: 'Most of our grocery and essential items are available for instant delivery. Delivery speed might vary slightly based on your location and product availability.',
    },
    {
        id: 5,
        question: '5. How do I reorder items I previously purchased?',
        answer: 'Go to the "My Account" section, navigate to "Order History," and you can quickly reorder items from a past purchase.',
    },
];

const FAQSection = () => {
    // State to track which FAQ item is currently open
    const [openId, setOpenId] = useState(null);

    // Function to toggle the open state
    const toggleFAQ = (id) => {
        setOpenId(openId === id ? null : id);
    };

    return (
        <section className="faq-section">
            <div className="container-fluid">

                {/* Main Heading (Centered, Orange Color) */}
                <div className="row justify-content-center text-center">
                    <div className="col-12">
                        <h2 className="faq-main-heading">
                            FAQ Question & Answers
                        </h2>
                    </div>
                </div>

                {/* FAQ Items Row */}
                <div className="row justify-content-center mt-5">
                    <div className="col-lg-8 col-md-10 col-sm-12">
                        {faqData.map((item) => (
                            <div
                                key={item.id}
                                className={`faq-item ${openId === item.id ? 'faq-open' : ''}`}
                            >
                                {/* Question Bar (Clickable) */}
                                <div
                                    className="faq-question-bar"
                                    onClick={() => toggleFAQ(item.id)}
                                >
                                    <p className="faq-question-text">{item.question}</p>

                                    {/* Dropdown Icon */}
                                    <div className="faq-icon-wrapper">
                                        {openId === item.id ? (
                                            <IoIosArrowDown className="faq-icon" /> // Down arrow when open
                                        ) : (
                                            <IoIosArrowUp className="faq-icon" /> // Up arrow when closed
                                        )}
                                    </div>
                                </div>

                                {/* Answer Content */}
                                <div className="faq-answer-content">
                                    <p className="faq-answer-text">{item.answer}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQSection;