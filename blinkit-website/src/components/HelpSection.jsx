import React, { useState } from 'react';
import { IoSend } from 'react-icons/io5';

import supportImage from '../assets/images/support-agent.png';

// Simple check for non-empty string
const isRequired = (value) => value && value.trim() !== '';

// conditionally apply error style to input
const getFormControlClass = (className, hasError) => {
    // Reusing the error border class from Checkout.jsx
    return `${className} ${hasError ? 'input1-error-border' : ''}`;
};

const HelpSection = () => {
    // 1. State for Form Inputs
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
        subject: '',
        message: '',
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

    // 4. Validation Logic (Simplified for contact form)
    const validateForm = () => {
        const newErrors = {};
        let isValid = true;

        // Validation Rules
        if (!isRequired(formData.firstName)) { newErrors.firstName = "First Name is required."; isValid = false; }
        if (!isRequired(formData.lastName)) { newErrors.lastName = "Last Name is required."; isValid = false; }

        if (!isRequired(formData.phone)) { newErrors.phone = "Phone is required."; isValid = false; }
        else if (formData.phone.length < 8 || !/^\d+$/.test(formData.phone)) { newErrors.phone = "Invalid Phone Number."; isValid = false; }

        if (!isRequired(formData.email)) { newErrors.email = "E-Mail is required."; isValid = false; }
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) { newErrors.email = "Invalid email format."; isValid = false; }

        if (!isRequired(formData.subject)) { newErrors.subject = "Subject is required."; isValid = false; }
        if (!isRequired(formData.message)) { newErrors.message = "Message is required."; isValid = false; }

        setErrors(newErrors);
        return isValid;
    };


    // 5. Handle Form Submission
    const handleSubmit = (e) => {
        e.preventDefault();

        if (validateForm()) {
            console.log("Form data submitted:", formData);

            // Success Action: Show alert and clear fields
            alert("Request submitted successfully! We will contact you soon.");

            // Clear the form fields
            setFormData({
                firstName: '',
                lastName: '',
                phone: '',
                email: '',
                subject: '',
                message: '',
            });
            setErrors({}); // Clear errors as well

        } else {
            console.log("Form validation failed.");
        }
    };

    return (
        <section className="help-section-container">
            <div className="container-fluid">
                <div className="row help-contact-row align-items-center justify-content-center">

                    {/* 1. Contact Form Column (Left Side) */}
                    <div className="col-lg-6 col-md-10 col-sm-12 help-form-col">
                        <div className="help-form-wrapper">
                            <form className="help-contact-form" onSubmit={handleSubmit}>

                                {/* Name Row */}
                                <div className="row help-form-row">
                                    <div className="col-md-6 help-input-col">
                                        <label htmlFor="firstName" className="help-label">First Name*</label>
                                        <input
                                            type="text"
                                            id="firstName"
                                            placeholder="Ex.John"
                                            className={getFormControlClass('help-input', errors.firstName)}
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            required
                                        />
                                        {errors.firstName && <p className="error1-message">{errors.firstName}</p>}
                                    </div>
                                    <div className="col-md-6 help-input-col">
                                        <label htmlFor="lastName" className="help-label">Last Name*</label>
                                        <input
                                            type="text"
                                            id="lastName"
                                            placeholder="Ex.Doe"
                                            className={getFormControlClass('help-input', errors.lastName)}
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            required
                                        />
                                        {errors.lastName && <p className="error1-message">{errors.lastName}</p>}
                                    </div>
                                </div>

                                {/* Contact Row */}
                                <div className="row help-form-row">
                                    <div className="col-md-6 help-input-col">
                                        <label htmlFor="phone" className="help-label">Phone*</label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            placeholder="Enter Phone Number"
                                            className={getFormControlClass('help-input', errors.phone)}
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                        />
                                        {errors.phone && <p className="error1-message">{errors.phone}</p>}
                                    </div>
                                    <div className="col-md-6 help-input-col">
                                        <label htmlFor="email" className="help-label">E-Mail*</label>
                                        <input
                                            type="email"
                                            id="email"
                                            placeholder="Enter E-Mail Id"
                                            className={getFormControlClass('help-input', errors.email)}
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                        {errors.email && <p className="error1-message">{errors.email}</p>}
                                    </div>
                                </div>

                                {/* Subject */}
                                <div className="row help-form-row">
                                    <div className="col-12 help-input-col">
                                        <label htmlFor="subject" className="help-label">Subject*</label>
                                        <input
                                            type="text"
                                            id="subject"
                                            placeholder="Enter here"
                                            className={getFormControlClass('help-input', errors.subject)}
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                        />
                                        {errors.subject && <p className="error1-message">{errors.subject}</p>}
                                    </div>
                                </div>

                                {/* Message */}
                                <div className="row help-form-row">
                                    <div className="col-12 help-input-col">
                                        <label htmlFor="message" className="help-label">Your Message*</label>
                                        <textarea
                                            id="message"
                                            rows="4"
                                            placeholder="Enter here"
                                            className={getFormControlClass('help-input help-textarea', errors.message)}
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                        />
                                        {errors.message && <p className="error1-message">{errors.message}</p>}
                                    </div>
                                </div>

                                {/* Submit Button */}
                                <div className="row help-form-row">
                                    <div className="col-12 help-submit-col">
                                        <button type="submit" className="help-submit-btn">
                                            Send Query
                                            <IoSend className="help-submit-icon" size={18} />
                                        </button>
                                    </div>
                                </div>

                            </form>
                        </div>
                    </div>

                    {/* 2. Image Column (Right Side) */}
                    <div className="col-lg-4 d-none d-lg-flex help-image-col">
                        <div className="help-image-wrapper">
                            <img src={supportImage} alt="Customer Support Agent" className="help-agent-img" />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default HelpSection;