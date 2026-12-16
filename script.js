/**
 * Ari Mahendra — Enterprise SaaS & Product Architect Portfolio Controller
 * Zero external runtime dependencies | Strict CSP & allowlist hygiene
 */
(() => {
    'use strict';

    const root = document.documentElement;
    root.classList.add('js-ready');

    const ALLOWED_THEMES = new Set(['dark', 'light']);
    const ALLOWED_LANGS = new Set(['en', 'id']);
    const THEME_KEY = 'am-architect-theme';
    const LANG_KEY = 'am-architect-lang';
    const WA_PHONE = '6285263074753';

    const I18N = {
        en: {
            nav_about: 'About',
            nav_skills: 'Architecture',
            nav_projects: 'Systems',
            nav_services: 'Solutions',
            nav_experience: 'Track Record',
            nav_contact: 'Contact',
            nav_cta: 'WhatsApp',
            hero_status: 'Available for Engineering, SaaS & Mobile Architecture',
            hero_role_1: 'Full-Stack Product Builder &',
            hero_role_2: 'SaaS Architect',
            hero_desc: 'Designing, engineering, and shipping production-grade software ecosystems from zero to one. Founder & Lead Architect of Kios Market (3 live apps on Google Play Store), enterprise cooperative financial SaaS platforms, and self-hosted autonomous AI infrastructure.',
            hero_cta_work: 'Explore Production Systems',
            hero_cta_cv: 'Download CV (PDF)',
            m_apps: 'Apps on Play Store',
            m_gcp: 'GCP Microservices',
            m_exp: 'Years Experience',
            m_prod: 'Production Verified',
            form_btn: "Send Directly to Ari Mahendra's WhatsApp"
        },
        id: {
            nav_about: 'Profil',
            nav_skills: 'Arsitektur',
            nav_projects: 'Sistem Live',
            nav_services: 'Layanan',
            nav_experience: 'Jejak Karir',
            nav_contact: 'Kontak',
            nav_cta: 'WhatsApp',
            hero_status: 'Tersedia untuk Proyek SaaS, Website & Aplikasi Mobile',
            hero_role_1: 'Full-Stack Product Builder & Arsitek SaaS',
            hero_role_2: 'Skala Produksi',
            hero_desc: 'Merancang, membangun, dan meluncurkan ekosistem perangkat lunak kelas produksi dari nol hingga rilis pasar. Founder & Lead Architect Kios Market (3 aplikasi aktif di Google Play Store), sistem SaaS keuangan koperasi, dan infrastruktur AI otonom.',
            hero_cta_work: 'Lihat Sistem Produksi',
            hero_cta_cv: 'Unduh CV (PDF)',
            m_apps: 'Aplikasi di Play Store',
            m_gcp: 'Microservices GCP',
            m_exp: 'Tahun Pengalaman',
            m_prod: 'Teruji di Produksi',
            form_btn: 'Kirim Brief Langsung ke WhatsApp Ari Mahendra'
        }
    };

    const readStorage = (key) => {
        try {
            return localStorage.getItem(key);
        } catch {
            return null;
        }
    };

    const writeStorage = (key, val) => {
        try {
            localStorage.setItem(key, val);
        } catch {
            // Ignore storage restrictions
        }
    };

    // 1. Early Theme Initialization (Allowlist-validated)
    const savedTheme = readStorage(THEME_KEY);
    const initialTheme = savedTheme && ALLOWED_THEMES.has(savedTheme) ? savedTheme : 'dark';
    root.setAttribute('data-theme', initialTheme);

    const applyLanguage = (lang) => {
        const safeLang = ALLOWED_LANGS.has(lang) ? lang : 'en';
        root.setAttribute('lang', safeLang);
        const dict = I18N[safeLang];
        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
                el.textContent = dict[key];
            }
        });
        const langLabel = document.getElementById('langLabel');
        if (langLabel) {
            langLabel.textContent = safeLang.toUpperCase();
        }
    };

    document.addEventListener('DOMContentLoaded', () => {
        // Initialize Language
        const savedLang = readStorage(LANG_KEY);
        if (savedLang && ALLOWED_LANGS.has(savedLang)) {
            applyLanguage(savedLang);
        }

        // Theme Toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
                root.setAttribute('data-theme', next);
                writeStorage(THEME_KEY, next);
            });
        }

        // Bilingual EN / ID Toggle
        const langToggle = document.getElementById('langToggle');
        if (langToggle) {
            langToggle.addEventListener('click', () => {
                const current = root.getAttribute('lang') === 'id' ? 'id' : 'en';
                const next = current === 'en' ? 'id' : 'en';
                applyLanguage(next);
                writeStorage(LANG_KEY, next);
            });
        }

        // 2. Mobile Navigation Drawer (Fixes broken hamburger menu bug)
        const hamburger = document.getElementById('hamburger');
        const navLinks = document.getElementById('navLinks');

        const closeDrawer = () => {
            if (!hamburger || !navLinks) return;
            navLinks.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            document.body.classList.remove('nav-locked');
        };

        if (hamburger && navLinks) {
            hamburger.addEventListener('click', () => {
                const isOpen = navLinks.classList.toggle('active');
                hamburger.setAttribute('aria-expanded', String(isOpen));
                document.body.classList.toggle('nav-locked', isOpen);
            });

            navLinks.querySelectorAll('a').forEach((link) => {
                link.addEventListener('click', closeDrawer);
            });

            document.addEventListener('click', (event) => {
                if (
                    navLinks.classList.contains('active') &&
                    !navLinks.contains(event.target) &&
                    !hamburger.contains(event.target)
                ) {
                    closeDrawer();
                }
            });

            document.addEventListener('keydown', (event) => {
                if (event.key === 'Escape' && navLinks.classList.contains('active')) {
                    closeDrawer();
                    hamburger.focus();
                }
            });
        }

        // 3. Scroll Reveal Observer
        const revealNodes = document.querySelectorAll('[data-reveal]');
        if ('IntersectionObserver' in window && revealNodes.length > 0) {
            const observer = new IntersectionObserver(
                (entries, obs) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('is-visible');
                            obs.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
            );
            revealNodes.forEach((node) => observer.observe(node));
        } else {
            revealNodes.forEach((node) => node.classList.add('is-visible'));
        }

        // 4. Active Section Scroll-Spy
        const navAnchors = document.querySelectorAll('.nav-link[href^="#"]');
        const trackedSections = Array.from(navAnchors)
            .map((a) => document.querySelector(a.getAttribute('href')))
            .filter(Boolean);

        if ('IntersectionObserver' in window && trackedSections.length > 0) {
            const spy = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;
                        const targetHash = `#${entry.target.id}`;
                        navAnchors.forEach((a) => {
                            a.classList.toggle('active', a.getAttribute('href') === targetHash);
                        });
                    });
                },
                { rootMargin: '-35% 0px -55% 0px' }
            );
            trackedSections.forEach((sec) => spy.observe(sec));
        }

        // 5. Direct WhatsApp Gateway Form (External CSP-Safe Binding + Tabnabbing Guard)
        const waForm = document.getElementById('waForm');
        if (waForm) {
            waForm.addEventListener('submit', function (event) {
                event.preventDefault();

                const formData = new FormData(this);
                const name = String(formData.get('senderName') || '').trim();
                const contact = String(formData.get('senderContact') || '').trim();
                const category = String(formData.get('projectCategory') || '').trim();
                const message = String(formData.get('senderMessage') || '').trim();

                if (!name || !message) return;

                const text = [
                    'Hello Ari Mahendra,',
                    '',
                    `Name: *${name}*`,
                    `Contact: ${contact}`,
                    `Project Category: *${category}*`,
                    '',
                    'Project Brief:',
                    message,
                    '',
                    '(Sent via arimahendra.web.id)'
                ].join('\n');

                const waUrl = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(text)}`;
                const win = window.open(waUrl, '_blank', 'noopener,noreferrer');
                if (win) win.opener = null;

                this.reset();
            });
        }
    });
})();
