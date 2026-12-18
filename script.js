
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    const name = document.getElementById("name").value;

    document.getElementById("formStatus").textContent =
        "Thank you, " + name + "! Your form is valid.";

    contactForm.reset();

});
