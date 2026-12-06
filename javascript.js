document.addEventListener("DOMContentLoaded", function() {

    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(function (link) {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });

    const menuToggle = document.getElementById("menu-toggle");
    const navList = document.getElementById("nav-links");

    if (menuToggle && navList) {
        menuToggle.addEventListener("click", function () {
            navList.classList.toggle("show");
        });
    }

    const yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    const tipButton = document.getElementById("tip-btn");
    const tipText = document.getElementById("tip-text");

    if (tipButton && tipText) {
        const tips = [
        "Tip 1 - ",
        "Tip 2 - ",
        "Tip 3 - ",
        "Tip 4 - ",
        "Tip 5 - "
    ];

    tipButton.addEventListener("click", function () {
        const randomIndex = Math.floor(Math.random() * tips.length);
        tipText.textContent = tips[randomIndex];
        });
    }

    const messageBox = document.getElementById("message");
    const charCount = document.getElementById("char-count");

    if (messageBox && charCount) {
        const maxLength = messageBox.getAttribute("maxlength");

        messageBox.addEventListener("input", function() {
            charCount.textContent = messageBox.value.length + "/" + maxLength;
        });
    }

    const contactForm = document.getElementById("contact-form");
    const formMessage = document.getElementById("form-message");

    if (contactForm && formMessage) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (!contactForm.checkValidity()) {
                contactForm.classList.add("was-validated");
                return;
            }

            const name = document.getElementById("name").value.trim();
            formMessage.textContent = "Thank you, " + name + "! We received your message and will reply soon!";
            formMessage.classList.remove("d-none");

            contactForm.reset();
            contactForm.classList.remove("was-validated");
            if (charCount && messageBox) {
                charCount.textContent = "0/" + messageBox.getAttribute("maxlength");
            }
        });
    }
});