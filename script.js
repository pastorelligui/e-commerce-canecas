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
        category: 'classicas',
        description: 'Design clean e sofisticado, perfeita para seu café da manhã especial.',
        price: 'R$ 49,90',
        image: 'https://thumbor.cartpanda.com/Yz-NTooOBZraMyYnjn7dPF7Ipac=/795x0/https://assets.mycartpanda.com/static/products_images/f0/5b/56/1745274495.jpg'
    },
    {
        name: 'Caneca Personalizada Premium',
        category: 'personalizadas',
        description: 'Alta qualidade com acabamento impecável. Ideal para presentes únicos.',
        price: 'R$ 59,90',
        image: 'https://cdn.dooca.store/521/products/sdfgndsafg_640x640+fill_ffffff.jpg?v=1653333650&webp=0'
    },
    {
        name: 'Caneca Criativa Artesanal (Com Carinho)',
        category: 'artisticas',
        description: 'Feita à mão com atenção aos detalhes. Cada peça é única e especial.',
        price: 'R$ 69,90',
        image: 'https://cdn.awsli.com.br/600x700/2517/2517292/produto/373719617/36264am-a0x6fm83gj.jpg'
    },
    {
        name: 'Caneca Luxo Dourada',
        category: 'classicas',
        description: 'Acabamento dourado metálico que adiciona elegância ao seu dia a dia.',
        price: 'R$ 79,90',
        image: 'images/caneca-luxo-dourada.webp',
        illustrative: true
    },
    {
        name: 'Caneca Vintage Retrô',
        category: 'classicas',
        description: 'Estilo retrô com toque moderno. Perfeita para os amantes de design clássico.',
        price: 'R$ 54,90',
        image: 'https://cdn.awsli.com.br/600x700/952/952032/produto/40203422/esmaltada-fusca1-0s1buwu5cz.png'
    },
    {
        name: 'Caneca Inspiracional',
        category: 'presentes',
        description: 'Mensagens motivacionais que acompanham seu café e inspiram seu dia.',
        price: 'R$ 49,90',
        image: 'https://acdn-us.mitiendanube.com/stores/001/399/404/products/1-25b86115664b0595c217053408565196-1024-1024.jpg'
    },
    {
        name: 'Caneca Maré Azul',
        category: 'artisticas',
        description: 'Ondas em azul e um pequeno sol compõem uma estampa inspirada no oceano.',
        price: 'R$ 54,90',
        image: 'images/caneca-mare-azul.webp',
        illustrative: true,
        demo: true
    },
    {
        name: 'Caneca Formas & Cores',
        category: 'artisticas',
        description: 'Composição geométrica em tons pastel para quem gosta de arte abstrata.',
        price: 'R$ 59,90',
        image: 'images/caneca-formas-cores.webp',
        illustrative: true,
        demo: true
    },
    {
        name: 'Caneca Pixel Player',
        category: 'geek',
        description: 'Estampa de controle de videogame e detalhes em pixel art.',
        price: 'R$ 64,90',
        image: 'images/caneca-pixel-player.webp',
        illustrative: true,
        demo: true
    },
    {
        name: 'Caneca Universo',
        category: 'geek',
        description: 'Planetas, estrelas e lua sobre um fundo azul-noturno.',
        price: 'R$ 69,90',
        image: 'images/caneca-universo.webp',
        illustrative: true,
        demo: true
    },
    {
        name: 'Caneca Coração de Presente',
        category: 'presentes',
        description: 'Corações desenhados em vermelho e rosa para uma ocasião especial.',
        price: 'R$ 54,90',
        image: 'images/caneca-coracao-presente.webp',
        illustrative: true,
        demo: true
    },
    {
        name: 'Caneca Jardim Personalizado',
        category: 'personalizadas',
        description: 'Moldura floral com espaço para incluir um nome ou uma mensagem.',
        price: 'R$ 64,90',
        image: 'images/caneca-jardim-personalizado.webp',
        illustrative: true,
        demo: true
    }
];

