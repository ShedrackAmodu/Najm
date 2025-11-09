/**
 * Najm Air Ltd - Enhanced Theme Management System
 * Comprehensive theme and accessibility features for the Najm Air website
 */

class NajmThemeManager {
    constructor() {
        this.html = document.documentElement;
        this.body = document.body;
        this.currentTheme = 'light';
        this.currentFontSize = 16; // Base font size in pixels
        this.isInitialized = false;
        
        // Elements
        this.themeToggle = null;
        this.navbarThemeToggle = null;
        this.themeText = null;
        this.fontIncreaseBtn = null;
        this.fontDecreaseBtn = null;
        
        this.init();
    }

    init() {
        if (this.isInitialized) return;
        
        this.getDOMElements();
        this.loadSavedPreferences();
        this.bindEvents();
        this.applyTheme(this.currentTheme);
        this.applyFontSize(this.currentFontSize);
        this.updateThemeUI();
        
        this.isInitialized = true;
        console.log('Najm Air Theme Manager initialized');
    }

    getDOMElements() {
        this.themeToggle = document.getElementById('theme-toggle');
        this.navbarThemeToggle = document.getElementById('navbar-theme-toggle');
        this.themeText = document.getElementById('theme-text');
        this.fontIncreaseBtn = document.getElementById('font-increase');
        this.fontDecreaseBtn = document.getElementById('font-decrease');
    }

    bindEvents() {
        // Theme toggle events
        if (this.themeToggle) {
            this.themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        if (this.navbarThemeToggle) {
            this.navbarThemeToggle.addEventListener('click', () => this.toggleTheme());
        }

        // Font size events
        if (this.fontIncreaseBtn) {
            this.fontIncreaseBtn.addEventListener('click', () => this.increaseFontSize());
        }

        if (this.fontDecreaseBtn) {
            this.fontDecreaseBtn.addEventListener('click', () => this.decreaseFontSize());
        }

        // System preference changes
        const colorSchemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
        colorSchemeQuery.addEventListener('change', (e) => {
            if (!localStorage.getItem('najm-theme')) {
                this.setTheme(e.matches ? 'dark' : 'light');
            }
        });

        // Reduced motion preference
        const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        reducedMotionQuery.addEventListener('change', (e) => {
            this.handleReducedMotion(e.matches);
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 't') {
                e.preventDefault();
                this.toggleTheme();
            }
        });

        // Page visibility changes (pause videos when not visible)
        document.addEventListener('visibilitychange', () => {
            this.handleVisibilityChange();
        });
    }

    // Theme Management
    toggleTheme() {
        const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
        
        // Provide feedback for screen readers
        this.announceToScreenReader(`Theme changed to ${newTheme} mode`);
    }

    setTheme(theme) {
        if (!['light', 'dark'].includes(theme)) return;
        
        this.currentTheme = theme;
        
        if (theme === 'dark') {
            this.html.setAttribute('data-theme', 'dark');
            this.html.classList.add('theme-dark');
            this.html.classList.remove('theme-light');
        } else {
            this.html.removeAttribute('data-theme');
            this.html.classList.add('theme-light');
            this.html.classList.remove('theme-dark');
        }

        this.savePreference('najm-theme', theme);
        this.updateThemeUI();
        this.updateMetaThemeColor();
        
        // Dispatch custom event for other components
        this.dispatchThemeChangeEvent(theme);
    }

    updateThemeUI() {
        const isDark = this.currentTheme === 'dark';
        const themeIcon = isDark ? 'fas fa-sun' : 'fas fa-moon';
        const themeLabel = isDark ? 'Light' : 'Dark';

        // Update all theme toggle buttons
        const themeIcons = document.querySelectorAll('#theme-toggle i, #navbar-theme-toggle i');
        themeIcons.forEach(icon => {
            if (icon) icon.className = themeIcon;
        });

        // Update theme text
        if (this.themeText) {
            this.themeText.textContent = themeLabel;
        }

        // Update toggle button states
        const toggleButtons = [this.themeToggle, this.navbarThemeToggle];
        toggleButtons.forEach(button => {
            if (button) {
                button.setAttribute('aria-label', `Switch to ${themeLabel.toLowerCase()} theme`);
                button.setAttribute('aria-pressed', isDark.toString());
            }
        });
    }

    updateMetaThemeColor() {
        let metaThemeColor = document.querySelector('meta[name="theme-color"]');
        const color = this.currentTheme === 'dark' ? '#21034F' : '#837FFB';

        if (!metaThemeColor) {
            metaThemeColor = document.createElement('meta');
            metaThemeColor.name = 'theme-color';
            document.head.appendChild(metaThemeColor);
        }

        metaThemeColor.content = color;
    }

    // Font Size Management
    increaseFontSize() {
        const newSize = Math.min(this.currentFontSize + 2, 24); // Max 24px
        this.setFontSize(newSize);
        this.announceToScreenReader(`Font size increased to ${newSize} pixels`);
    }

