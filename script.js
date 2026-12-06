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

const productTemplate = document.querySelector('#productTemplate');
const productGrid = document.querySelector('#productsGrid');
const detailDialog = document.querySelector('#productDialog');
const detailMedia = document.querySelector('#detailMedia');
const detailName = document.querySelector('#detailName');
const detailDescription = document.querySelector('#detailDescription');
const detailPrice = document.querySelector('#detailPrice');
const detailBuy = document.querySelector('#detailBuy');
const detailFallback = document.querySelector('#detailFallback');
let detailImage = document.querySelector('#detailImage');
let lastTrigger = null;

function preparePhoto(photo, fallback, product, note) {
    photo.alt = product.illustrative ? 'Imagem ilustrativa de ' + product.name : product.name;
    photo.hidden = false;
    fallback.hidden = true;
    note.hidden = !product.illustrative;
    photo.addEventListener('error', () => {
        if (!photo.isConnected) return;
        photo.hidden = true;
        fallback.hidden = false;
        note.hidden = true;
    }, { once: true });
    photo.src = product.image;
}

function openProduct(product, trigger) {
    lastTrigger = trigger;
    detailName.textContent = product.name;
    detailDescription.textContent = product.description;
    detailPrice.textContent = product.price;
    detailBuy.href = whatsAppLink('Olá, vi o ' + product.name + ' no valor de ' + product.price + '. Quero comprar esse produto');
    detailBuy.setAttribute('aria-label', 'Comprar ' + product.name + ' via WhatsApp');

    // Use a fresh image on each opening so an earlier failed request cannot hide another product.
    const nextImage = document.createElement('img');
    nextImage.id = 'detailImage';
    nextImage.decoding = 'async';
    detailImage.replaceWith(nextImage);
    detailImage = nextImage;
    preparePhoto(detailImage, detailFallback, product, document.querySelector('#detailPhotoNote'));
    detailMedia.style.setProperty('--product-color', getComputedStyle(trigger.closest('.product-card')).getPropertyValue('--product-color'));
    detailDialog.showModal();
}

document.querySelector('#detailClose').addEventListener('click', () => detailDialog.close());

detailDialog.addEventListener('click', (event) => {
    if (event.target !== detailDialog) return;
    const bounds = detailDialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) {
        detailDialog.close();
    }
});

detailDialog.addEventListener('close', () => {
    if (detailDialog.open) return;
    lastTrigger?.focus({ preventScroll: true });
    lastTrigger = null;
});

for (const product of products) {
    const card = productTemplate.content.cloneNode(true);
    const button = card.querySelector('.product-open');
    preparePhoto(card.querySelector('img'), card.querySelector('.product-image-fallback'), product, card.querySelector('.product-photo-note'));
    card.querySelector('.product-name').textContent = product.name;
    card.querySelector('.product-price').textContent = product.price;
    button.setAttribute('aria-label', 'Ver detalhes de ' + product.name + ', ' + product.price);
    button.addEventListener('click', () => openProduct(product, button));
    productGrid.append(card);
}
