import React from 'react';
import { Link } from 'react-router-dom';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

import { StationeryProducts } from '../data/StationeryData';
import StationeryProductCard from '../components/StationeryProductCard';

const Categories = () => {
    return (
        <>
            <Navbar />

            {/* Main Page Content (Categories Section) */}
            <section className="categories-stationary-section py-5">
                <div className="container">

                    {/* Heading */}
                    <div className="row justify-content-center text-center mb-5">
                        <div className="col-12">
                            <h2 className="categories-stationary-main-heading">Stationary Categories Products</h2>
                        </div>
                    </div>

                    {/* Product Grid */}
                    <div className="row">
                        {StationeryProducts.map((product) => (
                            <div
                                key={product.id}
                                className="col-lg-4 col-md-6 col-12 mb-4"
                            >
                                <StationeryProductCard product={product} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />

        </>
    );
};

export default Categories;