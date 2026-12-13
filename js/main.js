import { products } from './products.js';

// 1. DIVISIONES

// Nombre, descripción, fondo, texto, imagen y categoría.

const divisions = [
    [
        'Print',
        'Las ideas también se tocan.',
        '#E7F8FC',
        'var(--blue)',
        'cards',
        'Impresión',
        'var(--cyan)'
    ],
    [
        'Custom',
        'Hazlo tuyo.',
        '#FCEBF5',
        'var(--blue)',
        'mug',
        'Personalización',
        'var(--magenta)'
    ],
    [
        'Wear',
        'Viste tus ideas.',
        '#FFFBE0',
        'var(--blue)',
        'shirt',
        'Textiles',
        'var(--print-yellow)'
    ],
    [
        'Digital',
        'Conecta con el mundo.',
        'var(--blue)',
        '#fff',
        'digital',
        'Digital',
        'var(--yellow)'
    ]
];


// 3. VARIABLES Y CONFIGURACIÓN GENERAL

const $ = s => document.querySelector(s);

let category = 'Todos';

const money = new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN'
});


// 4. GENERACIÓN DE LAS DIVISIONES

$('#division-grid').innerHTML = divisions.map(
    ([name, desc, bg, fg, img, cat, accent]) => `

        <a class="division"
           style="background:${bg}; color:${fg}; --division-accent:${accent}"
           href="#catalogo"
           data-category="${cat}">

            <h3>${name}.</h3>

            <p>${desc}</p>

            <span>Explorar colección →</span>

            <img src="img/productos/${img}.svg"
                 alt="Ilustración de ${name}"
                 loading="lazy">

        </a>

    `
).join('');


// 5. CATEGORÍAS DEL CATÁLOGO

const categories = [
    'Todos',
    ...new Set(products.map(p => p[1]))
];


// 6. GENERACIÓN Y FILTRADO DEL CATÁLOGO

function render() {

    // Obtener y normalizar el texto de búsqueda.

    const q = $('#search').value
        .toLowerCase()
        .normalize('NFD')
        .replace(/\p{Diacritic}/gu, '');


    // Filtrar productos por categoría y búsqueda.

    const filtered = products.filter(p =>

        (category === 'Todos' || p[1] === category)

        &&

        p.slice(0, 2)
            .join(' ')
            .toLowerCase()
            .normalize('NFD')
            .replace(/\p{Diacritic}/gu, '')
            .includes(q)

    );


    // Generar los botones de las categorías.

    $('#filters').innerHTML = categories.map(c => `

        <button type="button"
                data-category="${c}"
                class="${c === category ? 'active' : ''}"
                aria-pressed="${c === category}">

            ${c}

        </button>

    `).join('');


    // Mostrar la cantidad de resultados.

    $('#count').textContent =
        `${filtered.length} productos y servicios`;


    // Generar las tarjetas de los productos.

    $('#products').innerHTML = filtered.map(
        ([name, cat, price, img]) => `

            <article class="product reveal">

                <img src="img/productos/${img}.svg"
                     alt="Ilustración de ${name}"
                     loading="lazy">

                <small>${cat}</small>

                <h3>${name}</h3>

                <p>
                    ${price === null
                        ? 'Solicita precio'
                        : 'Desde ' + money.format(price) + ' MXN · referencial'}
                </p>

                <button class="button dark"
                        data-quote="${name}">

                    Cotizar

                </button>

            </article>

        `
    ).join('') || '<p>No encontramos resultados.</p>';

}


// 7. EVENTOS DE CLIC

document.addEventListener('click', e => {

    // Seleccionar una categoría.

    const cat = e.target.closest('[data-category]');

    if (cat) {

        category = cat.dataset.category;

        if (cat.classList.contains('division')) {
            $('#search').value = '';
        }

        render();

    }


    // Solicitar la cotización de un producto.

    const quote = e.target.closest('[data-quote]');

    if (quote) {

        $('#quote-product').value = quote.dataset.quote;

        location.hash = 'contacto';

        $('#quote-product').focus({
            preventScroll: true
        });

    }

});


// 8. BUSCADOR

$('#search').addEventListener('input', render);


// 9. FORMULARIO DE COTIZACIÓN

$('#quote').addEventListener('submit', e => {

    e.preventDefault();

    const d = new FormData(e.target);


    // Generar el mensaje de cotización.

    $('#result').value =
        `Hola, Deuxrem. Quisiera solicitar una cotización.\n` +
        `Nombre: ${d.get('nombre')}\n` +
        `Correo: ${d.get('correo')}\n` +
        `Producto: ${d.get('producto')}\n` +
        `Detalles: ${d.get('detalles')}`;


    // Mostrar el mensaje y el botón de copiar.

    $('#result').hidden = false;

    $('#copy').hidden = false;

    $('#status').textContent =
        'Solicitud preparada. Aún no se ha enviado.';

});


// 10. COPIAR COTIZACIÓN AL PORTAPAPELES

$('#copy').addEventListener('click', async () => {

    try {

        await navigator.clipboard.writeText(
            $('#result').value
        );

        $('#status').textContent =
            'Solicitud copiada.';

    } catch {

        $('#result').select();

        $('#status').textContent =
            'Selecciona y copia el texto manualmente.';

    }

});


// 11. INICIALIZACIÓN DE LA PÁGINA

// Generar el catálogo al cargar la página.

render();
