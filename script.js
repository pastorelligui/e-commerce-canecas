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