    decreaseFontSize() {
        const newSize = Math.max(this.currentFontSize - 2, 12); // Min 12px
        this.setFontSize(newSize);
        this.announceToScreenReader(`Font size decreased to ${newSize} pixels`);
    }

    setFontSize(size) {
        this.currentFontSize = size;
        this.applyFontSize(size);
        this.savePreference('najm-font-size', size);
        this.updateFontSizeButtons();
    }

    applyFontSize(size) {
        this.body.style.fontSize = `${size}px`;
        
        // Update CSS custom property for other elements
        this.html.style.setProperty('--base-font-size', `${size}px`);
    }

    updateFontSizeButtons() {
        const canIncrease = this.currentFontSize < 24;
        const canDecrease = this.currentFontSize > 12;

        if (this.fontIncreaseBtn) {
            this.fontIncreaseBtn.disabled = !canIncrease;
            this.fontIncreaseBtn.setAttribute('aria-label', 
                canIncrease ? 'Increase font size' : 'Maximum font size reached');
        }

        if (this.fontDecreaseBtn) {
            this.fontDecreaseBtn.disabled = !canDecrease;
            this.fontDecreaseBtn.setAttribute('aria-label',
                canDecrease ? 'Decrease font size' : 'Minimum font size reached');
        }
    }

    // Reset to default settings
    resetPreferences() {
        localStorage.removeItem('najm-theme');
        localStorage.removeItem('najm-font-size');
        
        this.setTheme('light');
        this.setFontSize(16);
        
        this.announceToScreenReader('All preferences reset to default');
    }

    // Save/Load Preferences
    savePreference(key, value) {
        try {
            localStorage.setItem(key, value);
        } catch (e) {
            console.warn(`Unable to save ${key} to localStorage:`, e);
        }
    }

    loadPreference(key, defaultValue) {
        try {
            const value = localStorage.getItem(key);
            return value !== null ? value : defaultValue;
        } catch (e) {
            console.warn(`Unable to load ${key} from localStorage:`, e);
            return defaultValue;
        }
    }

    loadSavedPreferences() {
        // Load theme preference
        const savedTheme = this.loadPreference('najm-theme', null);
        if (savedTheme && ['light', 'dark'].includes(savedTheme)) {
            this.currentTheme = savedTheme;
        } else {
            // Use system preference if no saved preference
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            this.currentTheme = prefersDark ? 'dark' : 'light';
        }

        // Load font size preference
        const savedFontSize = this.loadPreference('najm-font-size', null);
        if (savedFontSize) {
            this.currentFontSize = parseInt(savedFontSize);
        }
    }

    // Accessibility Features
    announceToScreenReader(message) {
        const announcer = document.getElementById('a11y-announcer') || this.createA11yAnnouncer();
        announcer.textContent = message;
        
        // Clear after announcement is read
        setTimeout(() => {
            announcer.textContent = '';
        }, 1000);
    }

    createA11yAnnouncer() {
        const announcer = document.createElement('div');
        announcer.id = 'a11y-announcer';
        announcer.setAttribute('aria-live', 'polite');
        announcer.setAttribute('aria-atomic', 'true');
        announcer.className = 'sr-only';
        document.body.appendChild(announcer);
        return announcer;
    }

    handleReducedMotion(reduced) {
        if (reduced) {
            document.documentElement.classList.add('reduced-motion');
        } else {
            document.documentElement.classList.remove('reduced-motion');
        }
    }

    handleVisibilityChange() {
        if (document.hidden) {
            // Page is hidden, pause any auto-playing videos
            this.pauseBackgroundVideos();
        } else {
            // Page is visible, consider resuming videos
            this.playBackgroundVideos();
        }
    }

    pauseBackgroundVideos() {
        const videos = document.querySelectorAll('video[autoplay]');
        videos.forEach(video => {
            video.pause();
        });
    }

    playBackgroundVideos() {
        const videos = document.querySelectorAll('video[autoplay]');
        videos.forEach(video => {
            video.play().catch(e => {
                console.log('Video autoplay prevented:', e);
            });
        });
    }

    // Event Dispatching
    dispatchThemeChangeEvent(theme) {
        const event = new CustomEvent('najmThemeChange', {
            detail: { 
                theme: theme,
                timestamp: Date.now()
            }
        });
        window.dispatchEvent(event);
    }

    // Public API
    getCurrentTheme() {
        return this.currentTheme;
    }

    getCurrentFontSize() {
        return this.currentFontSize;
    }

    isDarkMode() {
        return this.currentTheme === 'dark';
    }

    // Utility Methods
    addStyleToHead(css) {
        const style = document.createElement('style');
        style.textContent = css;
        document.head.appendChild(style);
    }

    // Performance monitoring
    startPerformanceMonitoring() {
        if ('performance' in window) {
            performance.mark('theme-manager-initialized');
        }
    }
}

// Hero Video Manager with Enhanced Features
class NajmHeroVideoManager {
    constructor() {
        this.video = null;
        this.observer = null;
        this.isPlaying = false;
        this.isInitialized = false;
    }