const categories = [
    { id: 'all', label: 'Todas' },
    { id: 'classicas', label: 'Clássicas' },
    { id: 'personalizadas', label: 'Personalizadas' },
    { id: 'artisticas', label: 'Artísticas' },
    { id: 'geek', label: 'Geek' },
    { id: 'presentes', label: 'Presentes' }
];

function createProductShowcase({ root, items, categories, linkFor }) {
    const find = (selector) => root.querySelector(selector);
    const template = find('#productTemplate');
    const grid = find('#productsGrid');
    const filters = find('#categoryFilters');
    const count = find('#categoryCount');
    const dialog = find('#productDialog');
    const media = find('#detailMedia');
    const copy = find('.detail-copy');
    const name = find('#detailName');
    const description = find('#detailDescription');
    const price = find('#detailPrice');
    const buy = find('#detailBuy');
    const buyLabel = find('#detailBuyLabel');
    const demoNotice = find('#detailDemoNotice');
    const fallback = find('#detailFallback');
    const note = find('#detailPhotoNote');
    const previous = find('#detailPrevious');
    const next = find('#detailNext');
    const close = find('#detailClose');
    const position = find('#detailPosition');
    const announcement = find('#detailAnnouncement');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const hoverEnabled = window.matchMedia('(hover: hover) and (pointer: fine)');
    const wideScreen = window.matchMedia('(min-width: 42rem) and (min-height: 42rem)');
    const tokens = getComputedStyle(root);
    const motion = {
        open: Number.parseFloat(tokens.getPropertyValue('--showcase-open')),
        switch: Number.parseFloat(tokens.getPropertyValue('--showcase-switch')),
        close: Number.parseFloat(tokens.getPropertyValue('--showcase-close')),
        delay: Number.parseFloat(tokens.getPropertyValue('--showcase-detail-delay')),
        easing: tokens.getPropertyValue('--showcase-ease').trim()
    };

    const entries = [];
    const filterButtons = [];
    let visibleIndices = [];
    const animations = [];
    let image = find('#detailImage');
    let activeIndex = -1;
    let hoveredIndex = -1;
    let focusedIndex = -1;
    let closing = false;
    let outgoing = null;

    function preparePhoto(photo, empty, product, caption) {
        photo.alt = product.illustrative ? 'Imagem ilustrativa de ' + product.name : product.name;
        empty.hidden = true;
        caption.textContent = product.demo ? 'Modelo fictício' : 'Imagem ilustrativa';
        caption.hidden = !product.illustrative;
        photo.addEventListener('error', () => {
            if (!photo.isConnected) return;
            photo.hidden = true;
            empty.hidden = false;
            caption.hidden = !product.demo;
        }, { once: true });
        photo.src = product.image;
    }

    function updatePreview() {
        const active = hoveredIndex >= 0 ? hoveredIndex : focusedIndex;
        for (const [index, entry] of entries.entries()) {
            const sameRow = active >= 0 && !entry.card.hidden && entry.card.offsetTop === entries[active].card.offsetTop;
            entry.card.dataset.preview = !sameRow ? 'idle' :
                index === active ? 'active' : index < active ? 'before' : 'after';
        }
    }

    function clearAnimations() {
        for (const animation of animations.splice(0)) animation.cancel();
        outgoing?.remove();
        outgoing = null;
    }

    function animate(element, frames, duration, options = {}) {
        if (reducedMotion.matches || typeof element.animate !== 'function') return null;
        const animation = element.animate(frames, {
            duration,
            easing: motion.easing,
            ...options
        });
        animations.push(animation);
        return animation;
    }

    function usableRect(rect) {
        return rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight;
    }

    function photoTransform(from, to) {
        const x = from.left + from.width / 2 - (to.left + to.width / 2);
        const y = from.top + from.height / 2 - (to.top + to.height / 2);
        const scale = Math.min(from.width / to.width, from.height / to.height);
        return 'translate(' + x + 'px, ' + y + 'px) scale(' + scale + ')';
    }

    function selectProduct(index) {
        activeIndex = index;
        const product = items[index];
        name.textContent = product.name;
        description.textContent = product.description;
        price.textContent = product.price;
        buy.href = linkFor(product);
        const action = product.demo ? 'Consultar disponibilidade' : 'Comprar';
        buyLabel.textContent = action + ' via WhatsApp';
        demoNotice.hidden = !product.demo;
        buy.setAttribute('aria-label', action + ': ' + product.name + ' via WhatsApp');
        position.textContent = (visibleIndices.indexOf(index) + 1) + ' de ' + visibleIndices.length;
        announcement.textContent = ' — ' + product.name;
        previous.disabled = visibleIndices.length < 2;
        next.disabled = visibleIndices.length < 2;

        // Separate requests prevent errors from an old image affecting a newly selected product.
        const replacement = document.createElement('img');
        replacement.id = 'detailImage';
        replacement.decoding = 'async';
        image.replaceWith(replacement);
        image = replacement;
        preparePhoto(image, fallback, product, note);
        media.style.setProperty('--product-color', getComputedStyle(entries[index].card).getPropertyValue('--product-color'));
    }

    function openProduct(index) {
        if (dialog.open || closing) return;
        clearAnimations();
        const source = entries[index].photo.getBoundingClientRect();
        hoveredIndex = -1;
        updatePreview();
        selectProduct(index);
        dialog.showModal();

        animate(dialog, [{ opacity: 0 }, { opacity: 1 }], motion.open);
        const destination = image.getBoundingClientRect();
        const from = wideScreen.matches && usableRect(source) && usableRect(destination)
            ? photoTransform(source, destination) : 'translateY(12px) scale(.96)';
        animate(image, [{ transform: from }, { transform: 'none' }], motion.open);
        animate(copy, [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }],
            motion.open - motion.delay, { delay: motion.delay, fill: 'backwards' });
    }

    function browse(step) {
        if (!dialog.open || closing || visibleIndices.length < 2) return;
        clearAnimations();
        if (!reducedMotion.matches && !image.hidden && typeof image.animate === 'function') {
            outgoing = image.cloneNode(false);
            outgoing.removeAttribute('id');
            outgoing.alt = '';
            outgoing.setAttribute('aria-hidden', 'true');
            outgoing.classList.add('detail-outgoing');
            media.append(outgoing);
            const old = outgoing;
            const fade = animate(old, [
                { opacity: 1, transform: 'none' },
                { opacity: 0, transform: 'translateX(' + (-step * 12) + 'px)' }
            ], motion.switch, { fill: 'forwards' });
            if (fade) fade.onfinish = () => {
                old.remove();
                if (outgoing === old) outgoing = null;
            };
        }
        const currentPosition = visibleIndices.indexOf(activeIndex);
        const nextPosition = (currentPosition + step + visibleIndices.length) % visibleIndices.length;
        selectProduct(visibleIndices[nextPosition]);
        animate(image, [
            { opacity: 0, transform: 'translateX(' + (step * 12) + 'px) scale(.98)' },
            { opacity: 1, transform: 'none' }
        ], motion.switch);
        animate(copy, [{ opacity: .35 }, { opacity: 1 }], motion.switch);
    }

    function closeProduct() {
        if (!dialog.open || closing) return;
        closing = true;
        const opacity = getComputedStyle(dialog).opacity;
        clearAnimations();
        dialog.dataset.closing = '';
        const from = image.getBoundingClientRect();
        const destination = entries[activeIndex].photo.getBoundingClientRect();
        const to = wideScreen.matches && usableRect(from) && usableRect(destination)
            ? photoTransform(destination, from) : 'translateY(8px) scale(.96)';
        animate(image, [{ transform: 'none' }, { transform: to }], motion.close, { fill: 'forwards' });
        const fade = animate(dialog, [{ opacity }, { opacity: 0 }], motion.close, { fill: 'forwards' });
        if (fade) fade.onfinish = () => dialog.close();
        else dialog.close();
    }

    close.addEventListener('click', closeProduct);
    previous.addEventListener('click', () => browse(-1));
    next.addEventListener('click', () => browse(1));
    dialog.addEventListener('cancel', (event) => {
        event.preventDefault();
        closeProduct();
    });
    dialog.addEventListener('keydown', (event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        browse(event.key === 'ArrowLeft' ? -1 : 1);
    });
    dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) closeProduct();
    });
    dialog.addEventListener('close', () => {
        if (dialog.open) return;
        clearAnimations();
        delete dialog.dataset.closing;
        closing = false;
        entries[activeIndex]?.button.focus();
    });

    for (const [index, product] of items.entries()) {
        const fragment = template.content.cloneNode(true);
        const card = fragment.querySelector('.product-card');
        const button = fragment.querySelector('.product-open');
        const photo = fragment.querySelector('img');
        preparePhoto(photo, fragment.querySelector('.product-image-fallback'), product, fragment.querySelector('.product-photo-note'));
        fragment.querySelector('.product-name').textContent = product.name;
        fragment.querySelector('.product-price').textContent = product.price;
        button.setAttribute('aria-label', 'Ver detalhes de ' + product.name + ', ' + product.price + (product.demo ? ', modelo fictício e preço ilustrativo' : ''));
        button.addEventListener('click', () => openProduct(index));
        button.addEventListener('pointerenter', (event) => {
            if (!hoverEnabled.matches || event.pointerType !== 'mouse' || dialog.open) return;
            hoveredIndex = index;
            updatePreview();
        });
        button.addEventListener('pointerleave', () => {
            if (hoveredIndex === index) {
                hoveredIndex = -1;
                updatePreview();
            }
        });
        button.addEventListener('focus', () => {
            if (button.matches(':focus-visible')) {
                focusedIndex = index;
                updatePreview();
            }
        });
        button.addEventListener('blur', () => {
            if (focusedIndex === index) {
                focusedIndex = -1;
                updatePreview();
            }
        });
        entries.push({ card, button, photo });
        grid.append(fragment);
    }

    function selectCategory(category) {
        hoveredIndex = -1;
        focusedIndex = -1;
        visibleIndices = [];
        for (const [index, entry] of entries.entries()) {
            const visible = category === 'all' || items[index].category === category;
            entry.card.hidden = !visible;
            if (visible) visibleIndices.push(index);
        }
        for (const { id, button } of filterButtons) {
            button.setAttribute('aria-pressed', String(id === category));
        }
        const total = visibleIndices.length;
        grid.style.setProperty('--shelf-columns', Math.max(1, Math.min(6, total)));
        grid.style.setProperty('--shelf-tablet-columns', Math.max(1, Math.min(3, total)));
        count.textContent = total + (total === 1 ? ' caneca' : ' canecas');
        updatePreview();
    }

    for (const category of categories) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'category-button';
        button.textContent = category.label;
        button.setAttribute('aria-controls', grid.id);
        button.addEventListener('click', () => selectCategory(category.id));
        filters.append(button);
        filterButtons.push({ id: category.id, button });
    }

    grid.classList.add('product-showcase');
    selectCategory('all');
}

createProductShowcase({
    root: document.querySelector('#colecao'),
    items: products,
    categories,
    linkFor: (product) => whatsAppLink(product.demo
        ? 'Olá, vi o modelo ' + product.name + ' com valor ilustrativo de ' + product.price + '. Gostaria de saber se é possível encomendar esse modelo.'
        : 'Olá, vi o ' + product.name + ' no valor de ' + product.price + '. Quero comprar esse produto')
});
