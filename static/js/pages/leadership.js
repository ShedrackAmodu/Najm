/**
 * Leadership Page Specific JavaScript
 */



document.addEventListener('DOMContentLoaded', function() {
    initHeroVideo();
    initLeaderCards();
});

function initLeaderCards() {
    const leaderCards = document.querySelectorAll('.leader-card');

    leaderCards.forEach(card => {
        card.addEventListener('click', function() {
            const leaderName = this.querySelector('h3').textContent;
            const position = this.querySelector('.leader-position').textContent;
            showLeaderModal(leaderName, position);
        });
    });
}

function showLeaderModal(leaderName, position) {
    const modal = document.createElement('div');
    modal.className = 'leader-modal';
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
                <h2 style="color: var(--sunset-peach); margin-bottom: 0.5rem;">${leaderName}</h2>
                <p style="color: var(--lavender); font-weight: 600; margin-bottom: 2rem;">${position}</p>
                <p style="color: var(--paragraph-color); line-height: 1.6; margin-bottom: 2rem;">
                    A visionary leader with extensive experience in aviation and business development.
                    Committed to excellence and innovation in the African aviation industry.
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
                    " onclick="window.location.href='/contact'">Get In Touch</button>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    const closeModal = () => {
        modal.remove();
        document.body.style.overflow = '';
    };

    modal.querySelector('.modal-overlay').addEventListener('click', closeModal);
    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    document.body.style.overflow = 'hidden';

    document.addEventListener('keydown', function escHandler(e) {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', escHandler);
        }
    });
}

window.LeadershipPage = {
    initHeroVideo,
    initLeaderCards
};
