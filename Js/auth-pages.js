document.querySelectorAll("[data-password-toggle]").forEach(function(button) {
    button.addEventListener("click", function() {
        const passwordInput = document.getElementById(button.getAttribute("aria-controls"));
        const showPassword = passwordInput.type === "password";

        passwordInput.type = showPassword ? "text" : "password";
        button.textContent = showPassword ? "Hide" : "Show";
        button.setAttribute("aria-label", showPassword ? "Hide password" : "Show password");
        button.setAttribute("aria-pressed", String(showPassword));
    });
});

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();
        document.getElementById("loginPassword").value = "";
        window.essenzaFormFeedback.show(
            document.getElementById("loginStatus"),
            "Sign-in is a demo only. No account was checked and your password was not saved.",
            "info"
        );
    });
}

const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const password = document.getElementById("signupPassword").value;
        const confirmation = document.getElementById("signupConfirmPassword").value;
        const status = document.getElementById("signupStatus");

        if (password !== confirmation) {
            window.essenzaFormFeedback.error(
                status,
                "The passwords do not match. Please check them and try again."
            );
            return;
        }

        document.getElementById("signupPassword").value = "";
        document.getElementById("signupConfirmPassword").value = "";
        window.essenzaFormFeedback.show(
            status,
            "Registration demo completed. No account was created and your password was not saved.",
            "info"
        );
    });
}
