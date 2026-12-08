document.addEventListener('DOMContentLoaded', function () {
    // Mobile menu
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => navLinks.classList.toggle('active'));
    }

    // Smooth scroll for in-page links, offset by the navbar height
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (!target) return;
            e.preventDefault();
            const navHeight = document.querySelector('.navbar').offsetHeight;
            window.scrollTo({
                top: target.getBoundingClientRect().top + window.pageYOffset - navHeight,
                behavior: 'smooth'
            });
            if (navLinks) navLinks.classList.remove('active');
        });
    });

    // Theme switcher (saved per browser)
    const themeToggle = document.querySelector('#theme-toggle');
    const themeIcon = themeToggle.querySelector('i');
    const setTheme = theme => {
        document.documentElement.setAttribute('data-theme', theme);
        themeIcon.classList.toggle('fa-moon', theme !== 'dark');
        themeIcon.classList.toggle('fa-sun', theme === 'dark');
    };
    let saved = 'light';
    try { saved = localStorage.getItem('theme') || 'light'; } catch (e) {}
    setTheme(saved);
    themeToggle.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        setTheme(next);
        try { localStorage.setItem('theme', next); } catch (e) {}
    });

    // Typing animation
    const typedText = document.querySelector('.typed-text');
    if (typedText) {
        const phrases = JSON.parse(typedText.getAttribute('data-phrases'));
        let phraseIndex = 0, charIndex = 0, isDeleting = false;
        (function typeText() {
            const phrase = phrases[phraseIndex];
            charIndex += isDeleting ? -1 : 1;
            typedText.textContent = phrase.substring(0, charIndex);
            let delay = isDeleting ? 60 : 110;
            if (!isDeleting && charIndex === phrase.length) {
                isDeleting = true;
                delay = 1500;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
            }
            setTimeout(typeText, delay);
        })();
    }

    // Back to top button
    const backToTop = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => backToTop.classList.toggle('visible', window.scrollY > 400));
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // Footer year
    document.getElementById('year').textContent = new Date().getFullYear();
});
