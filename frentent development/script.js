// Navigation Menu Working (Hamburger)
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Form Validation
const contactForm = document.getElementById('contactForm');
const errorMsg = document.getElementById('error-msg');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    if (name === "" || !email.includes("@")) {
        errorMsg.style.display = "block";
    } else {
        errorMsg.style.display = "none";
        alert("Form Submitted Successfully!");
        contactForm.reset();
    }
});