import React from 'react';
import Navbar from '../components/Navbar';
import BlogsAndUpdates from '../components/BlogsAndUpdates';
import ReviewAndRating from '../components/ReviewAndRating';
import Footer from '../components/Footer';

const Blogs = () => {
    return (
        <div>
            <Navbar />
            <BlogsAndUpdates />
            <ReviewAndRating />
            <Footer />
        </div>
    );
};

export default Blogs;