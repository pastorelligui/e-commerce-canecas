const contactLink = document.querySelector('#footerWhatsApp');
const sellerUrl = new URL(contactLink.href);

function whatsAppLink(message) {
    return `${sellerUrl.href}?text=${encodeURIComponent(message)}`;
}

const customizeLink = document.querySelector('#customizeWhatsApp');
customizeLink.href = whatsAppLink('Olá! Gostaria de criar uma caneca personalizada!');
customizeLink.target = '_blank';
customizeLink.rel = 'noopener noreferrer';

contactLink.href = whatsAppLink('Olá! Gostaria de mais informações sobre as canecas personalizadas.');

const products = [
    {
        name: 'Caneca Minimalista Elegante',
        price: 'R$ 49,90',
        image: 'https://thumbor.cartpanda.com/Yz-NTooOBZraMyYnjn7dPF7Ipac=/795x0/https://assets.mycartpanda.com/static/products_images/f0/5b/56/1745274495.jpg'
    },
    {
        name: 'Caneca Personalizada Premium',
        price: 'R$ 59,90',
        image: 'https://cdn.dooca.store/521/products/sdfgndsafg_640x640+fill_ffffff.jpg?v=1653333650&webp=0'
    },
    {
        name: 'Caneca Criativa Artesanal (Com Carinho)',
        price: 'R$ 69,90',
        image: 'https://cdn.awsli.com.br/600x700/2517/2517292/produto/373719617/36264am-a0x6fm83gj.jpg'
    },
    {
        name: 'Caneca Luxo Dourada',
        price: 'R$ 79,90',
        image: 'https://mimospersonalizadosstore.com.br/wp-content/uploads/2022/03/Caneca-Cromada-Dourada.jpg'
    },
    {
        name: 'Caneca Vintage Retrô',
        price: 'R$ 54,90',
        image: 'https://cdn.awsli.com.br/600x700/952/952032/produto/40203422/esmaltada-fusca1-0s1buwu5cz.png'
    },
    {
        name: 'Caneca Inspiracional',
        price: 'R$ 49,90',
        image: 'https://acdn-us.mitiendanube.com/stores/001/399/404/products/1-25b86115664b0595c217053408565196-1024-1024.jpg'
    }
];

const productTemplate = document.querySelector('#productTemplate');
const productGrid = document.querySelector('#productsGrid');

for (const product of products) {
    const card = productTemplate.content.cloneNode(true);
    const photo = card.querySelector('img');
    const fallback = card.querySelector('.product-image-fallback');
    const link = card.querySelector('.product-link');

    photo.alt = product.name;
    photo.addEventListener('error', () => {
        photo.hidden = true;
        fallback.hidden = false;
    }, { once: true });
    photo.src = product.image;

    card.querySelector('.product-name').textContent = product.name;
    card.querySelector('.product-price').textContent = product.price;
    link.href = whatsAppLink(`Olá, vi o ${product.name} no valor de ${product.price}. Quero comprar esse produto`);
    link.setAttribute('aria-label', `Comprar ${product.name} via WhatsApp`);

    productGrid.append(card);
}

const gallery = document.querySelector('#productGallery');
const galleryToolbar = document.querySelector('#galleryToolbar');
const galleryControls = document.querySelector('#galleryControls');
const galleryHint = document.querySelector('#galleryHint');
const gallerySwitch = document.querySelector('#gallerySwitch');
const galleryPosition = document.querySelector('#galleryPosition');
const galleryCurrent = document.querySelector('#galleryCurrent');
const cards = Array.from(productGrid.children);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let currentCard = 0;
let deckView = true;
let drag = null;
let outgoing = null;

function renderGallery() {
    gallery.dataset.view = deckView ? 'deck' : 'grid';
    productGrid.classList.toggle('is-deck', deckView);
    galleryControls.hidden = !deckView;
    galleryHint.hidden = !deckView;
    gallerySwitch.textContent = deckView ? 'Ver em grade' : 'Ver em cartas';

    for (const [index, card] of cards.entries()) {
        const depth = (index - currentCard + cards.length) % cards.length;
        const inactive = deckView && depth !== 0;
        card.dataset.depth = depth;
        card.inert = inactive;
        card.querySelector('.product-link').tabIndex = inactive ? -1 : 0;
        if (inactive) card.setAttribute('aria-hidden', 'true');
        else card.removeAttribute('aria-hidden');
    }

    if (deckView) {
        const tint = getComputedStyle(cards[currentCard]).getPropertyValue('--product-color');
        gallery.style.setProperty('--gallery-tint', tint);
        galleryPosition.textContent = (currentCard + 1) + ' de ' + cards.length;
        galleryCurrent.textContent = ' — ' + products[currentCard].name;
    }
}