    init() {
        if (this.isInitialized) return;

        this.video = document.querySelector('.home-banner video');
        if (!this.video) return;

        this.setupVideo();
        this.setupIntersectionObserver();
        this.setupErrorHandling();
        this.setupAccessibility();
        
        this.isInitialized = true;
    }

    setupVideo() {
        // Preload optimization
        this.video.preload = 'metadata';
        this.video.playsInline = true;
        
        // Loading state
        this.video.style.opacity = '0';
        this.video.style.transition = 'opacity 0.5s ease';

        this.video.addEventListener('loadeddata', () => {
            console.log('Najm Air hero video loaded successfully');
            this.video.style.opacity = '1';
        });

        this.video.addEventListener('canplaythrough', () => {
            console.log('Hero video can play through without buffering');
        });

        // Handle video end and restart
        this.video.addEventListener('ended', () => {
            this.video.currentTime = 0;
            this.video.play().catch(console.log);
        });
    }

    setupIntersectionObserver() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.playVideo();
                } else {
                    this.pauseVideo();
                }
            });
        }, { 
            threshold: 0.5,
            rootMargin: '50px'
        });

        this.observer.observe(this.video);
    }

    setupErrorHandling() {
        this.video.addEventListener('error', (e) => {
            console.error('Hero video error:', e);
            this.handleVideoError();
        });

        // Fallback sources can be added here
        const sources = this.video.querySelectorAll('source');
        let currentSource = 0;

        this.video.addEventListener('error', () => {
            if (currentSource < sources.length - 1) {
                currentSource++;
                this.video.src = sources[currentSource].src;
                this.video.load();
            } else {
                this.handleVideoError();
            }
        });
    }

    setupAccessibility() {
        this.video.setAttribute('aria-label', 'Najm Air Ltd - Illuminating Africa\'s Skies background video');
        this.video.setAttribute('role', 'img');
        this.video.setAttribute('tabindex', '0');

        // Keyboard controls
        this.video.addEventListener('keydown', (e) => {
            if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                this.togglePlayback();
            }
        });
    }

    playVideo() {
        if (this.video && !this.isPlaying && !this.shouldReduceMotion()) {
            this.video.play().then(() => {
                this.isPlaying = true;
            }).catch(e => {
                console.log('Video play failed, adding manual control:', e);
                this.addPlayButton();
            });
        }
    }

    pauseVideo() {
        if (this.video && this.isPlaying) {
            this.video.pause();
            this.isPlaying = false;
        }
    }

    togglePlayback() {
        if (this.isPlaying) {
            this.pauseVideo();
        } else {
            this.playVideo();
        }
    }

    shouldReduceMotion() {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    handleVideoError() {
        console.warn('Hero video failed, using fallback image');
        this.addPosterImage();
        this.video.style.display = 'none';
    }

    addPosterImage() {
        const poster = document.createElement('div');
        poster.className = 'video-poster-fallback';
        poster.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: var(--primary-gradient);
            z-index: 1;
        `;
        this.video.parentNode.insertBefore(poster, this.video);
    }

    addPlayButton() {
        if (document.querySelector('.video-play-overlay')) return;

        const overlay = document.createElement('div');
        overlay.className = 'video-play-overlay';
        overlay.innerHTML = `
            <button class="video-play-btn" aria-label="Play hero video">
                <i class="fas fa-play"></i>
            </button>
            <p class="video-play-text">Click to play background video</p>
        `;
        
        overlay.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(33, 3, 79, 0.7);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            z-index: 2;
            color: white;
        `;

        const playBtn = overlay.querySelector('.video-play-btn');
        playBtn.style.cssText = `
            background: var(--lavender);
            border: none;
            border-radius: 50%;
            width: 80px;
            height: 80px;
            color: white;
            font-size: 24px;
            cursor: pointer;
            margin-bottom: 1rem;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            justify-content: center;
        `;

        playBtn.addEventListener('click', () => {
            this.playVideo();
            overlay.remove();
        });

        playBtn.addEventListener('mouseenter', () => {
            playBtn.style.transform = 'scale(1.1)';
            playBtn.style.background = 'var(--hover-color)';
        });

        playBtn.addEventListener('mouseleave', () => {
            playBtn.style.transform = 'scale(1)';
            playBtn.style.background = 'var(--lavender)';
        });

        this.video.parentNode.appendChild(overlay);
    }

    destroy() {
        if (this.observer) {
            this.observer.disconnect();
        }
        this.pauseVideo();
        this.isInitialized = false;
    }
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Najm Air Theme Manager
    window.najmThemeManager = new NajmThemeManager();
    
    // Initialize Hero Video Manager
    window.najmHeroVideoManager = new NajmHeroVideoManager();
    window.najmHeroVideoManager.init();
    
    // Start performance monitoring
    window.najmThemeManager.startPerformanceMonitoring();
    
    console.log('🎯 Najm Air Ltd - Enhanced Theme System Loaded');
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { NajmThemeManager, NajmHeroVideoManager };
}