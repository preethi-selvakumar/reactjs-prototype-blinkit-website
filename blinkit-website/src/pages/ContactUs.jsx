import React from 'react';
import Navbar from '../components/Navbar';
import ContactSection from '../components/ContactSection';
import SupportContact from '../components/SupportContact';
import Footer from '../components/Footer';

const ContactUs = () => {
    return (
        <div>
            <Navbar />
            <ContactSection />
            <SupportContact />
            <Footer />
        </div>
    );
};

export default ContactUs;