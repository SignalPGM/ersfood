// Menu Items Data based on physical photo menu (Uzbek Language)
const menuProducts = [
    // --- LAVASH ---
    {
        id: 1,
        title: "LAVASH (Mol go'shti)",
        category: "lavash",
        meatType: "beef",
        hasVariants: true,
        variants: [
            { name: "Standart", price: 20000 },
            { name: "Katta / Ikki hissa", price: 25000 }
        ],
        badge: "🐂 Mol go'shti",
        image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=600&q=80",
        description: "Nafis mol go'shti, sershira pomidor, qarsillama bodring, kartoshka fri va maxsus sous bilan o'ralgan mazzali lavash."
    },
    {
        id: 2,
        title: "LAVASH (Tovuqli)",
        category: "lavash",
        meatType: "chicken",
        hasVariants: true,
        variants: [
            { name: "Standart", price: 15000 },
            { name: "Katta / Ikki hissa", price: 20000 }
        ],
        badge: "🐓 Tovuq go'shti",
        image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=600&q=80",
        description: "Grilda pishirilgan tovuq fili, sarimsoqli maxsus sous, yangi sabzavotlar va fri bilan masalliqli lavash."
    },

    // --- HOT DOGS ---
    {
        id: 3,
        title: "HOT DOG QAZI",
        category: "hotdogs",
        hasVariants: true,
        variants: [
            { name: "Standart", price: 15000 },
            { name: "Katta / Ikki hissa", price: 20000 }
        ],
        badge: "🔥 Qazi bilan",
        image: "https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&w=600&q=80",
        description: "Sharqona qazi delikatesi, yangi ko'katlar, sabzavotlar va maxsus sous bilan boyitilgan brend hot-dog."
    },
    {
        id: 4,
        title: "HOT DOG SALATLI",
        category: "hotdogs",
        hasVariants: true,
        variants: [
            { name: "Standart", price: 15000 },
            { name: "Katta / Ikki hissa", price: 20000 }
        ],
        badge: "🥗 Salatli",
        image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=600&q=80",
        description: "Sershira sosiska, qarsillama sabzavotli salat, ketchupt va maionez bilan yumshoq bulochkada."
    },
    {
        id: 5,
        title: "HOT DOG",
        category: "hotdogs",
        hasVariants: true,
        variants: [
            { name: "Standart", price: 10000 },
            { name: "Katta / Ikki hissa", price: 15000 }
        ],
        badge: null,
        image: "https://images.unsplash.com/photo-1541214113241-21578d2d9b62?auto=format&fit=crop&w=600&q=80",
        description: "Klassik hot-dog: issiq sosiska, ketchupt va sous bilan rumiyniy bulochkada."
    },

    // --- BURGERS ---
    {
        id: 6,
        title: "GAMBURGER",
        category: "burgers",
        hasVariants: true,
        variants: [
            { name: "Bittalik", price: 20000 },
            { name: "Ikkitalik", price: 30000 }
        ],
        badge: "🍔 Xit",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
        description: "100% sershira mol go'shti kotleti, marinovka bodring, pomidor, maxsus sous va kunjutli yumshoq bulochka."
    },
    {
        id: 7,
        title: "CHIZBURGER",
        category: "burgers",
        hasVariants: true,
        variants: [
            { name: "Bittalik", price: 25000 },
            { name: "Ikkitalik", price: 35000 }
        ],
        badge: "🧀 Pishloqli",
        image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80",
        description: "Eriydigan pishloq, sershira kotlet, pomidor va brend sousli mazali chizburger."
    },
    {
        id: 8,
        title: "BURGER (Mol go'shti)",
        category: "burgers",
        meatType: "beef",
        hasVariants: false,
        price: 15000,
        badge: "🐂 Mol go'shti",
        image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=600&q=80",
        description: "Hujra non (chontak) ichida mol go'shti, yangi salat va sousli burger."
    },
    {
        id: 9,
        title: "BURGER (Tovuqli)",
        category: "burgers",
        meatType: "chicken",
        hasVariants: false,
        price: 10000,
        badge: "🐓 Tovuq go'shti",
        image: "https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=600&q=80",
        description: "Hujra non ichida tovuq fili, sabzavotlar va oq sousli burger."
    },

    // --- KABOB ---
    {
        id: 10,
        title: "NON KABOB",
        category: "kabob",
        hasVariants: true,
        variants: [
            { name: "Standart", price: 10000 },
            { name: "Katta", price: 15000 }
        ],
        badge: "🥩 Nonda",
        image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=600&q=80",
        description: "Yangi uzbek nonida marinovka qilingan piyoz, ko'katlar va ziravorli sershira kabob."
    },

    // --- SALQIN ICHIMLIKLAR (COLD DRINKS) ---
    {
        id: 11,
        title: "Cola 0.25 L",
        category: "drinks",
        hasVariants: false,
        price: 5000,
        badge: "🥤 Salqin",
        image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80",
        description: "Muzdek salqinlashtiruvchi Coca-Cola 0.25 l."
    },
    {
        id: 12,
        title: "Cola 1.0 L",
        category: "drinks",
        hasVariants: false,
        price: 12000,
        badge: "🥤 Salqin",
        image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=600&q=80",
        description: "Muzdek salqinlashtiruvchi Coca-Cola 1.0 l."
    },
    {
        id: 13,
        title: "Time 0.5 L",
        category: "drinks",
        hasVariants: false,
        price: 5000,
        badge: "🥤 Salqin",
        image: "https://images.unsplash.com/photo-1624517452488-04869289c4ca?auto=format&fit=crop&w=600&q=80",
        description: "Gazlangan salqin ichimlik Time 0.5 l."
    },
    {
        id: 14,
        title: "Time 1.25 L",
        category: "drinks",
        hasVariants: false,
        price: 8000,
        badge: "🥤 Salqin",
        image: "https://images.unsplash.com/photo-1624517452488-04869289c4ca?auto=format&fit=crop&w=600&q=80",
        description: "Gazlangan salqin ichimlik Time 1.25 l."
    },

    // --- ISSIQ ICHIMLIKLAR (HOT DRINKS) ---
    {
        id: 15,
        title: "Choy (Choy)",
        category: "drinks",
        hasVariants: false,
        price: 0,
        badge: "🎁 Bonus",
        image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80",
        description: "Xushbo'y issiq choy. Buyurtmangizga bepul qo'shib beriladi!"
    },
    {
        id: 16,
        title: "Kofe (Coffe)",
        category: "drinks",
        hasVariants: false,
        price: 5000,
        badge: "☕ Issiq",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80",
        description: "Xushbo meyorida damlangan issiq kofe."
    },
    {
        id: 17,
        title: "Qora kofe (Qora coffe)",
        category: "drinks",
        hasVariants: false,
        price: 5000,
        badge: "☕ Issiq",
        image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80",
        description: "To'yintirilgan achchiq qora kofe."
    },
    {
        id: 18,
        title: "Kofe Olib ketishga (Soboy / Saboy)",
        category: "drinks",
        hasVariants: true,
        variants: [
            { name: "Standart (Soboy)", price: 8000 },
            { name: "Katta (Saboy)", price: 12000 }
        ],
        badge: "☕ Olib ketishga",
        image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=600&q=80",
        description: "Maxsus olib ketish uchun qopqoqli stakandagi issiq kofe."
    },
    {
        id: 19,
        title: "Kapuchino (Capucino)",
        category: "drinks",
        hasVariants: false,
        price: 10000,
        badge: "☕ Issiq",
        image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80",
        description: "Yumshoq sut ko'pigi bilan tayyorlangan kapuchino kofe."
    }
];

