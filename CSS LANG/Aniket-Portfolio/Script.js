// ============================
// MOBILE MENU
// ============================

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("active");

});


// Close menu after clicking a link

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

    });

});


// ============================
// NAVBAR SCROLL EFFECT
// ============================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background = "rgba(5, 5, 5, 0.97)";

    } else {

        navbar.style.background = "rgba(10, 10, 10, 0.85)";

    }

});


// ============================
// BACK TO TOP BUTTON
// ============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.classList.add("show");

    } else {

        topBtn.classList.remove("show");

    }

});


topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ============================
// CONTACT FORM
// ============================


/* ============================
   CONTACT FORM - EMAILJS
============================ */

// ✏️ CHANGE THIS: Apni actual EmailJS IDs yahan paste karo
const EMAILJS_PUBLIC_KEY = "EaZEakZvW1MpA8CaU";
const EMAILJS_SERVICE_ID = "service_7nn2beg";
const EMAILJS_TEMPLATE_ID = "template_qzpvv3t";

// EmailJS initialize karo

emailjs.init({
    publicKey: EMAILJS_PUBLIC_KEY
});


const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {
        alert("Please fill all fields.");
        return;
    }

    const submitBtn = contactForm.querySelector(
        'button[type="submit"]'
    );

    const originalText = submitBtn.textContent;

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    try {
        await emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            {
                name: name,
                email: email,
                subject: subject,
                message: message
            }
        );

        alert("Thank you, " + name + "! Your message was sent successfully.");
        contactForm.reset();

    } catch (error) {
        console.error("EmailJS error:", error);
        alert("Sorry, your message could not be sent. Please try again.");

    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    }
});



// ============================
// CURRENT YEAR
// ============================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ============================
// SCROLL REVEAL
// ============================

const revealElements =
    document.querySelectorAll(
        ".section-heading, .skill-card, .project-card, .achievement-card, .timeline-item, .stat-card"
    );


const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

            }

        });

    },
    {
        threshold: 0.1
    }
);


revealElements.forEach(element => {

    element.classList.add("reveal");

    observer.observe(element);

});