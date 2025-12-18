// Product Data
const products = [
    {
        id: 1,
        name: "apollo (Inspired)",
        category: "Middle Eastern",
        image: "images/apollo.jpeg",
        variants: {
            "2ml": 21999,
            "3ml": 27000,
            "5ml": 41999,
            "10ml": 76999,
            "15ml": 110000,
            "30ml": 220000,
            "50ml": 330000,
        }
    },
    {
        id: 2,
        name: "dreamscape (Inspired)",
        category: "Local Premium",
        image: "images/dreamscape.jpeg",
        variants: {
            "2ml": 21999,
            "3ml": 30000,
            "5ml": 41999,
            "10ml": 70999,
            "15ml": 93999,
            "30ml": 210000,
            "50ml": 320000,
        }
    },
    {
        id: 3,
        name: "Hera",
        category: "Local Mix",
        image: "images/hera.jpeg",
        variants: {
            "2ml": 22999,
            "3ml": 30000,
            "5ml": 43999,
            "10ml": 77999,
            "15ml": 115000,
            "30ml": 230000,
            "50ml": 330000,
        }
    },
    {
        id: 4,
        name: "icarus (Inspired)",
        category: "Middle Eastern",
        image: "images/icarus.jpeg",
        variants: {
            "2ml": 22999,
            "3ml": 29000,
            "5ml": 43999,
            "10ml": 77999,
            "15ml": 110000,
            "30ml": 220000,
            "50ml": 300000,
        }
    },
    {
        id: 5,
        name: "monaco royal (Inspired)",
        category: "Local Premium",
        image: "images/monro.jpeg",
        variants: {
            "2ml": 22999,
            "3ml": 31999,
            "5ml": 44999,
            "10ml": 75999,
            "15ml": 125000,
            "30ml": 240000,
            "50ml": 300000,
        }
    },
    {
        id: 6,
        name: "narcisus (Inspired)",
        category: "Middle Eastern",
        image: "images/narcisus.jpeg",
        variants: {
            "2ml": 21999,
            "3ml": 30000,
            "5ml": 42999,
            "10ml": 75999,
            "15ml": 120000,
            "30ml": 230000,
            "50ml": 300000
        }
    },
    {
        id: 7,
        name: "on the rock (Premium)",
        category: "Middle Eastern",
        image: "images/otr.jpeg",
        variants: {
            "2ml": 22999,
            "3ml": 30000,
            "5ml": 44999,
            "10ml": 74999,
            "15ml": 95000,
            "30ml": 190000,
            "50ml": 280000,
        }
    },
    {
        id: 8,
        name: "paladin (Inspired)",
        category: "Local Premium",
        image: "images/paladin.jpeg",
        variants: {
            "2ml": 22999,
            "3ml": 33999,
            "5ml": 43999,
            "10ml": 77999,
            "15ml": 115000,
            "30ml": 220000,
            "50ml": 340000,
        }
    },
    {
        id: 9,
        name: "reflection",
        category: "Local Mix",
        image: "images/reflection.jpeg",
        variants: {
            "2ml": 24999,
            "3ml": 32999,
            "5ml": 45999,
            "10ml": 80999,
            "15ml": 115000,
            "30ml": 230000,
            "50ml": 350000,
        }
    },
    {
        id: 10,
        name: "sharaf blend (Inspired)",
        category: "Local Premium",
        image: "images/sharaf blend.jpeg",
        variants: {
            "2ml": 21000,
            "3ml": 34000,
            "5ml": 42999,
            "10ml": 68999,
            "15ml": 125000,
            "30ml": 250000,
            "50ml": 350000,
        }
    }
];

let cart = [];

// DOM Elements
const productGrid = document.querySelector('.product-grid');
const cartIcon = document.querySelector('.cart-icon');
const cartModal = document.querySelector('.cart-modal');
const overlay = document.querySelector('.overlay');
const closeCartBtn = document.querySelector('.close-cart');
const cartItemsContainer = document.querySelector('.cart-items');
const cartTotalElement = document.getElementById('cart-total-amount');
const cartCountElement = document.querySelector('.cart-count');
const checkoutBtn = document.querySelector('.checkout-btn');

// Initialize
function init() {
    renderProducts();
    updateCartUI();
}

// Render Products
function renderProducts() {
    productGrid.innerHTML = products.map(product => {
        const variantOptions = Object.entries(product.variants)
            .map(([size, price]) => `<option value="${size}">Size ${size} - Rp ${price.toLocaleString()}</option>`)
            .join('');

        return `
            <div class="product-card" data-id="${product.id}">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <div class="product-category">${product.category}</div>
                    <div class="product-name">${product.name}</div>
                    <div class="variant-selector">
                        <label>Pilih Ukuran:</label>
                        <select class="variant-select" id="variant-${product.id}">
                            ${variantOptions}
                        </select>
                    </div>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        Tambah ke Keranjang
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Add to Cart
window.addToCart = function (productId) {
    const product = products.find(p => p.id === productId);
    const variantSelect = document.getElementById(`variant-${productId}`);
    const selectedSize = variantSelect.value;
    const price = product.variants[selectedSize];
    const cartItemId = `${productId}-${selectedSize}`;

    const existingItem = cart.find(item => item.cartItemId === cartItemId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            cartItemId,
            ...product,
            selectedSize,
            price,
            quantity: 1
        });
    }

    updateCartUI();
    openCart();
};

// Remove from Cart
window.removeFromCart = function (cartItemId) {
    cart = cart.filter(item => item.cartItemId !== cartItemId);
    updateCartUI();
};

// Update Cart UI
function updateCartUI() {
    // Update count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = totalItems;

    // Update items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align:center; color: #999;">Keranjang Anda kosong</p>';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-variant">Ukuran: ${item.selectedSize}</div>
                    <div class="cart-item-price">Rp ${(item.price * item.quantity).toLocaleString()} (${item.quantity}x)</div>
                    <div class="remove-item" onclick="removeFromCart('${item.cartItemId}')">Hapus</div>
                </div>
            </div>
        `).join('');
    }

    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalElement.textContent = `Rp ${total.toLocaleString()}`;
}

// Open/Close Cart
function openCart() {
    cartModal.classList.add('active');
    overlay.classList.add('active');
}

function closeCart() {
    cartModal.classList.remove('active');
    overlay.classList.remove('active');
}

cartIcon.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);

// Checkout
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Keranjang Anda kosong!');
        return;
    }

    const phoneNumber = "6285800179072"; // 085800179072 formatted for WhatsApp API

    let message = `Halo AF.Secentt, saya ingin memesan:\n\n`;
    cart.forEach(item => {
        message += `- ${item.name} (${item.selectedSize}) x${item.quantity} : Rp ${(item.price * item.quantity).toLocaleString()}\n`;
    });

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    message += `\nTotal: Rp ${total.toLocaleString()}`;
    message += `\n\nMohon info pembayaran dan pengiriman. Terima kasih.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
});

// Run
init();
