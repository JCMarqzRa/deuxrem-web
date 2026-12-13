import { initHeader } from './header.js';

// 1. RUTA PRINCIPAL DEL PROYECTO

const root = new URL('../', import.meta.url);


// 2. CARGAR COMPONENTES HTML

async function loadComponent(id, path) {

    const container = document.getElementById(id);

    if (!container) return;

    try {

        const response = await fetch(new URL(path, root));

        if (!response.ok) {
            throw new Error(`Error al cargar ${path}`);
        }

        container.innerHTML = await response.text();


        // Configurar las rutas de los enlaces.

        container.querySelectorAll('[data-href]').forEach(link => {

            link.href = new URL(link.dataset.href, root).href;

        });


        // Configurar las rutas de las imágenes.

        container.querySelectorAll('[data-src]').forEach(img => {

            img.src = new URL(img.dataset.src, root).href;

        });

    } catch (error) {

        console.error(error);

    }

}


// 3. CARGAR HEADER

async function loadHeader() {

    await loadComponent(
        'header-container',
        'components/header.html'
    );

    initHeader();

}


// 4. CARGAR FOOTER

async function loadFooter() {

    await loadComponent(
        'footer-container',
        'components/footer.html'
    );


    // Actualizar automáticamente el año.

    const year = document.querySelector('#year');

    if (year) {

        year.textContent = new Date().getFullYear();

    }


    // Formulario de noticias.

    const newsletter = document.querySelector('#newsletter');

    if (newsletter) {

        newsletter.addEventListener('submit', e => {

            e.preventDefault();

            document.querySelector(
                '#newsletter-status'
            ).textContent =
                'El servicio estará disponible próximamente.';

        });

    }

}


// 5. INICIALIZACIÓN

await Promise.all([

    loadHeader(),

    loadFooter()

]);
