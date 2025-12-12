import React from 'react';

import { useWishlist, useCart } from '../context/AppContext';
import { AllProducts } from '../data/mergedProducts';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

import { FaShoppingCart, FaTimes } from 'react-icons/fa';

// wishlist table row component
const WishlistProductRow = ({ product }) => {
    // get removefromwishlist from wishlist context
    const { removeFromWishlist } = useWishlist();
    // get addtocart from cart context
    const { addToCart } = useCart();

    const handleAddToCart = () => {
        const confirmAdd = window.confirm(`Are you sure you want to add ${product.name} (Rs.${product.price}) to your cart?`);

        if (confirmAdd) {
            // call cart context function here
            addToCart(product.id, 1); // add 1 quantity
            alert(`${product.name} has been added to the cart!`);
        }
    };

    const handleRemove = () => {
        if (window.confirm(`Are you sure you want to remove ${product.name} from your wishlist?`)) {
            // remove item using context function
            removeFromWishlist(product.id);
            alert(`${product.name} removed from wishlist!`);
        }
    };

    // temporary date and stock status for date added and stock status
    const today = new Date();
    const dateAdded = today.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    const stockStatus = "InStock";

    return (
        <div className="wishlist-row">

            {/* remove icon (new column) */}
            <div className="wishlist-cell remove-col">
                <FaTimes size={16} className="wishlist-remove-icon" onClick={handleRemove} />
            </div>

            {/* product image */}
            <div className="wishlist-cell product-col">
                <img src={product.image} alt={product.name} className="wishlist-product-img" />
            </div>

            {/* names */}
            <div className="wishlist-cell name-col">
                {product.name}
            </div>

            {/* price */}
            <div className="wishlist-cell price-col">
                Rs.{product.price}
            </div>

            {/* date added */}
            <div className="wishlist-cell date-col">
                {dateAdded}
            </div>

            {/* stock status */}
            <div className="wishlist-cell stock-col">
                <span className="stock-status-text">{stockStatus}</span>
            </div>

            {/* add to cart button */}
            <div className="wishlist-cell cart-col">
                <button
                    className="wishlist-add-to-cart-btn"
                    onClick={handleAddToCart}
                >
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

// wishlist section component
const WishlistSection = () => {
    // get clearwishlist from context
    const { wishlistCount, wishlistItems, clearWishlist, removeFromWishlist } = useWishlist();
    // get addtocart from cart context
    const { addToCart } = useCart();

    // ensure wishlistitems is an array
    const safeWishlistItems = Array.isArray(wishlistItems) ? wishlistItems : [];

    // using ids in wishlist to fetch the full product data from allproducts
    const productsInWishlist = AllProducts.filter(product =>
        safeWishlistItems.includes(String(product.id))
    );

    // using clearwishlist function
    const handleClearWishlist = () => {
        if (productsInWishlist.length === 0) {
            alert("Your wishlist is already empty.");
            return;
        }

        if (window.confirm("Are you sure you want to clear your entire wishlist?")) {
            clearWishlist(); // context function
            alert("Wishlist cleared successfully!");
        }
    };

    const handleAddAllToCart = () => {
        if (productsInWishlist.length === 0) {
            alert("Your wishlist is empty. nothing to add to cart.");
            return;
        }

        const confirmAddAll = window.confirm(`Add all ${productsInWishlist.length} items from the wishlist to your cart?`);

        if (confirmAddAll) {
            let addedCount = 0;
            // loop to add all products to cart
            productsInWishlist.forEach(product => {
                addToCart(product.id, 1); // add 1 quantity
                addedCount++;
            });

            alert(`${addedCount} items added to cart successfully!`);
        }
    };

    return (
        <section className="wishlist-section-container">
            <div className="container">
                <div className="row justify-content-center mb-4">
                    <div className="col-12 text-center">
                        <h2 className="wishlist-main-heading">Wishlist Section ({wishlistCount} Items)</h2>
                    </div>
                </div>

                {/* wishlist table/grid header */}
                <div className="wishlist-header-grid">
                    <div className="wishlist-header remove-col"></div>
                    <div className="wishlist-header product-col">Product</div>
                    <div className="wishlist-header name-col">Names</div>
                    <div className="wishlist-header price-col">Price</div>
                    <div className="wishlist-header date-col">Date Added</div>
                    <div className="wishlist-header stock-col">Stock Status</div>
                    <div className="wishlist-header cart-col"></div>
                </div>

                {/* wishlist products body */}
                <div className="wishlist-body">
                    {productsInWishlist.length > 0 ? (
                        productsInWishlist.map(product => (
                            <WishlistProductRow key={product.id} product={product} />
                        ))
                    ) : (
                        <div className="empty-wishlist-message">
                            Your Wishlist is Empty. Start adding your favorite products!
                        </div>
                    )}
                </div>

                {/* clear wishlist and global add to cart */}
                {productsInWishlist.length > 0 && (
                    <div className="wishlist-actions-footer row">
                        <div className="col-12 text-end wishlist-footer-btns-wrapper">
                            <span className="clear-wishlist-text" onClick={handleClearWishlist}>
                                clear Wishlist
                            </span>
                            <button className="add-all-to-cart-btn" onClick={handleAddAllToCart}>
                                <FaShoppingCart size={16} /> Add all to Cart
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

// main wishlist page component
const WishlistPage = () => {
    return (
        <div className="wishlist-page-wrapper">
            <Navbar />
            <WishlistSection />
            <Footer />
        </div>
    );
};

export default WishlistPage;