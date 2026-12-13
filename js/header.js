// Inicializar después de insertar el HTML del header.

export function initHeader() {
    const siteHeader = document.querySelector('.site-header');

    if (!siteHeader) return;

    const menu = siteHeader.querySelector('#menu');
    const links = siteHeader.querySelector('#links');

    // 1. MENÚ DE NAVEGACIÓN MÓVIL

    if (menu && links) {
        menu.addEventListener('click', () => {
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
