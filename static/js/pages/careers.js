// Careers Page JavaScript

document.addEventListener('DOMContentLoaded', function() {

    // Initialize all functionality
    initCareersPage();

    function initCareersPage() {
        setupAnimations();
        setupFormValidation();
        setupJobFilters();
        setupTestimonialSlider();
        setupScrollEffects();
        setupApplicationForm();
    }

    // Animation setup
    function setupAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe elements for animation
        const animateElements = document.querySelectorAll(
            '.why-card, .opening-card, .testimonial-card, .benefit-category, .process-step'
        );
        animateElements.forEach(el => observer.observe(el));

        // Counter animations for hero stats
        const heroStats = document.querySelector('.hero-stats');
        if (heroStats) {
            observer.observe(heroStats);
        }
    }

    // Form validation setup
    function setupFormValidation() {
        const applicationForm = document.querySelector('.application-form');
        if (!applicationForm) return;

        const formFields = {
            firstName: {
                element: document.getElementById('firstName'),
                validator: (value) => value.trim().length >= 2,
                errorMessage: 'First name must be at least 2 characters'
            },
            lastName: {
                element: document.getElementById('lastName'),
                validator: (value) => value.trim().length >= 2,
                errorMessage: 'Last name must be at least 2 characters'
            },
            email: {
                element: document.getElementById('email'),
                validator: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
                errorMessage: 'Please enter a valid email address'
            },
            position: {
                element: document.getElementById('position'),
                validator: (value) => value !== '',
                errorMessage: 'Please select a position'
            },
            resume: {
                element: document.getElementById('resume'),
                validator: (file) => file && file.size <= 5 * 1024 * 1024, // 5MB limit
                errorMessage: 'Please select a resume file (max 5MB)'
            }
        };

        // Real-time validation
        Object.values(formFields).forEach(field => {
            if (field.element) {
                field.element.addEventListener('blur', () => validateField(field));
                field.element.addEventListener('input', () => clearFieldError(field));
            }
        });

        // Form submission
        applicationForm.addEventListener('submit', function(e) {
            e.preventDefault();

            let isValid = true;
            Object.values(formFields).forEach(field => {
                if (!validateField(field)) {
                    isValid = false;
                }
            });

            if (isValid) {
                submitApplication(applicationForm);
            } else {
                showFormError('Please correct the errors above and try again.');
            }
        });
    }

    // Field validation helper
    function validateField(field) {
        const { element, validator, errorMessage } = field;
        if (!element) return true;

        const value = element.type === 'file' ? element.files[0] : element.value;
        const isValid = validator(value);

        if (!isValid) {
            showFieldError(element, errorMessage);
        } else {
            clearFieldError(field);
        }

        return isValid;
    }

    // Error display helpers
    function showFieldError(element, message) {
        element.classList.add('error');

        // Remove existing error message
        const existingError = element.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }

        // Add error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.textContent = message;
        errorDiv.style.cssText = `
            color: #dc3545;
            font-size: 0.875rem;
            margin-top: 0.25rem;
            font-weight: 500;
        `;
        element.parentNode.appendChild(errorDiv);
    }

    function clearFieldError(field) {
        field.element.classList.remove('error');
        const errorElement = field.element.parentNode.querySelector('.field-error');
        if (errorElement) {
            errorElement.remove();
        }
    }

    function showFormError(message) {
        // Remove existing form error
        const existingError = document.querySelector('.form-error');
        if (existingError) {
            existingError.remove();
        }

        // Add form error
        const errorDiv = document.createElement('div');
        errorDiv.className = 'form-error';
        errorDiv.textContent = message;
        errorDiv.style.cssText = `
            background: #f8d7da;
            color: #721c24;
            padding: 1rem;
            border-radius: 8px;
            border: 1px solid #f5c6cb;
            margin-bottom: 1rem;
            font-weight: 500;
        `;

        const form = document.querySelector('.application-form');
        form.insertBefore(errorDiv, form.firstChild);
    }

    // Application submission
    function submitApplication(form) {
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;

        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        // Simulate form submission (replace with actual AJAX call)
        setTimeout(() => {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;

            // Show success message
            showSuccessMessage();

            // Reset form
            form.reset();
        }, 2000);
    }

    function showSuccessMessage() {
        // Create success overlay
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
        `;

        const message = document.createElement('div');
        message.style.cssText = `
            background: white;
            padding: 3rem;
            border-radius: 16px;
            text-align: center;
            max-width: 400px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        `;

        message.innerHTML = `
            <div style="font-size: 4rem; color: #28a745; margin-bottom: 1rem;">✓</div>
            <h3 style="color: #28a745; margin-bottom: 1rem;">Application Submitted!</h3>
            <p style="color: #6c757d; margin-bottom: 2rem;">
                Thank you for your interest in joining Najm Air. We'll review your application and get back to you within 5-7 business days.
            </p>
            <button onclick="this.parentElement.parentElement.remove()" style="
                background: var(--primary-color, #837FFB);
                color: white;
                border: none;
                padding: 0.75rem 2rem;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 600;
            ">Close</button>
        `;

        overlay.appendChild(message);
        document.body.appendChild(overlay);
    }

    // Job filtering setup
    function setupJobFilters() {
        const filterButtons = document.querySelectorAll('.job-filter');
        const jobCards = document.querySelectorAll('.opening-card');

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.dataset.filter;

                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                // Filter jobs
                jobCards.forEach(card => {
                    if (filter === 'all' || card.dataset.category === filter) {
                        card.style.display = 'block';
                        card.style.animation = 'fadeInUp 0.5s ease';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // Testimonial slider setup
    function setupTestimonialSlider() {
        const testimonials = document.querySelectorAll('.testimonial-card');
        if (testimonials.length <= 3) return; // No need for slider if 3 or fewer

        let currentIndex = 0;
        const testimonialsContainer = document.querySelector('.testimonials-grid');

        // Create navigation
        const nav = document.createElement('div');
        nav.className = 'testimonial-nav';
        nav.style.cssText = `
            display: flex;
            justify-content: center;
            gap: 0.5rem;
            margin-top: 2rem;
        `;

        testimonials.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.className = `testimonial-dot ${index === 0 ? 'active' : ''}`;
            dot.style.cssText = `
                width: 12px;
                height: 12px;
                border-radius: 50%;
                border: none;
                background: rgba(255, 255, 255, 0.5);
                cursor: pointer;
                transition: background 0.3s ease;
            `;
            dot.addEventListener('click', () => goToTestimonial(index));
            nav.appendChild(dot);
        });

        document.querySelector('.testimonials-section .container').appendChild(nav);

        function goToTestimonial(index) {
            currentIndex = index;
            const offset = -index * 100;
            testimonialsContainer.style.transform = `translateX(${offset}%)`;

            // Update dots
            document.querySelectorAll('.testimonial-dot').forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
                dot.style.background = i === index ? 'white' : 'rgba(255, 255, 255, 0.5)';
            });
        }

        // Auto-play
        setInterval(() => {
            currentIndex = (currentIndex + 1) % testimonials.length;
            goToTestimonial(currentIndex);
        }, 5000);
    }

    // Scroll effects setup
    function setupScrollEffects() {
        let lastScrollTop = 0;

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

            // Parallax effect for hero
            const hero = document.querySelector('.careers-hero');
            if (hero) {
                const parallaxOffset = scrollTop * 0.5;
                hero.style.backgroundPositionY = `${parallaxOffset}px`;
            }

            // Header shadow on scroll
            const header = document.querySelector('header');
            if (header) {
                if (scrollTop > 100) {
                    header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
                } else {
                    header.style.boxShadow = 'none';
                }
            }

            lastScrollTop = scrollTop;
        });
    }

    // Application form enhancements
    function setupApplicationForm() {
        // File upload preview
        const resumeInput = document.getElementById('resume');
        if (resumeInput) {
            resumeInput.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (file) {
                    const fileName = file.name;
                    const fileSize = (file.size / 1024 / 1024).toFixed(2);

                    // Update file info display
                    let fileInfo = resumeInput.parentNode.querySelector('.file-info');
                    if (!fileInfo) {
                        fileInfo = document.createElement('div');
                        fileInfo.className = 'file-info';
                        fileInfo.style.cssText = `
                            margin-top: 0.5rem;
                            font-size: 0.875rem;
                            color: var(--text-muted, #6c757d);
                        `;
                        resumeInput.parentNode.appendChild(fileInfo);
                    }

                    fileInfo.textContent = `${fileName} (${fileSize} MB)`;
                }
            });
        }

        // Position change handler
        const positionSelect = document.getElementById('position');
        if (positionSelect) {
            positionSelect.addEventListener('change', function() {
                const selectedOption = this.options[this.selectedIndex];
                const requirements = selectedOption.dataset.requirements;

                if (requirements) {
                    // Could show position-specific requirements
                    console.log('Position requirements:', requirements);
                }
            });
        }
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.offsetTop;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Keyboard navigation for form
    document.addEventListener('keydown', function(e) {
        // Enter key submits form when focused on last field
        if (e.key === 'Enter') {
            const activeElement = document.activeElement;
            const form = document.querySelector('.application-form');

            if (form && form.contains(activeElement)) {
                const focusableElements = Array.from(form.querySelectorAll(
                    'input, select, textarea, button'
                )).filter(el => !el.disabled);

                const currentIndex = focusableElements.indexOf(activeElement);

                if (currentIndex === focusableElements.length - 1) {
                    e.preventDefault();
                    form.dispatchEvent(new Event('submit'));
                }
            }
        }
    });

    // Accessibility improvements
    function setupAccessibility() {
        // Add ARIA labels where needed
        const form = document.querySelector('.application-form');
        if (form) {
            form.setAttribute('role', 'form');
            form.setAttribute('aria-label', 'Job Application Form');
        }

        // Ensure all form fields have proper labels
        const inputs = document.querySelectorAll('.application-form input, .application-form select, .application-form textarea');
        inputs.forEach(input => {
            if (!input.getAttribute('aria-label') && !input.getAttribute('aria-labelledby')) {
                const label = input.parentNode.querySelector('label');
                if (label) {
                    const labelId = `label-${Math.random().toString(36).substr(2, 9)}`;
                    label.id = labelId;
                    input.setAttribute('aria-labelledby', labelId);
                }
            }
        });
    }

    // Initialize accessibility features
    setupAccessibility();

});
