import React from 'react';
import Navbar from '../components/Navbar';
import ProductDetails from '../components/ProductDetails';
import ProductReview from '../components/ProductReview';
import SimilarProducts from '../components/SimilarProducts';
import Footer from '../components/Footer';

const ProductDescriptionPage = () => {
    return (
        <div>
            <Navbar />
            <ProductDetails />
            <ProductReview />
            <SimilarProducts />
            <Footer />
        </div>
    );
};

export default ProductDescriptionPage;