// 1. DIVISIONES

// Nombre, descripción, fondo, texto, imagen y categoría.

const divisions = [
    [
        'Print',
        'Las ideas también se tocan.',
        '#e9e5db',
        '#222',
        'cards',
        'Impresión'
    ],
    [
        'Custom',
        'Hazlo tuyo.',
        '#e1eaf2',
        '#222',
        'mug',
        'Personalización'
    ],
    [
        'Wear',
        'Viste tus ideas.',
        '#d8dfce',
        '#222',
        'shirt',
        'Textiles'
    ],
    [
        'Digital',
        'Conecta con el mundo.',
        '#17243a',
        '#fff',
        'digital',
        'Digital'
    ]
];


// 2. PRODUCTOS Y SERVICIOS

// Nombre, categoría, precio e imagen.
// Los precios son de demostración.
// null indica que se debe solicitar una cotización.

const products = [
    ['Taza clásica',       'Personalización', 55,   'mug'],
    ['Tarjetas estándar',  'Impresión',        255,  'cards'],
    ['Playera oversize',   'Textiles',         280,  'shirt'],
    ['Termo-taza',         'Personalización', 230,  'tumbler'],
    ['Bolsa de tela',      'Textiles',         75,   'bag'],
    ['Sudadera',           'Textiles',         410,  'hoodie'],
    ['Diseño web',         'Digital',          null, 'digital']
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
    ([name, desc, bg, fg, img, cat]) => `

        <a class="division"
           style="background:${bg}; color:${fg}"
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


    // Cerrar el menú al seleccionar un enlace.

    if (e.target.closest('#links a')) {

        $('#links').classList.remove('open');

        $('#menu').setAttribute(
            'aria-expanded',
            'false'
        );

    }

});


// 8. BUSCADOR

$('#search').addEventListener('input', render);


// 9. MENÚ DE NAVEGACIÓN MÓVIL

$('#menu').addEventListener('click', () => {

    $('#menu').setAttribute(
        'aria-expanded',
        String($('#links').classList.toggle('open'))
    );

});


// 10. FORMULARIO DE COTIZACIÓN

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


// 11. COPIAR COTIZACIÓN AL PORTAPAPELES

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


// 12. INICIALIZACIÓN DE LA PÁGINA

// Actualizar automáticamente el año del footer.

$('#year').textContent = new Date().getFullYear();


// Generar el catálogo al cargar la página.

render();


// 13. CAMBIOS EN LOGOTIPOS 

const header = document.getElementById("site-header");

function updateHeader() {

    if (window.scrollY > 30) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

}

window.addEventListener("scroll", updateHeader, {
    passive: true
});

updateHeader();
