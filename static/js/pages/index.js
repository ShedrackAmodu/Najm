/**
 * Index/Home Page Specific JavaScript
 * Handles page-specific functionality for the home page
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize page-specific functionality
    initHeroVideo();
    initBookingWidget();
    initDestinationCards();
    initTestimonials();
    initGallery();
    initScrollEffects();
});

/**
 * Initialize hero video background
 */
function initHeroVideo() {
    const video = document.querySelector('.home-banner video');

    if (video) {
        // Ensure video is visible initially
        video.style.opacity = '1';

        // Video play/pause on visibility
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    video.play().catch(e => {
                        console.log('Video autoplay failed:', e);
                        // Show video even if autoplay fails
                        video.style.opacity = '1';
                    });
                } else {
                    video.pause();
                }
            });
        }, { threshold: 0.5 });

        observer.observe(video);

        // Video error handling
        video.addEventListener('error', function(e) {
            console.warn('Video failed to load:', e);
            // Fallback: hide video and show background gradient
            video.style.display = 'none';
            const banner = video.closest('.home-banner');
            if (banner) {
                banner.style.background = 'linear-gradient(135deg, var(--lavender) 0%, var(--sunset-peach) 100%)';
            }
        });

        // Video loading optimization
        video.addEventListener('loadeddata', function() {
            console.log('Hero video loaded successfully');
            video.style.opacity = '1';
        });

        // Handle autoplay prevention
        video.addEventListener('play', function() {
            console.log('Video started playing');
        });

        video.addEventListener('pause', function() {
            console.log('Video paused');
        });
    }
}

/**
 * Initialize booking widget functionality
 */
function initBookingWidget() {
    const bookingForm = document.querySelector('.booking-widget form');

    if (bookingForm) {
        // Form validation
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const from = document.getElementById('from').value;
            const to = document.getElementById('to').value;
            const departure = document.getElementById('departure').value;
            const returnDate = document.getElementById('return').value;

            if (!from || !to || !departure) {
                showNotification('Please fill in all required fields', 'error');
                return;
            }

            if (from === to) {
                showNotification('Departure and destination cannot be the same', 'error');
                return;
            }

            // Simulate booking process
            showNotification('Searching for flights...', 'info');

            // Here you would typically send the data to your backend
            setTimeout(() => {
                showNotification('Flights found! Redirecting to booking page...', 'success');
                // window.location.href = '/booking';
            }, 2000);
        });

        // Auto-update return date minimum
        const departureInput = document.getElementById('departure');
        const returnInput = document.getElementById('return');

        if (departureInput && returnInput) {
            departureInput.addEventListener('change', function() {
                returnInput.min = this.value;
                if (returnInput.value && returnInput.value < this.value) {
                    returnInput.value = this.value;
                }
            });
        }

        // Location filtering (as implemented in base template)
        const fromSelect = document.getElementById('from');
        const toSelect = document.getElementById('to');

        if (fromSelect && toSelect) {
            function updateToOptions() {
                const selectedFrom = fromSelect.value;
                const currentTo = toSelect.value;

                // Clear current options
                toSelect.innerHTML = '';

                // Add options except the selected from
                const locations = [
                    'Abuja (ABV)', 'Jedda (JED)', 'Kano (KAN)',
                    'Lagos (LOS)', 'Medina (MED)'
                ];

                locations.forEach(location => {
                    if (location !== selectedFrom) {
                        const option = document.createElement('option');
                        option.value = location;
                        option.textContent = location;
                        if (location === currentTo || (currentTo === selectedFrom && toSelect.children.length === 0)) {
                            option.selected = true;
                        }
                        toSelect.appendChild(option);
                    }
                });

                // If no option is selected, select the first one
                if (!toSelect.value) {
                    toSelect.selectedIndex = 0;
                }
            }

            fromSelect.addEventListener('change', updateToOptions);
            updateToOptions(); // Initial call
        }
    }
}

/**
 * Initialize destination cards with hover effects
 */
