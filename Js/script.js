const productGrid = document.getElementById("productGrid");

productGrid.addEventListener("click", function(event) {
    const button = event.target.closest(".add-btn");

    if (!button) {
        return;
    }

    const productCard = button.closest(".product-card");
    const productName = productCard.querySelector(".product-info h3").textContent.trim();
    const priceText = productCard.querySelector(".price").textContent;
    const price = Number(priceText.replace(/[^0-9.]/g, ""));
    const image = productCard.querySelector(".product-image img").getAttribute("src");

    if (!productName || !Number.isFinite(price) || price <= 0 || !image) {
        throw new Error("Could not read the selected product details.");
    }

    const items = window.essenzaCart.getItems();
    const existingItem = items.find(function(item) {
        return item.name === productName && !item.size;
    });

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        items.push({
            name: productName,
            price: price,
            image: image,
            quantity: 1
        });
    }

    window.essenzaCart.saveItems(items);
    window.essenzaFormFeedback.show(null, productName + " added to your bag");
});

productGrid.querySelectorAll(".product-card").forEach(function(card) {
    const name = card.querySelector(".product-info h3").textContent.trim();
    card.setAttribute("role", "link");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", "View details for " + name);

    function openProductPage() {
        const productName = card.querySelector(".product-info h3").textContent.trim();
        const scent = card.querySelector(".product-info p").textContent.trim();
        const priceText = card.querySelector(".price").textContent;
        const price = Number(priceText.replace(/[^0-9.]/g, ""));
        const image = card.querySelector(".product-image img").getAttribute("src");
        const collection = card.getAttribute("data-collection");
        const productCollection = collection === "women"
            ? "Women's fragrance"
            : collection === "men"
                ? "Men's perfume"
                : window.location.pathname.indexOf("women-fragrances.html") !== -1
                    ? "Women's fragrance"
                    : "Men's perfume";

        if (!productName || !scent || !Number.isFinite(price) || price <= 0 || !image) {
            throw new Error("Could not read the selected product details.");
        }

        const product = new URLSearchParams({
            name: productName,
            scent: scent,
            price: String(price),
            image: image,
            collection: productCollection
        });

        window.location.href = "product.html?" + product.toString();
    }

    card.addEventListener("click", function(event) {
        if (event.target.closest(".add-btn")) {
            return;
        }

        openProductPage();
    });

    card.addEventListener("keydown", function(event) {
        if (event.target.closest(".add-btn")) {
            return;
        }

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openProductPage();
        }
    });
});
