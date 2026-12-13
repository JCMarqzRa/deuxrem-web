// 1. CARGAR COMPONENTES HTML

async function loadComponent(id, path) {

    const container = document.getElementById(id);

    if (!container) return;

    try {

        const response = await fetch(path);

        if (!response.ok) {
            throw new Error(`Error al cargar ${path}`);
        }

        container.innerHTML = await response.text();

    } catch (error) {

        console.error(error);

    }

}


// 2. CARGAR FOOTER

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


// 3. INICIALIZACIÓN

loadFooter();
