/* ============================================
   Adel Mohamed — Portfolio JS
   ============================================ */

(function () {
    'use strict';

    /* ---------- Element refs ---------- */
    const navbar = document.getElementById('navbar');
    const navMenu = document.getElementById('navMenu');
    const hamburger = document.getElementById('hamburger');
    const themeToggle = document.getElementById('themeToggle');
    const langToggle = document.getElementById('langToggle');
    const scrollProgress = document.getElementById('scrollProgress');
    const yearEl = document.getElementById('year');

    /* ---------- Year ---------- */
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------- Theme (dark/light) ---------- */
    const STORAGE_THEME = 'adel-theme';
    const storedTheme = localStorage.getItem(STORAGE_THEME);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = storedTheme || (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', initialTheme);

    themeToggle.addEventListener('click', function () {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem(STORAGE_THEME, next);
    });

    /* ---------- Language (EN/AR) ---------- */
    const STORAGE_LANG = 'adel-lang';
    const storedLang = localStorage.getItem(STORAGE_LANG) || 'en';
    applyLanguage(storedLang);

    langToggle.addEventListener('click', function () {
        const html = document.documentElement;
        const current = html.getAttribute('lang');
        const next = current === 'en' ? 'ar' : 'en';
        applyLanguage(next);
        localStorage.setItem(STORAGE_LANG, next);
    });

    function applyLanguage(lang) {
        const html = document.documentElement;
        html.setAttribute('lang', lang);
        html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

        document.querySelectorAll('[data-en]').forEach(function (el) {
            const text = el.getAttribute('data-' + lang);
            if (text) el.textContent = text;
        });

        document.title = lang === 'ar'
            ? 'رناد عادل | طالبة علوم حاسب'
            : 'Renad Adel | Computer Science Student';
    }

    /* ---------- Mobile menu ---------- */
    hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    navMenu.querySelectorAll('.nav-link').forEach(function (link) {
        link.addEventListener('click', function () {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    /* ---------- Navbar on scroll ---------- */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function onScroll() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        scrollProgress.style.width = progress + '%';

        if (scrollTop > 30) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');

        let currentSection = '';
        sections.forEach(function (section) {
            const top = section.offsetTop - 120;
            if (scrollTop >= top) currentSection = section.id;
        });
        navLinks.forEach(function (link) {
            link.classList.toggle('active', link.getAttribute('href') === '#' + currentSection);
        });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- Reveal on scroll ---------- */
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll(
        '.section-header, .about-text p, .about-info, .aside-card, .skill-card, .project-card, .contact-cta, .hero-badge, .hero-title, .hero-roles, .hero-description, .hero-actions, .hero-stats, .hero-visual'
    ).forEach(function (el) {
        el.classList.add('reveal');
        observer.observe(el);
    });

    /* ---------- Smooth scroll for anchor links ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top: top, behavior: 'smooth' });
            }
        });
    });

    /* ---------- Tilt effect on visual card ---------- */
    const visualCard = document.querySelector('.visual-card');
    if (visualCard && window.matchMedia('(hover: hover)').matches) {
        visualCard.addEventListener('mousemove', function (e) {
            const rect = visualCard.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            visualCard.style.transform = 'perspective(1000px) rotateY(' + (x * 8) + 'deg) rotateX(' + (-y * 8) + 'deg)';
        });
        visualCard.addEventListener('mouseleave', function () {
            visualCard.style.transform = 'perspective(1000px) rotateY(0) rotateX(0)';
        });
    }

})();
