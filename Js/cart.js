const CART_STORAGE_KEY = "essenzaShoppingBag";

function getCartItems() {
    const storedItems = localStorage.getItem(CART_STORAGE_KEY);
    const items = storedItems ? JSON.parse(storedItems) : [];

    if (!Array.isArray(items)) {
        throw new Error("Saved shopping bag data is invalid.");
    }

    const hasInvalidItem = items.some(function(item) {
        return !item
            || typeof item.name !== "string"
            || !item.name.trim()
            || !Number.isFinite(item.price)
            || item.price <= 0
            || typeof item.image !== "string"
            || (item.size !== undefined && typeof item.size !== "string")
            || !Number.isInteger(item.quantity)
            || item.quantity < 1;
    });

    if (hasInvalidItem) {
        throw new Error("Saved shopping bag contains invalid product details.");
    }

    return items;
}

function updateCartCount(items) {
    const count = items.reduce(function(total, item) {
        return total + item.quantity;
    }, 0);

    document.querySelectorAll("[data-cart-count]").forEach(function(counter) {
        counter.textContent = String(count);
    });
}

function saveCartItems(items) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    updateCartCount(items);
}

window.essenzaCart = {
    getItems: getCartItems,
    saveItems: saveCartItems,
    updateCount: function() {
        updateCartCount(getCartItems());
    }
};

window.essenzaCart.updateCount();
