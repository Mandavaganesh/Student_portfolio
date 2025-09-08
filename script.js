// This script handles interactive features for the portfolio website.

document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Menu Toggle ---
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // --- Contact Form Validation ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            // Prevent the form from submitting initially
            e.preventDefault();

            // Clear previous errors
            clearErrors();

            let hasErrors = false;

            // Get form fields
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');

            // Name validation
            if (name.value.trim() === '') {
                showError(name, 'Name is required.');
                hasErrors = true;
            }

            // Email validation
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email.value.trim() === '') {
                showError(email, 'Email is required.');
                hasErrors = true;
            } else if (!emailPattern.test(email.value)) {
                showError(email, 'Please enter a valid email address.');
                hasErrors = true;
            }

            // Message validation
            if (message.value.trim().length < 10) {
                showError(message, 'Message must be at least 10 characters long.');
                hasErrors = true;
            }
            
            // If there are no errors, submit the form
            if (!hasErrors) {
                this.submit();
            }
        });
    }

    // --- Helper function to show an error message ---
    function showError(inputElement, message) {
        const field = inputElement.closest('.fs-field');
        if (field) {
            let error = field.querySelector('.error-message');
            if (!error) {
                error = document.createElement('p');
                error.className = 'error-message text-red-400 text-sm mt-1';
                field.appendChild(error);
            }
            error.textContent = message;
            inputElement.classList.add('border-red-400');
        }
    }

    // --- Helper function to clear all error messages ---
    function clearErrors() {
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(msg => msg.remove());
        const inputsWithErrors = document.querySelectorAll('.fs-input, .fs-textarea');
        inputsWithErrors.forEach(input => input.classList.remove('border-red-400'));
    }
});

