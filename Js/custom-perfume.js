const customPerfumeForm = document.getElementById("customPerfumeForm");

customPerfumeForm.addEventListener("submit", function(event) {
    event.preventDefault();

    window.essenzaFormFeedback.show(
        document.getElementById("customPerfumeStatus"),
        "Custom scent request submitted in this demo only. It has not been sent to ESSENZA."
    );
});
