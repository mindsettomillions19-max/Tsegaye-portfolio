// STEP 1: Initialize EmailJS
(function () {
    emailjs.init({
        publicKey: "04oMKkeiRxAPFRqV7",
    });
})();


// STEP 2: Contact Form
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    emailjs.sendForm(
        "service_93agdij",
        "template_cnz3uob",
        this
    ).then(function() {

        alert("Message sent successfully!");
        contactForm.reset();

    }, function(error) {

        alert("Failed to send message.");
        console.log(error);

    });


});

// BACK TO TOP BUTTON

const backToTopButton = document.getElementById("back-to-top");

backToTopButton.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// SHOW BUTTON WHEN SCROLLING

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        backToTopButton.style.display = "block";
    } else {
        backToTopButton.style.display = "none";
    }

});

// MOBILE NAVIGATION MENU

const navToggle = document.getElementById("nav-toggle");
const navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

// CLOSE MENU AFTER CLICKING A LINK

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function(link) {

    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });

});


});

 // SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
    revealElements.forEach(function(element) {

        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (elementTop < windowHeight - 100) {
            element.classList.add("active");
        }

    });
}

window.addEventListener("scroll", revealOnScroll);

const nameText = " I'm Tsegaye";
const typingElement = document.getElementById("typing-name");

let letterIndex = 0;
let deleting = false;

setInterval(function () {

    if (deleting === false) {

        typingElement.textContent =
            nameText.substring(0, letterIndex + 1);

        letterIndex++;

        if (letterIndex === nameText.length) {
            deleting = true;
        }

    } else {

        typingElement.textContent =
            nameText.substring(0, letterIndex - 1);

        letterIndex--;

        if (letterIndex === 0) {
            deleting = false;
        }

    }

}, 200);
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }
});