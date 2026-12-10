const productParams = new URLSearchParams(window.location.search);
const productName = (productParams.get("name") || "").trim();
const productScent = (productParams.get("scent") || "").trim();
const productPrice = Number(productParams.get("price"));
const productImage = productParams.get("image") || "";
const productCollection = productParams.get("collection") || "";
const productStatus = document.getElementById("productStatus");
const reviewStatus = document.getElementById("reviewStatus");
const sizeOptions = [
    { size: "30 ml", multiplier: 0.68 },
    { size: "50 ml", multiplier: 1 },
    { size: "100 ml", multiplier: 1.72 }
];
let selectedSize = sizeOptions[1];
let selectedUnitPrice = productPrice;

function formatPrice(amount) {
    return "$" + amount.toFixed(2);
}

function getReviewStorageKey() {
    return "essenzaReviews:" + productCollection + ":" + productName;
}

function getReviews() {
    const storedReviews = localStorage.getItem(getReviewStorageKey());
    const reviews = storedReviews ? JSON.parse(storedReviews) : [];

    if (!Array.isArray(reviews)) {
        throw new Error("Saved customer reviews are invalid.");
    }

    const hasInvalidReview = reviews.some(function(review) {
        return !review
            || typeof review.name !== "string"
            || typeof review.text !== "string"
            || !Number.isInteger(review.rating)
            || review.rating < 1
            || review.rating > 5
            || typeof review.date !== "string";
    });

    if (hasInvalidReview) {
        throw new Error("Saved customer reviews contain invalid details.");
    }

    return reviews;
}

function renderReviews() {
    const reviewList = document.getElementById("productReviewList");
    const reviews = getReviews();
    reviewList.replaceChildren();

    if (reviews.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "product-review-empty";
        emptyMessage.textContent = "No reviews yet. Be the first to share your experience.";
        reviewList.appendChild(emptyMessage);
        return;
    }

    reviews.slice().reverse().forEach(function(review) {
        const article = document.createElement("article");
        article.className = "product-review";

        const heading = document.createElement("div");
        heading.className = "product-review-heading";

        const reviewer = document.createElement("strong");
        reviewer.textContent = review.name;

        const rating = document.createElement("span");
        rating.className = "product-review-stars";
        rating.setAttribute("aria-label", review.rating + " out of 5 stars");
        rating.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);

        const date = document.createElement("span");
        date.className = "product-review-note";
        date.textContent = review.date;

        const text = document.createElement("p");
        text.textContent = review.text;

        heading.appendChild(reviewer);
        heading.appendChild(rating);
        article.appendChild(heading);
        article.appendChild(date);
        article.appendChild(text);
        reviewList.appendChild(article);
    });
}

function updateProductTotal() {
    const quantity = Number(document.getElementById("productQuantity").value);
    const safeQuantity = Number.isInteger(quantity) && quantity > 0 ? quantity : 1;
    document.getElementById("productTotal").textContent =
        formatPrice(selectedUnitPrice * safeQuantity);
}

function renderProduct() {
    if (!productName || !productScent || !Number.isFinite(productPrice) || productPrice <= 0
        || productImage.indexOf("../Image/") !== 0
        || (productCollection !== "Men's perfume" && productCollection !== "Women's fragrance")) {
        productStatus.textContent = "This fragrance could not be found. Please return to the collection.";
        document.getElementById("addProductToBag").disabled = true;
        return false;
    }

    const collectionPath = productCollection === "Women's fragrance"
        ? "women-fragrances.html"
        : "men-perfumes.html";
    const image = document.getElementById("productImage");
    image.src = productImage;
    image.alt = productName;
    document.getElementById("productName").textContent = productName;
    document.getElementById("productScent").textContent = productScent;
    document.getElementById("productCollection").textContent = productCollection;
    document.getElementById("productCollectionLink").href = collectionPath;
    document.getElementById("productCollectionLink").textContent = productCollection;
    document.getElementById("productBreadcrumbName").textContent = productName;
    document.getElementById("reviewsProductName").textContent = productName;
    document.title = productName + " | ESSENZA Parfums";

    const sizeContainer = document.getElementById("productSizes");
    sizeOptions.forEach(function(option) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "product-size-option";
        button.textContent = option.size;
        button.setAttribute("aria-pressed", String(option.size === selectedSize.size));
        button.addEventListener("click", function() {
            selectedSize = option;
            selectedUnitPrice = productPrice * option.multiplier;
            sizeContainer.querySelectorAll(".product-size-option").forEach(function(sizeButton) {
                sizeButton.setAttribute(
                    "aria-pressed",
                    String(sizeButton.textContent === selectedSize.size)
                );
            });
            document.getElementById("productPrice").textContent =
                formatPrice(selectedUnitPrice) + " / " + selectedSize.size;
            updateProductTotal();
        });
        sizeContainer.appendChild(button);
    });

    document.getElementById("productPrice").textContent =
        formatPrice(selectedUnitPrice) + " / " + selectedSize.size;
    document.getElementById("productQuantity").addEventListener("input", updateProductTotal);
    updateProductTotal();
    renderReviews();
    return true;
}

if (renderProduct()) {
    document.getElementById("addProductToBag").addEventListener("click", function() {
        const quantity = Number(document.getElementById("productQuantity").value);

        if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
            productStatus.textContent = "Choose a quantity between 1 and 99.";
            return;
        }

        const items = window.essenzaCart.getItems();
        const existingItem = items.find(function(item) {
            return item.name === productName && item.size === selectedSize.size;
        });

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            items.push({
                name: productName,
                size: selectedSize.size,
                price: selectedUnitPrice,
                image: productImage,
                quantity: quantity
            });
        }

        window.essenzaCart.saveItems(items);
        productStatus.textContent = quantity + " × " + productName + " (" + selectedSize.size
            + ") added to your bag. ";

        const bagLink = document.createElement("a");
        bagLink.href = "checkout.html";
        bagLink.textContent = "View bag";
        productStatus.appendChild(bagLink);
    });

    document.getElementById("productReviewForm").addEventListener("submit", function(event) {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const name = String(formData.get("name") || "").trim();
        const text = String(formData.get("review") || "").trim();
        const rating = Number(formData.get("rating"));

        if (!name || !text || !Number.isInteger(rating) || rating < 1 || rating > 5) {
            reviewStatus.textContent = "Enter your name, a rating, and your review.";
            return;
        }

        const reviews = getReviews();
        reviews.push({
            name: name,
            text: text,
            rating: rating,
            date: new Date().toLocaleDateString()
        });
        localStorage.setItem(getReviewStorageKey(), JSON.stringify(reviews));
        event.currentTarget.reset();
        renderReviews();
        window.essenzaFormFeedback.show(
            reviewStatus,
            "Your review has been saved in this browser only."
        );
    });
}