// State
let cart = JSON.parse(localStorage.getItem('ers_cart')) || [];
let activeCategory = 'all';
let searchQuery = '';
let selectedVariants = {}; // productId -> variantIndex

// DOM Elements
const menuGrid = document.getElementById('menuGrid');
const noResults = document.getElementById('noResults');
const categoryTabs = document.getElementById('categoryTabs');
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearch');

const cartBtn = document.getElementById('cartBtn');
const cartBadge = document.getElementById('cartBadge');
const cartDrawer = document.getElementById('cartDrawer');
const cartBackdrop = document.getElementById('cartBackdrop');
const cartCloseBtn = document.getElementById('cartCloseBtn');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartTotalItemsCount = document.getElementById('cartTotalItemsCount');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const addressInput = document.getElementById('addressInput');
const submitOrderBtn = document.getElementById('submitOrderBtn');

const productModal = document.getElementById('productModal');
const modalContent = document.getElementById('modalContent');
const modalCloseBtn = document.getElementById('modalCloseBtn');

const deliveryCheckerModal = document.getElementById('deliveryCheckerModal');
const checkDeliveryBtn = document.getElementById('checkDeliveryBtn');
const deliveryModalCloseBtn = document.getElementById('deliveryModalCloseBtn');
const checkAddressInput = document.getElementById('checkAddressInput');
const doCheckAddressBtn = document.getElementById('doCheckAddressBtn');
const checkResult = document.getElementById('checkResult');

