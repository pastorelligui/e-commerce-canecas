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
        description: 'Design clean e sofisticado, perfeita para seu café da manhã especial.',
        price: 'R$ 49,90',
        image: 'https://thumbor.cartpanda.com/Yz-NTooOBZraMyYnjn7dPF7Ipac=/795x0/https://assets.mycartpanda.com/static/products_images/f0/5b/56/1745274495.jpg'
    },
    {
        name: 'Caneca Personalizada Premium',
        description: 'Alta qualidade com acabamento impecável. Ideal para presentes únicos.',
        price: 'R$ 59,90',
        image: 'https://cdn.dooca.store/521/products/sdfgndsafg_640x640+fill_ffffff.jpg?v=1653333650&webp=0'
    },
    {
        name: 'Caneca Criativa Artesanal (Com Carinho)',
        description: 'Feita à mão com atenção aos detalhes. Cada peça é única e especial.',
        price: 'R$ 69,90',
        image: 'https://cdn.awsli.com.br/600x700/2517/2517292/produto/373719617/36264am-a0x6fm83gj.jpg'
    },
    {
        name: 'Caneca Luxo Dourada',
        description: 'Acabamento dourado metálico que adiciona elegância ao seu dia a dia.',
        price: 'R$ 79,90',
        image: 'images/caneca-luxo-dourada.webp',
        illustrative: true
    },
    {
        name: 'Caneca Vintage Retrô',
        description: 'Estilo retrô com toque moderno. Perfeita para os amantes de design clássico.',
        price: 'R$ 54,90',
        image: 'https://cdn.awsli.com.br/600x700/952/952032/produto/40203422/esmaltada-fusca1-0s1buwu5cz.png'
    },
    {
        name: 'Caneca Inspiracional',
        description: 'Mensagens motivacionais que acompanham seu café e inspiram seu dia.',
        price: 'R$ 49,90',
        image: 'https://acdn-us.mitiendanube.com/stores/001/399/404/products/1-25b86115664b0595c217053408565196-1024-1024.jpg'
    }
];

function createProductShowcase({ root, items, linkFor }) {
    const find = (selector) => root.querySelector(selector);
    const template = find('#productTemplate');
    const grid = find('#productsGrid');
    const dialog = find('#productDialog');
    const media = find('#detailMedia');
    const copy = find('.detail-copy');
    const name = find('#detailName');
    const description = find('#detailDescription');
    const price = find('#detailPrice');
    const buy = find('#detailBuy');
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
        caption.hidden = !product.illustrative;
        photo.addEventListener('error', () => {
            if (!photo.isConnected) return;
            photo.hidden = true;
            empty.hidden = false;
            caption.hidden = true;
        }, { once: true });
        photo.src = product.image;
    }

    function updatePreview() {
        const active = hoveredIndex >= 0 ? hoveredIndex : focusedIndex;
        for (const [index, entry] of entries.entries()) {
            entry.card.dataset.preview = active < 0 ? 'idle' :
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
        buy.setAttribute('aria-label', 'Comprar ' + product.name + ' via WhatsApp');
        position.textContent = (index + 1) + ' de ' + items.length;
        announcement.textContent = ' — ' + product.name;
        previous.disabled = items.length < 2;
        next.disabled = items.length < 2;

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
        if (!dialog.open || closing || items.length < 2) return;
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
        selectProduct((activeIndex + step + items.length) % items.length);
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
        button.setAttribute('aria-label', 'Ver detalhes de ' + product.name + ', ' + product.price);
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

    grid.classList.add('product-showcase');
}

createProductShowcase({
    root: document.querySelector('#colecao'),
    items: products,
    linkFor: (product) => whatsAppLink('Olá, vi o ' + product.name + ' no valor de ' + product.price + '. Quero comprar esse produto')
});
