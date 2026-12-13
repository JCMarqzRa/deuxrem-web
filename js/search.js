import { products } from './products.js';

// Rutas válidas desde el inicio y desde las páginas interiores.
const root = new URL('../', import.meta.url);
const initializedInputs = new WeakSet();

const money = new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN'
});

function normalize(text) {
    return text
        .toLowerCase()
        .normalize('NFD')
        .replace(/\p{Diacritic}/gu, '')
        .trim();
}

function createResult([name, category, price, image]) {
    const card = document.createElement('article');
    card.className = 'header-search-result';

    const picture = document.createElement('img');
    picture.src = new URL(`img/productos/${image}.svg`, root).href;
    picture.alt = `Ilustración de ${name}`;
    picture.loading = 'lazy';

    const title = document.createElement('h3');
    title.textContent = name;

    const categoryLabel = document.createElement('p');
    categoryLabel.textContent = category;

    const priceLabel = document.createElement('p');
    priceLabel.textContent = price === null
        ? 'Solicita precio'
        : `Desde ${money.format(price)} MXN · referencial`;

    card.append(picture, title, categoryLabel, priceLabel);
    return card;
}

// Llamar después de insertar el HTML del header.
// La apertura y el cierre del panel corresponden a header.js.
export function initSearch() {
    const input = document.querySelector('#header-search-input');
    const results = document.querySelector('#header-search-results');
    const status = document.querySelector('#header-search-status');

    if (!input || !results || !status || initializedInputs.has(input)) return;

    function renderResults() {
        const query = normalize(input.value);
        results.replaceChildren();

        if (!query) {
            status.textContent = 'Escribe para buscar productos.';
            return;
        }

        const matches = products.filter(([name, category]) =>
            normalize(`${name} ${category}`).includes(query)
        );

        if (!matches.length) {
            status.textContent = 'No encontramos resultados. Prueba con otro nombre o categoría.';
            return;
        }

        const fragment = document.createDocumentFragment();
        matches.forEach(product => fragment.append(createResult(product)));
        results.append(fragment);

        status.textContent = matches.length === 1
            ? '1 producto o servicio encontrado.'
            : `${matches.length} productos y servicios encontrados.`;
    }

    input.addEventListener('input', renderResults);
    initializedInputs.add(input);
    renderResults();
}