const toastContainer = document.getElementById('toastContainer');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderMenu();
    updateCartUI();
    setupEventListeners();
});

// Select Variant
function selectVariant(productId, variantIndex) {
    selectedVariants[productId] = variantIndex;
    renderMenu();
}

// Format Price
function formatPrice(price) {
    if (price === 0) return "BEPUL";
    return price.toLocaleString('ru-RU');
}

// Render Menu Cards
function renderMenu() {
    menuGrid.innerHTML = '';

    const filtered = menuProducts.filter(item => {
        const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
        const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              item.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        noResults.style.display = 'block';
    } else {
        noResults.style.display = 'none';
        filtered.forEach(item => {
            const vIdx = selectedVariants[item.id] || 0;
            let currentPrice = item.price;
            let variantHtml = '';

            if (item.hasVariants && item.variants && item.variants.length > 0) {
                currentPrice = item.variants[vIdx].price;
                variantHtml = `
                    <div class="variant-switcher">
                        ${item.variants.map((v, idx) => `
                            <button class="variant-pill ${idx === vIdx ? 'active' : ''}" onclick="selectVariant(${item.id}, ${idx})">
                                ${v.name}
                            </button>
                        `).join('')}
                    </div>
                `;
            }

            const meatBadge = item.meatType === 'beef' 
                ? '<span class="meat-tag beef"><i class="fa-solid fa-cow"></i> Mol go\'shti</span>'
                : (item.meatType === 'chicken' ? '<span class="meat-tag chicken"><i class="fa-solid fa-drumstick-bite"></i> Tovuq</span>' : '');

            const card = document.createElement('div');
            card.className = 'menu-card';
            card.innerHTML = `
                <div class="card-img-wrapper" onclick="openProductModal(${item.id})">
                    <img src="${item.image}" alt="${item.title}" loading="lazy">
                    ${item.badge ? `<span class="card-badge">${item.badge}</span>` : ''}
                </div>
                <div class="menu-card-body">
                    <h3 class="card-title" onclick="openProductModal(${item.id})">${item.title} ${meatBadge}</h3>
                    <p class="card-desc">${item.description}</p>
                    
                    ${variantHtml}

                    <div class="card-footer">
                        <span class="card-price">${formatPrice(currentPrice)} ${currentPrice > 0 ? 'so\'m' : ''}</span>
                        <button class="add-btn" onclick="addToCart(${item.id}, ${vIdx})">
                            <i class="fa-solid fa-plus"></i> Savatga
                        </button>
                    </div>
                </div>
            `;
            menuGrid.appendChild(card);
        });
    }
}

// Event Listeners
function setupEventListeners() {
    // Category Tabs
    categoryTabs.addEventListener('click', (e) => {
        const tab = e.target.closest('.cat-tab');
        if (!tab) return;
        
        document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        activeCategory = tab.dataset.category;
        renderMenu();
    });

    // Search Input
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.trim();
        clearSearchBtn.style.display = searchQuery ? 'block' : 'none';
        renderMenu();
    });

    clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchQuery = '';
        clearSearchBtn.style.display = 'none';
        renderMenu();
    });

    // Cart Drawer Toggle
    cartBtn.addEventListener('click', openCart);
    cartCloseBtn.addEventListener('click', closeCart);
    cartBackdrop.addEventListener('click', closeCart);

    // Product Modal Close
    modalCloseBtn.addEventListener('click', () => {
        productModal.classList.remove('active');
    });

    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) productModal.classList.remove('active');
    });

    // Delivery Check Modal
    checkDeliveryBtn.addEventListener('click', () => {
        deliveryCheckerModal.classList.add('active');
        checkResult.innerText = '';
        checkResult.className = 'check-result';
    });

    deliveryModalCloseBtn.addEventListener('click', () => {
        deliveryCheckerModal.classList.remove('active');
    });

    doCheckAddressBtn.addEventListener('click', handleCheckAddress);

    // Order Submit
    submitOrderBtn.addEventListener('click', handleOrderSubmit);
}