function stopOutgoing() {
    if (!outgoing) return;
    const { card, animation } = outgoing;
    outgoing = null;
    delete card.dataset.leaving;
    animation.cancel();
}

function angleFor(offset) {
    return reduceMotion.matches ? 0 : Math.max(-12, Math.min(12, offset / 16));
}

function clearDrag() {
    if (!drag) return;
    const { card, id } = drag;
    drag = null;
    delete card.dataset.dragging;
    card.style.removeProperty('--drag-x');
    card.style.removeProperty('--drag-angle');
    if (productGrid.hasPointerCapture(id)) productGrid.releasePointerCapture(id);
}

function turnCard(step, offset = 0) {
    if (!deckView) return;
    const previous = cards[currentCard];
    const restoreFocus = previous.contains(document.activeElement);
    stopOutgoing();
    clearDrag();
    if (!reduceMotion.matches && typeof previous.animate === 'function') {
        const distance = Math.max(productGrid.clientWidth + 56, Math.abs(offset) + 40);
        previous.dataset.leaving = '';
        const animation = previous.animate([
            { transform: 'translateX(' + offset + 'px) rotate(' + angleFor(offset) + 'deg)', opacity: 1 },
            { transform: 'translateX(' + (-step * distance) + 'px) rotate(' + (-step * 14) + 'deg)', opacity: 0 }
        ], { duration: 260, easing: 'ease-out' });
        outgoing = { card: previous, animation };
        animation.onfinish = () => {
            if (outgoing?.animation === animation) stopOutgoing();
        };
    }
    currentCard = (currentCard + step + cards.length) % cards.length;
    renderGallery();
    if (restoreFocus) cards[currentCard].querySelector('.product-link').focus({ preventScroll: true });
}

if (cards.length > 1) {
    galleryToolbar.hidden = false;
    renderGallery();
    document.querySelector('#galleryPrevious').addEventListener('click', () => turnCard(-1));
    document.querySelector('#galleryNext').addEventListener('click', () => turnCard(1));
    gallerySwitch.addEventListener('click', () => {
        stopOutgoing();
        clearDrag();
        deckView = !deckView;
        renderGallery();
    });

    gallery.addEventListener('keydown', (event) => {
        if (!deckView || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        turnCard(event.key === 'ArrowLeft' ? -1 : 1);
    });

    productGrid.addEventListener('pointerdown', (event) => {
        if (!deckView || !event.isPrimary || event.button !== 0 || drag) return;
        const card = cards[currentCard];
        const media = event.target.closest('.product-media');
        if (!media || !card.contains(media)) return;
        drag = { card, id: event.pointerId, x: event.clientX, y: event.clientY };
        card.dataset.dragging = '';
        productGrid.setPointerCapture(event.pointerId);
    });

    productGrid.addEventListener('pointermove', (event) => {
        if (drag?.id !== event.pointerId) return;
        const x = event.clientX - drag.x;
        const y = event.clientY - drag.y;
        if (Math.abs(y) > 12 && Math.abs(y) > Math.abs(x)) {
            clearDrag();
            return;
        }
        drag.card.style.setProperty('--drag-x', x + 'px');
        drag.card.style.setProperty('--drag-angle', angleFor(x) + 'deg');
    });

    productGrid.addEventListener('pointerup', (event) => {
        if (drag?.id !== event.pointerId) return;
        const x = event.clientX - drag.x;
        const y = event.clientY - drag.y;
        if (Math.abs(x) >= 48 && Math.abs(x) > Math.abs(y) * 1.2) turnCard(x < 0 ? 1 : -1, x);
        else clearDrag();
    });

    for (const eventType of ['pointercancel', 'lostpointercapture']) {
        productGrid.addEventListener(eventType, (event) => {
            if (drag?.id === event.pointerId) clearDrag();
        });
    }
}
