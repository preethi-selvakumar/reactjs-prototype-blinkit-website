import React from 'react';
import { FiX } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';
import { useFilter } from '../context/AppContext';

const FilterSidebar = ({ onClose }) => {

    // using filter context
    const { updateFilter, activeFilters, clearAllFilters } = useFilter();

    const handleRadioChange = (filterType, value) => {
        const contextFilterType =
            ['stationery', 'fruits', 'home'].includes(filterType)
                ? 'category'
                : filterType;

        const isCurrentlyActive = activeFilters[contextFilterType] === value;

        const newValue = isCurrentlyActive ? null : value;

        updateFilter(contextFilterType, newValue);
    };

    const handleApplyFilters = () => {
        onClose();
    };

    const handleClearFilters = () => {
        clearAllFilters();
        onClose();
    };

    return (
        <div className="filter-sidebar-wrapper">
            <div className="filter-sidebar-container">

                {/* header row */}
                <div className="filter-sidebar-header-row">
                    <button className="filter-sidebar-clear-btn" onClick={handleClearFilters}>
                        clear filters
                    </button>

                    <div className="filter-sidebar-close-box">
                        <FiX
                            size={24}
                            className="filter-sidebar-close-icon"
                            onClick={onClose}
                        />
                    </div>
                </div>

                <h3 className="filter-sidebar-heading">select categories</h3>

                {/* stationery section */}
                <div className="filter-sidebar-section">
                    <h4 className="filter-sidebar-sub-heading">stationery & office</h4>
                    <div className="filter-sidebar-options">
                        <label className="filter-sidebar-label">
                            <input
                                type="radio"
                                name="category_group"
                                checked={activeFilters.category === 'Stationery'}
                                onChange={() => handleRadioChange('stationery', 'Stationery')}
                            />
                            pens & notebooks
                        </label>

                        <label className="filter-sidebar-label">
                            <input
                                type="radio"
                                name="category_group"
                                checked={activeFilters.category === 'Art & Craft'}
                                onChange={() => handleRadioChange('stationery', 'Art & Craft')}
                            />
                            art & craft
                        </label>

                        <label className="filter-sidebar-label">
                            <input
                                type="radio"
                                name="category_group"
                                checked={activeFilters.category === 'Computer Accessories'}
                                onChange={() =>
                                    handleRadioChange('stationery', 'Computer Accessories')
                                }
                            />
                            computer accessories
                        </label>
                    </div>
                </div>

                {/* fruits section */}
                <div className="filter-sidebar-section">
                    <h4 className="filter-sidebar-sub-heading">fresh fruits & vegetables</h4>
                    <div className="filter-sidebar-options">
                        <label className="filter-sidebar-label">
                            <input
                                type="radio"
                                name="category_group"
                                checked={activeFilters.category === 'Fresh Fruits'}
                                onChange={() => handleRadioChange('fruits', 'Fresh Fruits')}
                            />
                            fresh fruits
                        </label>

                        <label className="filter-sidebar-label">
                            <input
                                type="radio"
                                name="category_group"
                                checked={activeFilters.category === 'Fresh Vegetables'}
                                onChange={() => handleRadioChange('fruits', 'Fresh Vegetables')}
                            />
                            fresh vegetables
                        </label>
                    </div>
                </div>

                {/* home section */}
                <div className="filter-sidebar-section">
                    <h4 className="filter-sidebar-sub-heading">home & cleaning</h4>
                    <div className="filter-sidebar-options">
                        <label className="filter-sidebar-label">
                            <input
                                type="radio"
                                name="category_group"
                                checked={activeFilters.category === 'Cleaning Supplies'}
                                onChange={() => handleRadioChange('home', 'Cleaning Supplies')}
                            />
                            cleaning supplies
                        </label>

                        <label className="filter-sidebar-label">
                            <input
                                type="radio"
                                name="category_group"
                                checked={activeFilters.category === 'Cooking Essentials'}
                                onChange={() => handleRadioChange('home', 'Cooking Essentials')}
                            />
                            cooking essentials
                        </label>

                        <label className="filter-sidebar-label">
                            <input
                                type="radio"
                                name="category_group"
                                checked={activeFilters.category === 'Dairy'}
                                onChange={() => handleRadioChange('home', 'Dairy')}
                            />
                            dairy
                        </label>
                    </div>
                </div>

                {/* price section */}
                <div className="filter-sidebar-section">
                    <h4 className="filter-sidebar-sub-heading">prices</h4>
                    <div className="filter-sidebar-options">
                        <label className="filter-sidebar-label">
                            <input
                                type="radio"
                                name="price"
                                checked={activeFilters.price === 'Low to High'}
                                onChange={e => handleRadioChange('price', e.target.value)}
                            />
                            low to high
                        </label>

                        <label className="filter-sidebar-label">
                            <input
                                type="radio"
                                name="price"
                                checked={activeFilters.price === 'High to Low'}
                                onChange={e => handleRadioChange('price', e.target.value)}
                            />
                            high to low
                        </label>
                    </div>
                </div>

                {/* offers */}
                <div className="filter-sidebar-section">
                    <h4 className="filter-sidebar-sub-heading">special offer</h4>
                    <div className="filter-sidebar-options">
                        <label className="filter-sidebar-label">
                            <input
                                type="radio"
                                name="offer"
                                checked={activeFilters.offer === 'Discount'}
                                onChange={e => handleRadioChange('offer', e.target.value)}
                            />
                            discount
                        </label>

                        <label className="filter-sidebar-label">
                            <input
                                type="radio"
                                name="offer"
                                checked={activeFilters.offer === 'Big Offer Coming Soon'}
                                onChange={e => handleRadioChange('offer', e.target.value)}
                            />
                            big offer coming soon
                        </label>
                    </div>
                </div>

                {/* ratings */}
                <div className="filter-sidebar-section">
                    <h4 className="filter-sidebar-sub-heading">ratings</h4>
                    <div className="filter-sidebar-options">
                        <label className="filter-sidebar-label">
                            <input
                                type="radio"
                                name="rating"
                                checked={activeFilters.rating === '5_star'}
                                onChange={e => handleRadioChange('rating', e.target.value)}
                            />
                            5 star{" "}
                            <FaStar className="filter-sidebar-star" />
                            <FaStar className="filter-sidebar-star" />
                            <FaStar className="filter-sidebar-star" />
                            <FaStar className="filter-sidebar-star" />
                            <FaStar className="filter-sidebar-star" />
                        </label>

                        <label className="filter-sidebar-label">
                            <input
                                type="radio"
                                name="rating"
                                checked={activeFilters.rating === '4_plus'}
                                onChange={e => handleRadioChange('rating', e.target.value)}
                            />
                            4 star & above
                        </label>
                    </div>
                </div>

                <div className="filter-sidebar-submit-box">
                    <button className="filter-sidebar-submit-btn" onClick={handleApplyFilters}>
                        submit
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FilterSidebar;
