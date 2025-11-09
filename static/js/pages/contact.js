/**
 * Contact Page Specific JavaScript
 */



document.addEventListener('DOMContentLoaded', function() {
    initHeroVideo();
    initContactForm();
});

function initContactForm() {
    const contactForm = document.querySelector('.contact-form form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Basic form validation
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            if (!name || !email || !message) {
                alert('Please fill in all required fields');
                return;
            }

            // Simulate form submission
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }
}

window.ContactPage = {
    initHeroVideo,
    initContactForm
};
