const checkoutLayout = document.getElementById("checkoutLayout");
const emptyBag = document.getElementById("emptyBag");
const checkoutItems = document.getElementById("checkoutItems");
const checkoutSubtotal = document.getElementById("checkoutSubtotal");
const checkoutItemCount = document.getElementById("checkoutItemCount");
const checkoutForm = document.getElementById("checkoutForm");
const checkoutStatus = document.getElementById("checkoutStatus");
let cartItems = window.essenzaCart.getItems();

function formatPrice(amount) {
    return "$" + amount.toFixed(2);
}

function createQuantityButton(label, action, index) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "checkout-quantity-button";
    button.textContent = action === "increase" ? "+" : "−";
    button.setAttribute("aria-label", label);
    button.dataset.cartAction = action;
    button.dataset.itemIndex = String(index);
    return button;
}

function renderCart() {
    const hasItems = cartItems.length > 0;
    checkoutLayout.hidden = !hasItems;
    emptyBag.hidden = hasItems;
    checkoutItems.replaceChildren();

    if (!hasItems) {
        checkoutItemCount.textContent = "0 items";
        checkoutSubtotal.textContent = "$0.00";
        window.essenzaCart.updateCount();
        return;
    }

    let subtotal = 0;
    let totalQuantity = 0;

    cartItems.forEach(function(item, index) {
        subtotal += item.price * item.quantity;
        totalQuantity += item.quantity;

        const row = document.createElement("article");
        row.className = "checkout-item";

        if (typeof item.image === "string" && item.image.indexOf("../Image/") === 0) {
            const image = document.createElement("img");
            image.src = item.image;
            image.alt = item.name;
            row.appendChild(image);
        }

        const details = document.createElement("div");
        details.className = "checkout-item-details";

        const name = document.createElement("h3");
        name.textContent = item.size ? item.name + " · " + item.size : item.name;

        const price = document.createElement("p");
        price.textContent = formatPrice(item.price) + " each";

        const controls = document.createElement("div");
        controls.className = "checkout-item-controls";
        controls.appendChild(createQuantityButton("Decrease " + item.name + " quantity", "decrease", index));

        const quantity = document.createElement("span");
        quantity.textContent = String(item.quantity);
        quantity.setAttribute("aria-label", "Quantity");
        controls.appendChild(quantity);
        controls.appendChild(createQuantityButton("Increase " + item.name + " quantity", "increase", index));

        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "checkout-remove-button";
        remove.textContent = "Remove";
        remove.dataset.cartAction = "remove";
        remove.dataset.itemIndex = String(index);
        remove.setAttribute("aria-label", "Remove " + item.name + " from your bag");

        details.appendChild(name);
        details.appendChild(price);
        details.appendChild(controls);
        row.appendChild(details);
        row.appendChild(remove);
        checkoutItems.appendChild(row);
    });

    checkoutItemCount.textContent =
        totalQuantity + (totalQuantity === 1 ? " item" : " items");
    checkoutSubtotal.textContent = formatPrice(subtotal);
    window.essenzaCart.updateCount();
}

checkoutItems.addEventListener("click", function(event) {
    const button = event.target.closest("[data-cart-action]");

    if (!button) {
        return;
    }

    const index = Number(button.dataset.itemIndex);
    const item = cartItems[index];

    if (!Number.isInteger(index) || !item) {
        return;
    }

    if (button.dataset.cartAction === "remove" || (
        button.dataset.cartAction === "decrease" && item.quantity === 1
    )) {
        cartItems.splice(index, 1);
    } else if (button.dataset.cartAction === "decrease") {
        item.quantity -= 1;
    } else if (button.dataset.cartAction === "increase") {
        item.quantity += 1;
    }

    window.essenzaCart.saveItems(cartItems);
    renderCart();
});

checkoutForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (cartItems.length === 0) {
        checkoutStatus.textContent = "Your bag is empty. Add a fragrance before placing an order request.";
        return;
    }

    window.essenzaFormFeedback.show(
        checkoutStatus,
        "Order request received in this website demo only. ESSENZA has not been notified, so your order is not confirmed."
    );
});

renderCart();
