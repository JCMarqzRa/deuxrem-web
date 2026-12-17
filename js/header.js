import { initSearch } from './search.js';

const initializedHeaders = new WeakSet();

// Inicializar después de insertar el HTML del header.

export function initHeader() {
    const siteHeader = document.querySelector('.site-header');

    if (!siteHeader || initializedHeaders.has(siteHeader)) return;
    initializedHeaders.add(siteHeader);

    const menu = siteHeader.querySelector('#menu');
    const links = siteHeader.querySelector('#links');
    const searchToggle = siteHeader.querySelector('#search-toggle');
    const searchPanel = siteHeader.querySelector('#header-search');
    const searchInput = siteHeader.querySelector('#header-search-input');
    const searchClose = siteHeader.querySelector('#header-search-close');

    const mobileViewport = window.matchMedia('(max-width: 700px)');
    const menuClose = siteHeader.querySelector('.menu-close');
    const backdrop = siteHeader.querySelector('.menu-backdrop');

    function closeMenu(restoreFocus = false) {
        links?.classList.remove('open');
        menu?.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-open');
        if (restoreFocus) menu?.focus({ preventScroll: true });
    }

    function closeSearch(restoreFocus = false) {
        if (!searchPanel || !searchToggle) return;
        searchPanel.hidden = true;
        searchToggle.setAttribute('aria-expanded', 'false');
        if (restoreFocus) searchToggle.focus({ preventScroll: true });
    }

    // Búsqueda compartida: abrir sin desplazar la página.

    initSearch();

    if (searchToggle && searchPanel && searchInput && searchClose) {
        searchToggle.addEventListener('click', () => {
            if (!searchPanel.hidden) {
                closeSearch(true);
                return;
            }

            closeMenu();
            searchPanel.hidden = false;
            searchToggle.setAttribute('aria-expanded', 'true');
            searchInput.focus({ preventScroll: true });
        });

        searchClose.addEventListener('click', () => closeSearch(true));

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && !searchPanel.hidden) {
                e.preventDefault();
                closeSearch(true);
            }
        });
    }

    // 1. MENÚ DE NAVEGACIÓN MÓVIL

    if (menu && links) {
        menu.addEventListener('click', () => {
            if (links.classList.contains('open')) {
                closeMenu(true);
                return;
            }
            closeSearch();
            links.classList.add('open');
            menu.setAttribute('aria-expanded', 'true');
            document.body.classList.add('menu-open');
            menuClose?.focus({ preventScroll: true });
        });

        menuClose?.addEventListener('click', () => closeMenu(true));
        backdrop?.addEventListener('click', () => closeMenu(true));
        links.addEventListener('click', e => {
            if (e.target.closest('a')) closeMenu(true);
        });

        // Mantener el foco dentro del panel mientras está abierto.
        document.addEventListener('keydown', e => {
            if (!links.classList.contains('open')) return;
            if (e.key === 'Escape') {
                e.preventDefault();
                closeMenu(true);
            }
            if (e.key === 'Tab') {
                const controls = [...links.querySelectorAll('a[href], button')];
                const first = controls[0];
                const last = controls[controls.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });

        mobileViewport.addEventListener('change', () => {
            closeMenu(!mobileViewport.matches && links.contains(document.activeElement));
            if (!mobileViewport.matches && document.activeElement === menu) searchToggle?.focus();
        });
    }

    // 2. CAMBIOS EN LOGOTIPOS Y FONDO AL DESPLAZARSE

    function updateHeader() {
        siteHeader.classList.toggle('scrolled', document.body.classList.contains('interior-page') || window.scrollY > 5);
    }

    window.addEventListener('scroll', updateHeader, {
        passive: true
    });

    updateHeader();
}
