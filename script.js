// A simple state for the shopping cart
let cartCount = 0;
const cartCountElement = document.getElementById('cart-count');
const shopNowButton = document.getElementById('shop-now-btn');
const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

/**
 * Updates the visible cart count in the header.
 */
function updateCartDisplay() {
    cartCountElement.textContent = cartCount;
}

/**
 * Handles adding a product to the cart.
 * @param {Event} event - The click event.
 */
function handleAddToCart(event) {
    const productCard = event.target.closest('.product-card');
    const productName = productCard.dataset.productName;
    
    cartCount++;
    updateCartDisplay();
    
    // Provide user feedback that's friendly and casual
    alert(`Woohoo! We've tossed the **${productName}** into your basket. Keep shopping!`);
    
    // Optional: Give a quick visual indicator
    event.target.textContent = 'Got it!';
    setTimeout(() => {
        event.target.textContent = 'Add to Cart';
    }, 1200);
}

/**
 * Scrolls smoothly to the shop section when the 'Shop the Drop' button is clicked.
 */
function handleShopNowClick() {
    const shopSection = document.getElementById('shop');
    shopSection.scrollIntoView({ behavior: 'smooth' });
}

// --- Event Listeners Initialization ---

// 1. Attach listener to all 'Add to Cart' buttons
addToCartButtons.forEach(button => {
    button.addEventListener('click', handleAddToCart);
});

// 2. Attach listener to the main 'Shop the Drop' CTA button
if (shopNowButton) {
    shopNowButton.addEventListener('click', handleShopNowClick);
}

// Initialize the display on load
updateCartDisplay();

console.log("Red Devils Soft Shop scripts are running! Come on you Reds! 🛍️");