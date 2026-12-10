const essenzaNotification = document.createElement("div");
essenzaNotification.className = "essenza-notification";
essenzaNotification.setAttribute("role", "status");
essenzaNotification.setAttribute("aria-live", "polite");
essenzaNotification.hidden = true;
document.body.appendChild(essenzaNotification);

let essenzaNotificationTimer;

window.essenzaFormFeedback = {
    show: function(statusElement, message, kind) {
        if (statusElement) {
            statusElement.classList.remove("is-error");
            statusElement.textContent = message;
        }

        essenzaNotification.textContent = message;
        essenzaNotification.dataset.kind = kind || "success";
        essenzaNotification.hidden = false;
        window.requestAnimationFrame(function() {
            essenzaNotification.classList.add("is-visible");
        });

        window.clearTimeout(essenzaNotificationTimer);
        essenzaNotificationTimer = window.setTimeout(function() {
            essenzaNotification.classList.remove("is-visible");
            essenzaNotification.hidden = true;
        }, 6000);
    },
    error: function(statusElement, message) {
        this.show(statusElement, message, "error");

        if (statusElement) {
            statusElement.classList.add("is-error");
        }
    }
};
