import React, { useState } from "react";
import { IoCloseOutline } from "react-icons/io5";
import { LuEye, LuEyeOff } from "react-icons/lu";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

import { useAuth, useHomeModals } from "../context/AppContext";

import modalBgImage from "../assets/images/register-model-bg-image.png";

// Simple email validation regex
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 6;

// The component name remains RegisterModal (Used for Login).
const RegisterModal = ({ show, handleClose }) => {
    const { login } = useAuth();
    const { switchToRegister } = useHomeModals();

    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({}); // State for validation errors

    if (!show) return null;

    // Validation Function
    const validateLogin = () => {
        const newErrors = {};
        let isValid = true;

        if (!email.trim()) {
            newErrors.email = "Email is required.";
            isValid = false;
        } else if (!EMAIL_REGEX.test(email)) {
            newErrors.email = "Invalid email format.";
            isValid = false;
        }

        if (!password) {
            newErrors.password = "Password is required.";
            isValid = false;
        } else if (password.length < MIN_PASSWORD_LENGTH) {
            newErrors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    // Login action for the button (as the button text is 'Login')
    const handleLoginAttempt = (e) => {
        e.preventDefault();

        if (validateLogin()) {
            const success = login(email, password);

            if (success) {
                alert(`Login successful for ${email}!`);
                handleClose();
            } else {
                // If validation passed but login failed (wrong credentials)
                alert("Login failed. Check your email and password.");
            }
        }
        // If validation fails, errors state is already set.
    };

    // Helper to conditionally apply error style to input
    const getFormControlClass = (field) => {
        return `register-form-control ${errors[field] ? 'input-error-border' : ''}`;
    };


    return (
        <div className="register-modal-overlay">
            <div className="register-modal-dialog">

                <div className="row register-modal-inner-row">

                    {/* Left Column: Form Content (col-lg-5 = ~40% width) */}
                    <div className="col-lg-5 col-md-12 register-form-col">
                        <button
                            type="button"
                            className="register-modal-close-btn"
                            onClick={handleClose}
                            aria-label="Close"
                        >
                            <IoCloseOutline size={30} />
                        </button>

                        <div className="register-content-wrapper">
                            <div className="text-center register-modal-header">
                                {/* Title remains Register Free ! (Login Header) */}
                                <h3 className="register-modal-title">Login Now!</h3>
                            </div>

                            <div className="register-modal-body">

                                {/* Email */}
                                <input
                                    type="email"
                                    placeholder="Enter your E-mail"
                                    className={getFormControlClass('email')}
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        if (errors.email) setErrors(prev => ({ ...prev, email: '' }));
                                    }}
                                />
                                {errors.email && <p className="error-message">{errors.email}</p>}


                                {/* Password */}
                                <div className="register-password-input-group">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Password"
                                        className={getFormControlClass('password')}
                                        value={password}
                                        onChange={(e) => {
                                            setPassword(e.target.value);
                                            if (errors.password) setErrors(prev => ({ ...prev, password: '' }));
                                        }}
                                    />
                                    <span
                                        className="register-password-toggle-icon"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? <LuEye size={20} /> : <LuEyeOff size={20} />}
                                    </span>
                                </div>
                                {errors.password && <p className="error-message">{errors.password}</p>}

                                {/* login button and forget password */}
                                <div className="login-action-row">
                                    {/* Button Text is 'Login' */}
                                    <button
                                        className="login-btn-modified"
                                        onClick={handleLoginAttempt}
                                    >
                                        Login
                                    </button>

                                    {/* Forgot Password Link */}
                                    <a href="#" className="forgot-password-link">
                                        Forgot your password?
                                    </a>
                                </div>

                                {/* Social Login Divider */}
                                <div className="register-divider-text">
                                    <span>Sign Up Using</span>
                                </div>

                                {/* Social Icons */}
                                <div className="row register-social-login-icons justify-content-center">
                                    <div className="social-icons-box d-flex justify-content-around w-100">
                                        <div className="register-social-icon-wrapper">
                                            <FcGoogle size={30} />
                                        </div>
                                        <div className="col-auto register-social-icon-wrapper">
                                            <FaFacebook color="#1877F2" size={30} />
                                        </div>
                                        <div className="col-auto register-social-icon-wrapper">
                                            <FaInstagram color="#C13584" size={30} />
                                        </div>
                                        <div className="col-auto register-social-icon-wrapper">
                                            <FaTwitter color="#1DA1F2" size={30} />
                                        </div>
                                    </div>
                                </div>

                                {/* Link to switch to Register Modal */}
                                <div className="text-center mt-3 register-small-text">
                                    Don't have an account?{" "}
                                    <span
                                        className="register-create-account-link register-link-btn"
                                        onClick={switchToRegister} // This is the function that opens the SignUp Modal
                                    >
                                        Create New Account
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Image */}
                    <div
                        className="col-lg-7 d-none d-lg-block register-image-col"
                        style={{ backgroundImage: `url(${modalBgImage})` }}
                    >
                    </div>
                </div>

            </div>
        </div>
    );
};

export default RegisterModal;