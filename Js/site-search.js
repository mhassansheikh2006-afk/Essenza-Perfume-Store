document.querySelectorAll("[data-site-search]").forEach(function(form) {
    const toggle = form.querySelector("[data-search-toggle]");
    const field = form.querySelector("[data-search-field]");
    const input = form.querySelector('input[type="search"]');

    toggle.addEventListener("click", function() {
        const isOpen = !field.hidden;
        field.hidden = isOpen;
        toggle.setAttribute("aria-expanded", String(!isOpen));

        if (isOpen) {
            input.setCustomValidity("");
        } else {
            input.focus();
        }
    });

    input.addEventListener("input", function() {
        input.setCustomValidity("");
    });

    input.addEventListener("keydown", function(event) {
        if (event.key === "Escape") {
            field.hidden = true;
            toggle.setAttribute("aria-expanded", "false");
            input.setCustomValidity("");
            toggle.focus();
        }
    });

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const query = input.value
            .toLowerCase()
            .replace(/['’]/g, "")
            .replace(/[^a-z0-9]+/g, " ")
            .trim();

        const pages = [
            {
                path: "index.html",
                names: ["home", "homepage", "home page"]
            },
            {
                path: "men-perfumes.html",
                names: ["men", "mens", "men perfume", "mens perfume", "men perfumes", "mens perfumes", "for him"]
            },
            {
                path: "women-fragrances.html",
                names: ["women", "womens", "woman", "women fragrance", "womens fragrance", "women fragrances", "womens fragrances", "for her"]
            },
            {
                path: "collection.html",
                names: ["collection", "collections"]
            },
            {
                path: "story.html",
                names: ["story", "our story"]
            },
            {
                path: "contact.html",
                names: ["contact", "help"]
            },
            {
                path: "login.html",
                names: ["login", "log in", "sign in", "account", "my account"]
            },
            {
                path: "signup.html",
                names: ["signup", "sign up", "register", "create account"]
            },
            {
                path: "checkout.html",
                names: ["checkout", "shopping bag", "bag", "cart"]
            },
            {
                path: "product.html",
                names: ["product", "product details", "fragrance details"]
            },
            {
                path: "index.html#custom-perfume",
                names: ["custom perfume", "custom scent"]
            }
        ];
        const page = pages.find(function(candidate) {
            return candidate.names.some(function(name) {
                return query === name || (" " + query + " ").includes(" " + name + " ");
            });
        });

        if (!page) {
            input.setCustomValidity("Page not found. Try Home, Men, Women, Contact, or another page name.");
            input.reportValidity();
            return;
        }

        window.location.href = page.path;
    });
});
