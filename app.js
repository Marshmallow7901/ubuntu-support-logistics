(function () {
    const root = document.documentElement;
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme === 'dark') {
        root.classList.add('dark');
    }

    const themeButtons = document.querySelectorAll('.theme-toggle');
    const updateThemeButtons = () => {
        themeButtons.forEach((btn) => {
            const icon = btn.querySelector('i');
            if (!icon) return;
            icon.className = root.classList.contains('dark')
                ? 'fa-solid fa-sun'
                : 'fa-solid fa-moon';
        });
    };

    updateThemeButtons();
    themeButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            root.classList.toggle('dark');
            localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light');
            updateThemeButtons();
        });
    });

    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    const revealEls = document.querySelectorAll('.reveal');
    if (revealEls.length) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.2 }
        );
        revealEls.forEach((el) => observer.observe(el));
    }

    const counters = document.querySelectorAll('[data-count]');
    const runCounters = () => {
        counters.forEach((el) => {
            const target = Number(el.dataset.count || 0);
            let current = 0;
            const step = Math.max(1, Math.floor(target / 60));
            const tick = () => {
                current += step;
                if (current >= target) {
                    el.textContent = String(target);
                    return;
                }
                el.textContent = String(current);
                requestAnimationFrame(tick);
            };
            tick();
        });
    };

    if (counters.length) {
        const hero = document.querySelector('header');
        const counterObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        runCounters();
                        counterObserver.disconnect();
                    }
                });
            },
            { threshold: 0.3 }
        );
        if (hero) counterObserver.observe(hero);
    }

    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length) {
        faqItems.forEach((btn) => {
            btn.addEventListener('click', () => {
                const panel = btn.nextElementSibling;
                const icon = btn.querySelector('i');
                if (!panel) return;
                panel.classList.toggle('hidden');
                if (icon) {
                    icon.classList.toggle('rotate-180');
                }
            });
        });
    }

    const filterInputs = document.querySelectorAll('[data-filter-input]');
    filterInputs.forEach((input) => {
        const targetSelector = input.getAttribute('data-filter-target');
        if (!targetSelector) return;
        const items = Array.from(document.querySelectorAll(targetSelector));
        const filterItems = () => {
            const query = input.value.trim().toLowerCase();
            items.forEach((item) => {
                const haystack = (item.getAttribute('data-filter-text') || item.textContent || '').toLowerCase();
                const match = !query || haystack.includes(query);
                item.classList.toggle('hidden', !match);
            });
        };
        input.addEventListener('input', filterItems);
        filterItems();
    });
})();
