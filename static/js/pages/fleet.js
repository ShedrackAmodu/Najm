/**
 * Fleet Page Specific JavaScript
 */



document.addEventListener('DOMContentLoaded', function() {
    initHeroVideo();
    initFleetCards();
});

function initFleetCards() {
    const fleetCards = document.querySelectorAll('.fleet-card');

    fleetCards.forEach(card => {
        card.addEventListener('click', function() {
            const aircraftName = this.querySelector('h3').textContent;
            showFleetModal(aircraftName);
        });
    });
}

function showFleetModal(aircraftName) {
    const modal = document.createElement('div');
    modal.className = 'fleet-modal';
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
                <h2 style="color: var(--sunset-peach); margin-bottom: 1rem;">${aircraftName}</h2>
                <p style="color: var(--paragraph-color); line-height: 1.6; margin-bottom: 2rem;">
                    Experience luxury and comfort aboard our ${aircraftName}. Designed for your safety and convenience.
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
                    " onclick="window.location.href='/contact'">Book Now</button>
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

window.FleetPage = {
    initHeroVideo,
    initFleetCards
};
