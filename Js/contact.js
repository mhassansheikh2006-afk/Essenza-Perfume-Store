const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const topic = String(new FormData(contactForm).get("topic") || "").toLowerCase();
    const confirmation = topic.indexOf("complaint") !== -1
        ? "Your complaint has been received in this website demo only. It has not been sent to ESSENZA."
        : "Message received in this website demo only. ESSENZA has not been notified.";

    window.essenzaFormFeedback.show(
        document.getElementById("contactFormStatus"),
        confirmation
    );
});
