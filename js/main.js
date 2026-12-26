(function () {
    'use strict';

    var nav = document.getElementById('nav');
    var navToggle = document.getElementById('navToggle');
    var navLinks = document.getElementById('navLinks');
    var navDropdown = document.querySelector('.nav-dropdown');
    var navDropdownToggle = document.querySelector('.nav-dropdown-toggle');

    function setDropdown(open) {
        if (!navDropdown || !navDropdownToggle) return;
        navDropdown.classList.toggle('open', open);
        navDropdownToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    function closeMenu(returnFocus) {
        if (navLinks && navToggle) {
            navLinks.classList.remove('open');
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        }
        setDropdown(false);
        if (returnFocus && navToggle && window.innerWidth <= 768) {
            navToggle.focus();
        }
    }

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function () {
            var isOpen = navLinks.classList.toggle('open');
            navToggle.classList.toggle('active', isOpen);
            navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            if (!isOpen) setDropdown(false);
        });

        navLinks.querySelectorAll('.nav-link, .nav-dropdown-item').forEach(function (link) {
            link.addEventListener('click', function () {
                closeMenu(false);
            });
        });

        if (navDropdown && navDropdownToggle) {
            navDropdownToggle.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();
                setDropdown(!navDropdown.classList.contains('open'));
            });
        }

        document.addEventListener('click', function (e) {
            if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
                closeMenu(false);
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                var wasDropdownOpen = navDropdown && navDropdown.classList.contains('open');
                var wasMenuOpen = navLinks.classList.contains('open');
                if (wasDropdownOpen && !wasMenuOpen && navDropdownToggle) {
                    setDropdown(false);
                    navDropdownToggle.focus();
                } else if (wasMenuOpen) {
                    closeMenu(true);
                }
            }
        });
    }

    if (nav) {
        var onScrollNav = function () {
            nav.classList.toggle('nav-scrolled', window.scrollY > 10);
        };
        onScrollNav();
        window.addEventListener('scroll', onScrollNav, { passive: true });
    }

    /* Scroll-spy only on root page where static aria-current="page" is absent */
    var isProjectSubpage = Boolean(document.querySelector('.nav-link[aria-current="page"]'));
    if (!isProjectSubpage && 'IntersectionObserver' in window) {
        var spyIds = ['experience', 'projects', 'education', 'skills', 'cv'];
        var spyLinks = {};
        spyIds.forEach(function (id) {
            var link = document.querySelector('.nav-links a[href="#' + id + '"]');
            if (link) spyLinks[id] = link;
        });

        var setActiveSpy = function (activeId) {
            Object.keys(spyLinks).forEach(function (id) {
                if (id === activeId) {
                    spyLinks[id].setAttribute('aria-current', 'location');
                } else {
                    spyLinks[id].removeAttribute('aria-current');
                }
            });
        };

        var spyObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    setActiveSpy(entry.target.id);
                }
            });
        }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

        spyIds.forEach(function (id) {
            var el = document.getElementById(id);
            if (el) spyObserver.observe(el);
        });
    }
})();
