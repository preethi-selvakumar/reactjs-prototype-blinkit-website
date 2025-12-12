import React, { createContext, useState, useContext, useEffect, useMemo } from "react";

// 1. authentication context
export const AuthContext = createContext();
export const useAuth = () => {
    return useContext(AuthContext);
};

// 2. home modal context
export const HomeModalContext = createContext();
export const useHomeModals = () => {
    return useContext(HomeModalContext);
};

// 3. wishlist context
export const WishlistContext = createContext();
export const useWishlist = () => {
    return useContext(WishlistContext);
};

// 4. cart context
export const CartContext = createContext();
export const useCart = () => {
    return useContext(CartContext);
};

// 5. filter context
export const FilterContext = createContext();
export const useFilter = () => {
    return useContext(FilterContext);
};


// global app context provider
export const AppContextProvider = ({ children }) => {

    // auth state and functions
    const getInitialState = (key, defaultValue) => {
        const stored = localStorage.getItem(key);
        if (stored === null) return defaultValue;
        if (key === "registeredUser") {
            try {
                return JSON.parse(stored);
            } catch (e) {
                return defaultValue;
            }
        }
        return stored === "true" ? true : defaultValue;
    };

    const [isAuthenticated, setIsAuthenticated] = useState(() => getInitialState("isAuthenticated", false));
    const [hasRegistered, setHasRegistered] = useState(() => getInitialState("hasRegistered", false));
    const [registeredUser, setRegisteredUser] = useState(() => getInitialState("registeredUser", null));
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        localStorage.setItem("isAuthenticated", isAuthenticated);
        localStorage.setItem("hasRegistered", hasRegistered);
        localStorage.setItem("registeredUser", JSON.stringify(registeredUser));
    }, [isAuthenticated, hasRegistered, registeredUser]);

    const register = (fullName, email, password) => {
        const newUser = { fullName, email, password };
        setRegisteredUser(newUser);
        setHasRegistered(true);
        setIsAuthenticated(true);
        console.log("Registered:", { fullName, email });
        return true;
    };

    const login = (email, password) => {
        if (registeredUser && registeredUser.email === email && registeredUser.password === password) {
            setIsAuthenticated(true);
            console.log("Logged In:", email);
            return true;
        }
        return false;
    };

    const logout = () => {
        setIsAuthenticated(false);
    };

    // place holder for password manager
    const updatePassword = (currentPassword, newPassword) => {
        if (!registeredUser) {
            return { success: false, message: "no user found." };
        }
        if (registeredUser.password !== currentPassword) {
            return { success: false, message: "current password is incorrect." };
        }

        const updatedUser = {
            ...registeredUser,
            password: newPassword,
        };
        setRegisteredUser(updatedUser);
        return { success: true, message: "password updated successfully." };
    };

    const authValue = {
        isAuthenticated,
        hasRegistered,
        login,
        logout,
        register,
        updatePassword,
        registeredUser,
        isLoading,
    };

    // modal state and functions
    const [showRegisterModal, setShowRegisterModal] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false);
    // modal functions like openregister, openlogin, etc.
    const openRegister = () => {
        setShowLoginModal(false);
        setShowRegisterModal(true);
    };
    const closeRegister = () => setShowRegisterModal(false);
    const openLogin = () => {
        setShowRegisterModal(false);
        setShowLoginModal(true);
    };
    const closeLogin = () => setShowLoginModal(false);
    const switchToLogin = () => {
        closeRegister();
        openLogin();
    };
    const switchToRegister = () => {
        closeLogin();
        openRegister();
    };
    const homeModalValue = {
        showRegisterModal,
        showLoginModal,
        openRegister,
        closeRegister,
        openLogin,
        closeLogin,
        switchToLogin,
        switchToRegister,
    };

    // wishlist state and functions
    const [wishlistItems, setWishlistItems] = useState(() => {
        const storedWishlist = localStorage.getItem("wishlistItems");
        try {
            const parsed = JSON.parse(storedWishlist);
            return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem("wishlistItems", JSON.stringify(wishlistItems));
    }, [wishlistItems]);

    const addToWishlist = (productId) => {
        const productIdStr = String(productId);
        setWishlistItems((prevItems) => {
            if (!prevItems.map(String).includes(productIdStr)) {
                return [...prevItems, productIdStr];
            }
            return prevItems;
        });
    };

    const removeFromWishlist = (productId) => {
        const productIdStr = String(productId);
        setWishlistItems((prevItems) =>
            prevItems.filter(id => String(id) !== productIdStr)
        );
    };

    const isProductWishlisted = (productId) => {
        return wishlistItems.map(String).includes(String(productId));
    };

    const clearWishlist = () => {
        setWishlistItems([]);
    };

    const wishlistValue = {
        wishlistItems,
        wishlistCount: wishlistItems.length,
        addToWishlist,
        removeFromWishlist,
        isProductWishlisted,
        clearWishlist,
    };

    // cart state and functions
    const [cartItemMap, setCartItemMap] = useState(() => {
        const storedCart = localStorage.getItem("cartItems");
        try {
            const parsed = JSON.parse(storedCart);
            return parsed && typeof parsed === 'object' ? parsed : {};
        } catch (e) {
            return {};
        }
    });

    useEffect(() => {
        localStorage.setItem("cartItems", JSON.stringify(cartItemMap));
    }, [cartItemMap]);


    const cartItemsArray = useMemo(() => {
        return Object.keys(cartItemMap)
            .filter(id => cartItemMap[id] > 0)
            .map(id => ({
                id: String(id),
                quantity: cartItemMap[id],
            }));
    }, [cartItemMap]);


    const addToCart = (productId, quantity = 1) => {
        const productIdStr = String(productId);
        setCartItemMap(prevMap => {
            const newQuantity = (prevMap[productIdStr] || 0) + quantity;
            return {
                ...prevMap,
                [productIdStr]: newQuantity,
            };
        });
    };

    const increaseQuantity = (productId) => {
        const productIdStr = String(productId);
        setCartItemMap(prevMap => ({
            ...prevMap,
            [productIdStr]: (prevMap[productIdStr] || 0) + 1,
        }));
    };

    const decreaseQuantity = (productId) => {
        const productIdStr = String(productId);
        setCartItemMap(prevMap => {
            const currentQuantity = prevMap[productIdStr] || 0;
            if (currentQuantity <= 1) {
                const { [productIdStr]: _, ...rest } = prevMap;
                return rest;
            }
            return {
                ...prevMap,
                [productIdStr]: currentQuantity - 1,
            };
        });
    };

    const removeFromCart = (productId) => {
        const productIdStr = String(productId);
        setCartItemMap(prevMap => {
            const { [productIdStr]: _, ...rest } = prevMap;
            return rest;
        });
    };

    const clearCart = () => {
        setCartItemMap({});
    };

    const cartQuantity = cartItemsArray.reduce((sum, item) => sum + item.quantity, 0);

    const cartValue = {
        cartItems: cartItemsArray,
        cartCount: cartQuantity,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
    };

    // filter state and functions
    const [activeFilters, setActiveFilters] = useState({
        category: null, // e.g., 'fresh vegetables'
        price: null,     // e.g., 'low to high'
        offer: null,     // e.g., 'discount'
        rating: null,    // e.g., '5 star'
    });

    const updateFilter = (filterType, value) => {
        setActiveFilters(prevFilters => ({
            ...prevFilters,
            [filterType]: value,
        }));
    };

    const clearAllFilters = () => {
        setActiveFilters({
            category: null,
            price: null,
            offer: null,
            rating: null,
        });
    };


    const filterValue = {
        activeFilters,
        updateFilter,
        clearAllFilters,
    };


    return (
        <AuthContext.Provider value={authValue}>
            <HomeModalContext.Provider value={homeModalValue}>
                <WishlistContext.Provider value={wishlistValue}>
                    <CartContext.Provider value={cartValue}>
                        <FilterContext.Provider value={filterValue}>
                            {children}
                        </FilterContext.Provider>
                    </CartContext.Provider>
                </WishlistContext.Provider>
            </HomeModalContext.Provider>
        </AuthContext.Provider>
    );
};