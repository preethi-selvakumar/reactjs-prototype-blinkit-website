import React from 'react';
import Navbar from '../components/Navbar';
import AboutSection from '../components/AboutSection';
import OurTeam from '../components/OurTeam';
import Footer from '../components/Footer';

const AboutUs = () => {
    return (
        <div>
            <Navbar />
            <AboutSection />
            <OurTeam />
            <Footer />
        </div>
    );
};

export default AboutUs;