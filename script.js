
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    emailjs.sendForm(
        "service_93agdij",
        "template_jtaqopz",
        contactForm,
        {
            publicKey: "xT8dNZ4L8QYWYG9Ip"
        }
    )
    .then(function() {
        alert("Thank you! Your message has been sent.");
        contactForm.reset();
    })
    .catch(function(error) {
        console.log("Email error:", error);
        alert("Sorry! Message could not be sent. Please try again.");
    });
});