// Cart Management
function addToCart(productId, variantIdx = 0, qty = 1) {
    const product = menuProducts.find(p => p.id === productId);
    if (!product) return;

    let cartId = `${productId}`;
    let itemTitle = product.title;
    let itemPrice = product.price;
    let variantName = '';

    if (product.hasVariants && product.variants && product.variants[variantIdx]) {
        const v = product.variants[variantIdx];
        cartId = `${productId}_${variantIdx}`;
        variantName = v.name;
        itemTitle = `${product.title} (${v.name})`;
        itemPrice = v.price;
    }

    const existingIndex = cart.findIndex(item => item.cartId === cartId);
    if (existingIndex > -1) {
        cart[existingIndex].quantity += qty;
    } else {
        cart.push({
            cartId: cartId,
            id: productId,
            title: itemTitle,
            price: itemPrice,
            image: product.image,
            variantName: variantName,
            quantity: qty
        });
    }

    saveCart();
    updateCartUI();
    showToast(`"${itemTitle}" savatga qo'shildi!`);
}

function updateQuantity(cartId, delta) {
    const index = cart.findIndex(item => item.cartId === cartId);
    if (index === -1) return;

    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    updateCartUI();
}

function removeFromCart(cartId) {
    cart = cart.filter(item => item.cartId !== cartId);
    saveCart();
    updateCartUI();
    showToast('Mahsulot savatdan o\'chirildi', 'info');
}

function saveCart() {
    localStorage.setItem('ers_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartBadge.innerText = totalCount;
    cartTotalItemsCount.innerText = totalCount;
    cartTotalPrice.innerText = `${formatPrice(totalPrice)} ${totalPrice > 0 ? 'so\'m' : ''}`;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="cart-empty">
                <i class="fa-solid fa-basket-shopping"></i>
                <p>Savatangiz bo'sh</p>
                <span style="font-size: 12px; color: #64748b;">Menyudan taomlarni tanlang va buyurtmaga qo'shing</span>
            </div>
        `;
        submitOrderBtn.disabled = true;
        submitOrderBtn.style.opacity = '0.5';
    } else {
        submitOrderBtn.disabled = false;
        submitOrderBtn.style.opacity = '1';
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}" class="cart-item-img">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">${formatPrice(item.price * item.quantity)} ${item.price > 0 ? 'so\'m' : ''}</div>
                    <div class="cart-item-controls">
                        <button class="qty-btn" onclick="updateQuantity('${item.cartId}', -1)">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity('${item.cartId}', 1)">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart('${item.cartId}')">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `).join('');
    }
}

