import React from 'react';
import { IoChevronDown } from 'react-icons/io5';

import blogImage from '../assets/images/family-shopping-bags.jpg';

const BlogItem = ({ title, content }) => (
    <div className="blog-item d-flex align-items-start mb-4">
        <div className="icon-circle me-3 flex-shrink-0">
            <IoChevronDown size={20} className="blog-dropdown-icon" />
        </div>

        {/* Content */}
        <div className="blog-content-text">
            <h4 className="blog-title">{title}</h4>
            <p className="blog-text mb-0">{content}</p>
        </div>
    </div>
);

const BlogsAndUpdates = () => {
    return (
        <section className="blog-section py-5">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-12 col-md-10 col-lg-8 text-center mb-4">
                        {/* Heading and Sub-text (Center Aligned) */}
                        <h2 className="blog-main-heading">Blog & Updates</h2>
                        <p className="blog-sub-text">
                            Stay updated with helpful tips, product guides, and the latest trends from the world of quick delivery. Discover smarter ways to shop and make your everyday life easier.
                        </p>
                    </div>
                </div>

                <div className="row mt-4 align-items-center">
                    {/* Left Column: Blog Content */}
                    <div className="col-12 col-lg-7">
                        <div className="blog-items-list pe-lg-5">
                            <BlogItem
                                title="How to Save More on Your Daily Essentials"
                                content="Discover smart shopping tips, coupon tricks, and bulk-buying suggestions to help you cut down your monthly expenses without compromising on quality."
                            />

                            <BlogItem
                                title="Why Quick Delivery Makes Life Easier"
                                content="From last-minute grocery needs to daily essentials, learn how fast delivery services help you save time, reduce stress, and make your routine smoother."
                            />

                            <BlogItem
                                title="Behind the Scenes: How Our Delivery Works"
                                content="Go inside the process — from receiving your order to packing, dispatching, and doorstep delivery. A transparent look into how we deliver your items so quickly."
                            />
                        </div>
                    </div>

                    {/* Right Column: Image */}
                    <div className="col-12 col-lg-5 mt-4 mt-lg-0 d-flex justify-content-center">
                        <div className="blog-image-wrapper">
                            <img
                                src={blogImage}
                                alt="Family with shopping bags smiling"
                                className="img-fluid blog-main-image"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BlogsAndUpdates;