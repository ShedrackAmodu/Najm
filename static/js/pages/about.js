/**
 * About Page Specific JavaScript
 * Handles page-specific functionality for the about page
 */



document.addEventListener('DOMContentLoaded', function() {
    // Initialize page-specific functionality
    initHeroVideo();
    initTimeline();
    initStatsCounter();
    initTeamCards();
    initScrollAnimations();
});

/**
 * Initialize timeline animations
 */
function initTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 200);
            }
        });
    }, { threshold: 0.3 });

    timelineItems.forEach(item => {
        observer.observe(item);
    });
}

/**
 * Initialize statistics counter animation
 */
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => {
        observer.observe(stat);
    });
}

/**
 * Animate counter from 0 to target number
 */
function animateCounter(element) {
    const target = parseInt(element.textContent.replace(/,/g, ''));
    const duration = 2000; // 2 seconds
    const step = target / (duration / 16); // 60fps
    let current = 0;

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString();
    }, 16);
}

/**
 * Initialize team member cards
 */
function initTeamCards() {
    const teamMembers = document.querySelectorAll('.team-member');

    teamMembers.forEach(member => {
        // Add hover effects
        member.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });

        member.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });

        // Add click functionality for team member details
        member.addEventListener('click', function() {
            const name = this.querySelector('h4').textContent;
            const position = this.querySelector('.team-position').textContent;

            showTeamMemberModal(name, position);
        });
    });
}

/**
 * Show team member modal
 */
function showTeamMemberModal(name, position) {
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'team-modal';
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
                max-width: 500px;
                width: 90%;
                text-align: center;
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
                <h2 style="color: var(--sunset-peach); margin-bottom: 0.5rem;">${name}</h2>
                <p style="color: var(--lavender); font-weight: 600; margin-bottom: 2rem;">${position}</p>
                <p style="color: var(--paragraph-color); line-height: 1.6;">
                    Dedicated professional bringing years of experience and passion to deliver exceptional results for our valued customers.
                </p>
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
 * Initialize scroll animations
 */
function initScrollAnimations() {
    // Animate elements on scroll
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.mission-card, .value-card, .team-member');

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

    // Set initial state
    document.querySelectorAll('.mission-card, .value-card, .team-member').forEach(element => {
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
window.AboutPage = {
    initHeroVideo,
    initTimeline,
    initStatsCounter,
    initTeamCards,
    initScrollAnimations
};
