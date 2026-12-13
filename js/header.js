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

            links?.classList.remove('open');
            menu?.setAttribute('aria-expanded', 'false');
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
            closeSearch();
            menu.setAttribute(
                'aria-expanded',
                String(links.classList.toggle('open'))
            );
        });

        // Cerrar el menú al seleccionar un enlace.

        links.addEventListener('click', e => {
            if (e.target.closest('a')) {
                links.classList.remove('open');
                menu.setAttribute('aria-expanded', 'false');
            }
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
