/**
 * Services Page Specific JavaScript
 * Handles page-specific functionality for the services page
 */



document.addEventListener('DOMContentLoaded', function() {
    // Initialize page-specific functionality
    initHeroVideo();
    initFAQ();
    initServiceCards();
    initProcessAnimation();
    initScrollEffects();
});

/**
 * Initialize FAQ accordion functionality
 */
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', function() {
            // Close other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });

            // Toggle current FAQ item
            item.classList.toggle('active');
        });
    });
}

/**
 * Initialize service cards with hover effects
 */
function initServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card');

    serviceCards.forEach(card => {
        // Enhanced hover effects
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });

        // Add click functionality for service details
        const ctaButton = card.querySelector('.btn-service');
        if (ctaButton) {
            ctaButton.addEventListener('click', function(e) {
                e.preventDefault();
                const serviceTitle = card.querySelector('h3').textContent;
                showServiceModal(serviceTitle);
            });
        }
    });
}

/**
 * Show service details modal
 */
function showServiceModal(serviceTitle) {
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'service-modal';
    modal.innerHTML = `
        <div class="modal-overlay" style="
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
        ">
            <div class="modal-content" style="
                background: white;
                border-radius: 16px;
                padding: 3rem;
                max-width: 600px;
                width: 90%;
                position: relative;
                cursor: default;
            ">
                <button class="modal-close" style="
                    position: absolute;
                    top: 1rem;
                    right: 1rem;
                    background: none;
                    border: none;
                    font-size: 2rem;
                    cursor: pointer;
                    color: var(--muted-text-color);
                ">×</button>
                <h2 style="color: var(--sunset-peach); margin-bottom: 1rem;">${serviceTitle}</h2>
                <p style="color: var(--paragraph-color); line-height: 1.6; margin-bottom: 2rem;">
                    Discover how our ${serviceTitle.toLowerCase()} can transform your travel experience.
                    Our expert team ensures seamless execution with attention to every detail.
                </p>
                <div style="text-align: center;">
                    <button class="btn" style="
                        background: var(--lavender);
                        color: white;
                        border: none;
                        padding: 1rem 2rem;
                        border-radius: 8px;
                        font-weight: 600;
                        cursor: pointer;
                        transition: all 0.3s ease;
                    " onclick="window.location.href='/contact'">Get Started</button>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Close modal functionality
    const closeModal = () => {
        modal.remove();
        document.body.style.overflow = '';
    };

    modal.querySelector('.modal-overlay').addEventListener('click', closeModal);
    modal.querySelector('.modal-close').addEventListener('click', closeModal);

    // Prevent body scroll
    document.body.style.overflow = 'hidden';

    // Close on escape key
    document.addEventListener('keydown', function escHandler(e) {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', escHandler);
        }
    });
}

/**
 * Initialize process step animations
 */
function initProcessAnimation() {
    const processSteps = document.querySelectorAll('.process-step');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 300);
            }
        });
    }, { threshold: 0.3 });

    processSteps.forEach(step => {
        step.style.opacity = '0';
        step.style.transform = 'translateY(30px)';
        step.style.transition = 'all 0.6s ease';
        observer.observe(step);
    });
}

/**
 * Initialize scroll effects and animations
 */
function initScrollEffects() {
    // Animate elements on scroll
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.service-card, .process-step');

        elements.forEach((element, index) => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;

            if (elementTop < window.innerHeight - 100 && elementBottom > 0) {
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    };

    // Set initial state for animations
    document.querySelectorAll('.service-card, .process-step').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease';
    });

    // Throttle scroll events
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (!scrollTimeout) {
            scrollTimeout = setTimeout(function() {
                animateOnScroll();
                scrollTimeout = null;
            }, 16);
        }
    });

    // Initial check
    animateOnScroll();
}

// Export functions for potential use by other scripts
window.ServicesPage = {
    initHeroVideo,
    initFAQ,
    initServiceCards,
    initProcessAnimation,
    initScrollEffects
};
