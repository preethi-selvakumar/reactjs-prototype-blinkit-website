import React, { useState } from "react";
import { IoCloseOutline } from "react-icons/io5";
import { LuEye, LuEyeOff } from "react-icons/lu";

import { useAuth, useHomeModals } from "../context/AppContext";

import modalBgImage from "../assets/images/signup-model-bg-image.png";

// Simple email validation regex
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Password validation regex:
// Must contain at least 6 characters, one uppercase letter, one lowercase letter, and one number.
const PASSWORD_STRENGTH_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;
const MIN_PASSWORD_LENGTH = 6;

// SignUpModal Component (for Sign Up)
const SignUpModal = ({ show, handleClose }) => {
    const { register } = useAuth();
    const { switchToLogin } = useHomeModals();

    const [showPassword, setShowPassword] = useState(false);
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({}); // New state for validation errors

    if (!show) return null;

    // Validation Function
    const validateForm = () => {
        const newErrors = {};
        let isValid = true;

        if (!fullName.trim()) {
            newErrors.fullName = "Full Name is required.";
            isValid = false;
        } else if (fullName.trim().length < 3) {
            newErrors.fullName = "Full Name must be at least 3 characters.";
            isValid = false;
        }

        if (!email.trim()) {
            newErrors.email = "Email is required.";
            isValid = false;
        } else if (!EMAIL_REGEX.test(email)) {
            newErrors.email = "Invalid email format.";
            isValid = false;
        }

        // password validation
        if (!password) {
            newErrors.password = "Password is required.";
            isValid = false;
        } else if (password.length < MIN_PASSWORD_LENGTH) {
            newErrors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
            isValid = false;
        } else if (!PASSWORD_STRENGTH_REGEX.test(password)) {
            newErrors.password = "Must include 1 Uppercase letter, 1 Lowercase letter, and 1 number.";
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleRegistrationAttempt = (e) => {
        e.preventDefault();

        if (validateForm()) {
            // Register function logs in the user automatically based on AppContext logic
            const success = register(fullName, email, password);

            if (success) {
                alert(`Registration successful for ${fullName}!`);
                handleClose();
            } else {
                alert("Registration failed. Please try again.");
            }
        }
    };

    // Helper to conditionally apply error style to input
    const getFormControlClass = (field) => {
        return `signup-form-control ${errors[field] ? 'input-error-border' : ''}`;
    };

    return (
        <div className="signup-modal-overlay">
            <div className="signup-modal-dialog">
                <div className="row signup-modal-inner-row">

                    <div className="col-lg-5 col-md-12 signup-form-col">
                        <button
                            type="button"
                            className="signup-modal-close-btn"
                            onClick={handleClose}
                            aria-label="Close"
                        >
                            <IoCloseOutline size={30} />
                        </button>

                        <div className="signup-content-wrapper">
                            <div className="text-left signup-modal-header">
                                {/* Title */}
                                <h3 className="signup-modal-title">Sign Up</h3>
                            </div>

                            <div className="signup-modal-body">

                                {/* Full Name */}
                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    className={getFormControlClass('fullName')}
                                    value={fullName}
                                    onChange={(e) => {
                                        setFullName(e.target.value);
                                        // Clear error when user starts typing
                                        if (errors.fullName) setErrors(prev => ({ ...prev, fullName: '' }));
                                    }}
                                />
                                {errors.fullName && <p className="error-message">{errors.fullName}</p>}


                                {/* Email */}
                                <input
                                    type="email"
                                    placeholder="Email"
                                    className={getFormControlClass('email')}
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        // Clear error when user starts typing
                                        if (errors.email) setErrors(prev => ({ ...prev, email: '' }));
                                    }}
                                />
                                {errors.email && <p className="error-message">{errors.email}</p>}

                                {/* Password */}
                                <div className="signup-password-input-group">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Password"
                                        className={getFormControlClass('password')}
                                        value={password}
                                        onChange={(e) => {
                                            setPassword(e.target.value);
                                            // Clear error when user starts typing
                                            if (errors.password) setErrors(prev => ({ ...prev, password: '' }));
                                        }}
                                    />
                                    <span
                                        className="signup-password-toggle-icon"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? <LuEye size={20} /> : <LuEyeOff size={20} />}
                                    </span>
                                </div>
                                {errors.password && <p className="error-message">{errors.password}</p>}

                                {/* Sign Up Button */}
                                <button
                                    className="signup-submit-btn"
                                    onClick={handleRegistrationAttempt}
                                >
                                    Sign Up
                                </button>

                                {/* Login Link */}
                                <div className="text-center signup-small-text">
                                    Already have an account?{" "}
                                    <span
                                        className="signup-login-link signup-link-btn"
                                        onClick={switchToLogin}
                                    >
                                        Log In
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Image */}
                    <div
                        className="col-lg-7 d-none d-lg-block signup-image-col"
                        style={{ backgroundImage: `url(${modalBgImage})` }}
                    >
                    </div>
                </div>

            </div>
        </div>
    );
};

export default SignUpModal;