/* ============================================
   NewsHub — Main JavaScript
============================================ */

(function () {
    'use strict';

    /* ---------- PAGE LOADER ---------- */
    window.addEventListener('load', () => {
        const loader = document.getElementById('pageLoader');
        if (loader) {
            setTimeout(() => loader.classList.add('hidden'), 500);
        }
    });

    /* ---------- TODAY'S DATE ---------- */
    const dateEl = document.getElementById('todayDate');
    if (dateEl) {
        const opts = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateEl.textContent = new Date().toLocaleDateString('en-US', opts);
    }

    /* ---------- MOBILE NAV ---------- */
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('open');
        });
        // close on link click (mobile only)
        navMenu.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', (e) => {
                if (window.innerWidth <= 992 && !a.parentElement.classList.contains('has-dropdown')) {
                    navToggle.classList.remove('active');
                    navMenu.classList.remove('open');
                }
            });
        });
    }

    /* ---------- DROPDOWN ON MOBILE (tap to open) ---------- */
    document.querySelectorAll('.has-dropdown > a').forEach(a => {
        a.addEventListener('click', (e) => {
            if (window.innerWidth <= 992) {
                e.preventDefault();
                a.parentElement.classList.toggle('open');
            }
        });
    });

    /* ---------- STICKY NAV ON SCROLL ---------- */
    const mainNav = document.getElementById('mainNav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 60 && mainNav) mainNav.classList.add('scrolled');
        else if (mainNav) mainNav.classList.remove('scrolled');
    });

    /* ---------- DARK MODE TOGGLE ---------- */
    const themeBtn = document.getElementById('themeBtn');
    const savedTheme = localStorage.getItem('newshub-theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark');
        if (themeBtn) themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
    }
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark');
            const isDark = document.body.classList.contains('dark');
            themeBtn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
            localStorage.setItem('newshub-theme', isDark ? 'dark' : 'light');
        });
    }

    /* ---------- SEARCH OVERLAY ---------- */
    const searchBtn = document.getElementById('searchBtn');
    const searchOverlay = document.getElementById('searchOverlay');
    const searchClose = document.getElementById('searchClose');
    if (searchBtn && searchOverlay) {
        searchBtn.addEventListener('click', () => {
            searchOverlay.classList.add('active');
            const input = searchOverlay.querySelector('input');
            setTimeout(() => input && input.focus(), 200);
        });
    }
    if (searchClose && searchOverlay) {
        searchClose.addEventListener('click', () => searchOverlay.classList.remove('active'));
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && searchOverlay) searchOverlay.classList.remove('active');
    });

    /* ---------- HERO SWIPER ---------- */
    if (typeof Swiper !== 'undefined' && document.querySelector('.hero-slider')) {
        new Swiper('.hero-slider', {
            loop: true,
            speed: 800,
            effect: 'fade',
            fadeEffect: { crossFade: true },
            autoplay: { delay: 5500, disableOnInteraction: false },
            pagination: { el: '.hero-slider .swiper-pagination', clickable: true },
            navigation: {
                nextEl: '.hero-slider .swiper-button-next',
                prevEl: '.hero-slider .swiper-button-prev',
            },
        });
    }

    /* ---------- AOS INIT ---------- */
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            offset: 80,
            easing: 'ease-out-cubic',
        });
    }

    /* ---------- TABS WIDGET ---------- */
    document.querySelectorAll('.widget-tabs').forEach(widget => {
        const btns = widget.querySelectorAll('.tab-btn');
        const panes = widget.querySelectorAll('.tab-pane');
        btns.forEach(btn => {
            btn.addEventListener('click', () => {
                const target = btn.getAttribute('data-tab');
                btns.forEach(b => b.classList.remove('active'));
                panes.forEach(p => p.classList.remove('active'));
                btn.classList.add('active');
                const pane = widget.querySelector('#' + target);
                if (pane) pane.classList.add('active');
            });
        });
    });

    /* ---------- COUNT-UP STATS ---------- */
    const counters = document.querySelectorAll('[data-count]');
    const animateCount = (el) => {
        const target = parseInt(el.getAttribute('data-count'), 10);
        const duration = 2000;
        const start = performance.now();
        const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.floor(eased * target);
            el.textContent = value >= 1000000
                ? (value / 1000000).toFixed(1) + 'M'
                : value >= 1000
                    ? (value / 1000).toFixed(1) + 'K'
                    : value.toString();
            if (progress < 1) requestAnimationFrame(step);
            else el.textContent = target >= 1000000
                ? (target / 1000000).toFixed(1) + 'M+'
                : target >= 1000
                    ? (target / 1000).toFixed(1) + 'K+'
                    : target + '+';
        };
        requestAnimationFrame(step);
    };
    if ('IntersectionObserver' in window && counters.length) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(en => {
                if (en.isIntersecting) {
                    animateCount(en.target);
                    io.unobserve(en.target);
                }
            });
        }, { threshold: 0.4 });
        counters.forEach(c => io.observe(c));
    }

    /* ---------- SCROLL TO TOP ---------- */
    const toTop = document.getElementById('toTop');
    if (toTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) toTop.classList.add('show');
            else toTop.classList.remove('show');
        });
        toTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ---------- CATEGORY FILTER (category page) ---------- */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const filterItems = document.querySelectorAll('.filter-item');
    if (filterBtns.length && filterItems.length) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const cat = btn.getAttribute('data-filter');
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                filterItems.forEach(item => {
                    const itemCat = item.getAttribute('data-cat');
                    if (cat === 'all' || itemCat === cat) {
                        item.style.display = '';
                        requestAnimationFrame(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        });
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(10px)';
                        setTimeout(() => { item.style.display = 'none'; }, 300);
                    }
                });
            });
        });
    }

    /* ---------- VIDEO PLAY BUTTON ---------- */
    document.querySelectorAll('.video-play').forEach(btn => {
        btn.addEventListener('click', () => {
            alert('Video player would launch here. (Demo placeholder)');
        });
    });

    /* ---------- FORM SUBMISSIONS (demo) ---------- */
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            if (btn) {
                const original = btn.innerHTML;
                btn.innerHTML = '<i class="fas fa-check"></i> Thanks!';
                btn.style.background = '#16a34a';
                setTimeout(() => {
                    btn.innerHTML = original;
                    btn.style.background = '';
                    form.reset();
                }, 2200);
            }
        });
    });

})();