function initDestinationCards() {
    const cards = document.querySelectorAll('.card-wrapper');

    cards.forEach(card => {
        // Add loading="lazy" to background images for performance
        const img = card.querySelector('img');
        if (img) {
            img.loading = 'lazy';
        }

        // Enhanced hover effects
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

/**
 * Initialize testimonials carousel/slider
 */
function initTestimonials() {
    const testimonials = document.querySelectorAll('.testimonial-card');

    if (testimonials.length > 0) {
        // Add animation on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 200);
                }
            });
        }, { threshold: 0.1 });

        testimonials.forEach(testimonial => {
            testimonial.style.opacity = '0';
            testimonial.style.transform = 'translateY(30px)';
            testimonial.style.transition = 'all 0.6s ease';
            observer.observe(testimonial);
        });
    }
}

/**
 * Initialize gallery with lightbox functionality
 */
function initGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            const title = this.querySelector('h5');
            const description = this.querySelector('p');

            if (img) {
                // Create lightbox
                createLightbox(img.src, title ? title.textContent : '', description ? description.textContent : '');
            }
        });
    });
}

/**
 * Create and show lightbox for gallery images
 */
function createLightbox(src, title, description) {
    // Remove existing lightbox
    const existingLightbox = document.querySelector('.gallery-lightbox');
    if (existingLightbox) {
        existingLightbox.remove();
    }

    // Create lightbox elements
    const lightbox = document.createElement('div');
    lightbox.className = 'gallery-lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-overlay" style="
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
        ">
            <div class="lightbox-content" style="
                max-width: 90%;
                max-height: 90%;
                position: relative;
            ">
                <img src="${src}" alt="${title}" style="
                    max-width: 100%;
                    max-height: 100%;
                    border-radius: 8px;
                    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
                ">
                <div class="lightbox-info" style="
                    position: absolute;
                    bottom: -60px;
                    left: 0;
                    right: 0;
                    text-align: center;
                    color: white;
                ">
                    <h4 style="margin: 0; color: var(--lavender);">${title}</h4>
                    <p style="margin: 5px 0 0; opacity: 0.9;">${description}</p>
                </div>
                <button class="lightbox-close" style="
                    position: absolute;
                    top: -15px;
                    right: -15px;
                    background: var(--lavender);
                    color: white;
                    border: none;
                    border-radius: 50%;
                    width: 40px;
                    height: 40px;
                    font-size: 20px;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                ">×</button>
            </div>
        </div>
    `;

    document.body.appendChild(lightbox);

    // Close lightbox functionality
    const closeLightbox = () => {
        lightbox.remove();
        document.body.style.overflow = '';
    };

    lightbox.querySelector('.lightbox-overlay').addEventListener('click', closeLightbox);
    lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);

    // Prevent body scroll
    document.body.style.overflow = 'hidden';

    // Close on escape key
    document.addEventListener('keydown', function escHandler(e) {
        if (e.key === 'Escape') {
            closeLightbox();
            document.removeEventListener('keydown', escHandler);
        }
    });
}

/**
 * Initialize scroll effects and animations
 */
function initScrollEffects() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroSection = document.querySelector('.hero-section');

        if (heroSection) {
            const rate = scrolled * -0.5;
            heroSection.style.transform = `translateY(${rate}px)`;
        }
    });

    // Animate elements on scroll
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.card, .testimonial-card, .gallery-item');

        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;

            if (elementTop < window.innerHeight && elementBottom > 0) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // Set initial state for animations
    document.querySelectorAll('.card, .testimonial-card, .gallery-item').forEach(element => {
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
            }, 16); // ~60fps
        }
    });

    // Initial check
    animateOnScroll();
}

/**
 * Show notification messages
 */
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div style="
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            animation: slideInRight 0.3s ease;
        ">
            ${message}
        </div>
    `;

    // Set background color based on type
    const notificationDiv = notification.querySelector('div');
    switch(type) {
        case 'success':
            notificationDiv.style.backgroundColor = 'var(--lavender)';
            break;
        case 'error':
            notificationDiv.style.backgroundColor = '#ef4444';
            break;
        case 'warning':
            notificationDiv.style.backgroundColor = '#f59e0b';
            break;
        default:
            notificationDiv.style.backgroundColor = 'var(--sunset-peach)';
    }

    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Add notification animations to CSS if not already present
const notificationStyles = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }

    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;

// Inject styles if not already present
if (!document.querySelector('#notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = notificationStyles;
    document.head.appendChild(style);
}

// Export functions for potential use by other scripts
window.IndexPage = {
    initHeroVideo,
    initBookingWidget,
    initDestinationCards,
    initTestimonials,
    initGallery,
    initScrollEffects,
    showNotification
};