function openCart() {
    cartDrawer.classList.add('open');
    cartBackdrop.classList.add('active');
}

function closeCart() {
    cartDrawer.classList.remove('open');
    cartBackdrop.classList.remove('active');
}

// Product Quick View Modal
function openProductModal(productId) {
    const item = menuProducts.find(p => p.id === productId);
    if (!item) return;

    const vIdx = selectedVariants[item.id] || 0;
    let currentPrice = item.price;
    let variantHtml = '';

    if (item.hasVariants && item.variants && item.variants.length > 0) {
        currentPrice = item.variants[vIdx].price;
        variantHtml = `
            <div style="margin: 15px 0;">
                <label style="display:block; font-size: 13px; color: #94a3b8; margin-bottom: 8px;">O'lchamni tanlang:</label>
                <div class="variant-switcher">
                    ${item.variants.map((v, idx) => `
                        <button class="variant-pill ${idx === vIdx ? 'active' : ''}" onclick="selectVariant(${item.id}, ${idx}); openProductModal(${item.id});">
                            ${v.name} (${formatPrice(v.price)})
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
    }

    modalContent.innerHTML = `
        <img src="${item.image}" alt="${item.title}" class="product-modal-hero">
        <div class="product-modal-body">
            <h3 class="product-modal-title">${item.title}</h3>
            <p class="product-modal-desc">${item.description}</p>
            ${variantHtml}
            <div class="product-modal-footer">
                <div class="card-price">${formatPrice(currentPrice)} ${currentPrice > 0 ? 'so\'m' : ''}</div>
                <button class="btn btn-primary btn-glow" onclick="addToCart(${item.id}, ${vIdx}); closeModal();">
                    <i class="fa-solid fa-cart-plus"></i> Savatga qo'shish
                </button>
            </div>
        </div>
    `;
    productModal.classList.add('active');
}

function closeModal() {
    productModal.classList.remove('active');
}

// Delivery Checker Logic
function handleCheckAddress() {
    const val = checkAddressInput.value.trim().toLowerCase();
    if (!val) {
        checkResult.innerText = 'Iltimos, uy raqamingizni yoki ko\'chani kiriting';
        checkResult.className = 'check-result error';
        return;
    }

    if (val.includes('6') || val.includes('шест') || val.includes('дом') || val.includes('uy') || val.includes('mkr')) {
        checkResult.innerHTML = '<i class="fa-solid fa-circle-check"></i> A\'lo! Manzilingiz tezkor yetkazib berish hududida (6-mikrorayon).';
        checkResult.className = 'check-result success';
    } else {
        checkResult.innerHTML = '<i class="fa-solid fa-circle-info"></i> Yetkazib berish strictly 6-mikrorayon bo\'ylab amalga oshiriladi.';
        checkResult.className = 'check-result success';
    }
}

// Handle Order Submit via Phone
function handleOrderSubmit() {
    if (cart.length === 0) return;

    const address = addressInput.value.trim();
    if (!address) {
        showToast('6-mikrorayondagi uy/xonadoningizni kiriting', 'error');
        addressInput.focus();
        return;
    }

    const itemsSummary = cart.map(i => `${i.title} x${i.quantity}`).join(', ');
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const confirmMsg = `Sizning buyurtmangiz:\n${itemsSummary}\nJami: ${formatPrice(totalPrice)} so'm\nManzil: 6-mikrorayon, ${address}\n\nBuyurtmani tasdiqlash uchun +998 79 866 06 raqamiga qo'ng'iroq qilinadi.`;
    
    alert(confirmMsg);

    // Trigger phone call
    window.location.href = 'tel:+9987986606';
}

// Toast Notifications
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    const icon = type === 'success' ? 'fa-circle-check text-amber' : 'fa-circle-exclamation';
    toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}
