import React from 'react';
import { StationeryProducts } from '../data/StationeryData';
import StationeryProductCard from '../components/StationeryProductCard';

const SimilarProducts = () => {

    // Filter the data to get only the first three products
    const similarItems = StationeryProducts.slice(0, 3);

    return (
        <div className="similar-products-container">

            {/* Heading */}
            <h2 className="similar-products-title">Similar Products</h2>
            <div className="row justify-content-center similar-products-row">

                {/* Map through the first three items and render the card component */}
                {similarItems.map(product => (
                    <div className="col-12 col-sm-6 col-md-4 similar-products-col" key={product.id}>
                        <StationeryProductCard product={product} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SimilarProducts;