// ==========================
// FAQ Accordion
// ==========================

const accordionButtons = document.querySelectorAll(".accordion");

accordionButtons.forEach(button => {

    button.addEventListener("click", function () {

        this.classList.toggle("active");

        const panel = this.nextElementSibling;

        if (panel.style.display === "block") {

            panel.style.display = "none";

        } else {

            panel.style.display = "block";

        }

    });

});


// ==========================
// Gallery Lightbox
// ==========================

const galleryImages = document.querySelectorAll(".gallery-image");

const lightbox = document.getElementById("lightbox");

const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.getElementById("close-btn");

if (galleryImages.length > 0 && lightbox && lightboxImg && closeBtn) {

    galleryImages.forEach(image => {

        image.addEventListener("click", () => {

            lightbox.style.display = "flex";

            lightboxImg.src = image.src;

            lightboxImg.alt = image.alt;

        });

    });

    closeBtn.addEventListener("click", () => {

        lightbox.style.display = "none";

    });

    lightbox.addEventListener("click", function (event) {

        if (event.target !== lightboxImg) {

            lightbox.style.display = "none";

        }

    });

}


// ==========================
// Search Services
// ==========================

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const filter = searchInput.value.toLowerCase();

        const cards = document.querySelectorAll(".service-card");

        cards.forEach(card => {

            const text = card.textContent.toLowerCase();

            if (text.includes(filter)) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

}


// ==========================
// Enquiry Form Validation
// ==========================

const enquiryForm = document.getElementById("enquiryForm");

const successMessage = document.getElementById("successMessage");

if (enquiryForm) {

    enquiryForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const phone = document.getElementById("phone").value;

        if (phone.length < 10) {

            alert("Please enter a valid phone number.");

            return;

        }

        successMessage.innerHTML =
            "Thank you. Your enquiry has been submitted successfully.";

        enquiryForm.reset();

    });

}


// ==========================
// Contact Form Validation
// ==========================

const contactForm = document.getElementById("contactForm");

const contactSuccess = document.getElementById("contactSuccess");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const phone = document.getElementById("phone").value;

        if (phone.length < 10) {

            alert("Please enter a valid phone number.");

            return;

        }

        contactSuccess.innerHTML =
            "Thank you. Your message has been sent successfully.";

        contactForm.reset();

    });

}