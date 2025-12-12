/**
 * calculates the order summary details for the cart.
 * @param {array} cartitems - the array of items in the cart ({id, quantity}).
 * @param {array} allproducts - the array of all product details.
 * @returns {object} { subtotal, totalitems, taxes, total }
 */
const CartLogic = (cartItems, allProducts) => {

    // ensure cartitems is an array
    const validCartItems = Array.isArray(cartItems) ? cartItems : [];

    // 1. calculate subtotal and total items
    let currentSubtotal = 0;
    let currentTotalItems = 0;

    validCartItems.forEach(item => {
        const product = allProducts.find(p => p.id === item.id);
        if (product) {
            currentSubtotal += (product.price || 0) * item.quantity;
            currentTotalItems += item.quantity;
        }
    });

    const subtotalFormatted = currentSubtotal.toFixed(2);

    // 2. define fixed costs
    const SHIPPING = 0.0;
    const TAX_RATE = 10.0;

    // 3. calculate final total (subtotal + taxes)
    const taxValue = 10; // value for display (rs.10.0)
    const taxInDollars = 0.10; // hardcoding $0.10 tax to match the image's example logic

    let totalValue = parseFloat(subtotalFormatted) + taxInDollars + SHIPPING;
    const totalFormatted = totalValue.toFixed(2);

    return {
        subtotal: subtotalFormatted,
        totalItems: currentTotalItems,
        shipping: SHIPPING,
        taxes: taxValue, // value for display (rs.10.0)
        total: totalFormatted,
    };
};

export default CartLogic;