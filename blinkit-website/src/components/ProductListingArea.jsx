import React, { useMemo } from 'react';
import StationeryProductCard from './StationeryProductCard';
import { OtherProducts } from '../data/OtherProductsData';
// we use filter context
import { useFilter } from '../context/AppContext';

// 3 rows x 3 cards = 9 items
const PRODUCTS_TO_DISPLAY = 9;

// filter logic: this is where the data is filtered
const applyFilters = (products, filters) => {
    let filtered = products;

    // 1. category filter
    if (filters.category) {
        filtered = filtered.filter(product => product.category === filters.category);
    }

    // 2. offer filter
    if (filters.offer) {
        filtered = filtered.filter(product => product.offer === filters.offer);
    }

    // 3. price sorting / filtering
    // the price field must be numeric for price comparison.
    if (filters.price === 'Low to High') {
        filtered = filtered.sort((a, b) => a.price - b.price);
    } else if (filters.price === 'High to Low') {
        filtered = filtered.sort((a, b) => b.price - a.price);
    }

    // 4. rating filter (placeholder)
    if (filters.rating === '5_star') {
        // rating logic can be added here
    }

    return filtered;
};

const ProductListingArea = () => {
    // use filter context
    const { activeFilters } = useFilter();

    // we get the filtered data using usememo
    const filteredProducts = useMemo(() => {
        // we filter otherproducts
        return applyFilters(OtherProducts, activeFilters);
    }, [activeFilters]);

    // to show only the first 9 products
    const productsToShow = filteredProducts.slice(0, PRODUCTS_TO_DISPLAY);

    return (
        // this class (product-listing-grid) determines the styling.
        <div className="product-listing-grid">
            {productsToShow.length > 0 ? (
                productsToShow.map(product => (
                    <StationeryProductCard key={product.id} product={product} />
                ))
            ) : (
                <p className="no-products-message">No products found for the selected filters.</p>
            )}
        </div>
    );
};

export default ProductListingArea;