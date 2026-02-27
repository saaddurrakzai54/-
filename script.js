document.addEventListener('DOMContentLoaded', () => {
    // 1. Language Switcher Logic
    const langBtn = document.getElementById('langSwitcher');
    const body = document.body;

    // Retrieve saved language from localStorage or default to 'en'
    let currentLang = localStorage.getItem('ethics-lang') || 'en';

    // Apply the saved language on load
    applyLanguage(currentLang);

    // Toggle event
    langBtn.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'ur' : 'en';
        applyLanguage(currentLang);
    });

    /**
     * Applies the selected language classes and direction to the document body
     * and saves preference to localStorage.
     */
    function applyLanguage(lang) {
        if (lang === 'ur') {
            body.classList.remove('lang-en');
            body.classList.add('lang-ur');
            body.dir = 'rtl';
            document.documentElement.lang = 'ur';
        } else {
            body.classList.remove('lang-ur');
            body.classList.add('lang-en');
            body.dir = 'ltr';
            document.documentElement.lang = 'en';
        }
        localStorage.setItem('ethics-lang', lang);
    }

    // 2. Scroll Reveal Animation for Cards
    const cards = document.querySelectorAll('.quote-card');
    
    // Intersection Observer callback
    const observerCallback = (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Apply final state
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
                
                // Unobserve so animation runs only once
                observer.unobserve(entry.target);
            }
        });
    };

    // Observer options
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% of element is visible
    };

    const cardObserver = new IntersectionObserver(observerCallback, observerOptions);

    // Initial setup and observer application
    cards.forEach((card, index) => {
        // Staggered delay based on index for a cascade effect
        const delay = index * 0.15; 
        card.style.transition = `all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${delay}s`;
        cardObserver.observe(card);
    });
});
