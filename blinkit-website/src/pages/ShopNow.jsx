import React, { useState } from 'react';
import { FiShoppingCart } from 'react-icons/fi';
import { FaChevronDown } from 'react-icons/fa';

// components import
import FilterSidebar from '../components/FilterSidebar';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductListingArea from '../components/ProductListingArea';

// image imports
import illustrationImage from '../assets/images/girl-working.png';
import cartImage from '../assets/images/green-cart.gif';

const ShopNow = () => {
    // state to open sidebar on mobile/tablet
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    // close function
    const handleCloseFilter = () => setIsFilterOpen(false);

    // open function
    const handleOpenFilter = () => setIsFilterOpen(true);


    return (
        <>
            <Navbar />

            <section className="sn-page-section">
                <div className="container-fluid">

                    {/* heading row */}
                    <div className="row sn-header-row">
                        <div className="col-12">
                            <h1 className="sn-main-heading">Shopnow Your favourite Products</h1>
                        </div>
                    </div>

                    {/* filter and content row */}
                    <div className="row sn-content-row">

                        {/* filter sidebar & images (left column - desktop/initial state) */}
                        <div className="col-lg-3 col-md-4 sn-sidebar-col">

                            {/* filter button (all views) */}
                            <div className="sn-filter-button-container" onClick={handleOpenFilter}>
                                <FiShoppingCart size={28} className="sn-filter-cart-icon" />
                                <span className="sn-filter-text">Filter</span>
                                <FaChevronDown size={18} className="sn-filter-dropdown-icon" />
                            </div>

                            {/* images (those that should be permanent below the filter button) */}
                            <div className="sn-images-permanent-container">
                                <img src={illustrationImage} alt="Working Illustration" className="sn-image-illustration" />
                                <img src={cartImage} alt="Green Cart Icon" className="sn-image-cart-gif" />
                            </div>
                        </div>


                        {/* main product content (right side) */}
                        <div className="col-lg-9 col-md-8 sn-products-col">
                            {/* product listing area component */}
                            <ProductListingArea />
                        </div>
                    </div>
                </div>

                {/* mobile/tablet offcanvas filter (modal view) */}
                {isFilterOpen && (
                    <div className="sn-mobile-filter-modal-overlay">
                        <FilterSidebar onClose={handleCloseFilter} />
                    </div>
                )}

            </section>

            <Footer />
        </>
    );
};

export default ShopNow;