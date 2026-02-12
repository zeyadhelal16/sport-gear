// Language Data
const translations = {
    en: {
        'Home': 'Home',
        'Products': 'Products',
        'About': 'About',
        'Contact': 'Contact',
        'Welcome to SportGear': 'Welcome to SportGear',
        'Premium Sports Clothing & Footwear': 'Premium Sports Clothing & Footwear',
        'Shop Now': 'Shop Now',
        'Our Products': 'Our Products',
        'All Products': 'All Products',
        'Clothing': 'Clothing',
        'Shoes': 'Shoes',
        'Accessories': 'Accessories',
        'About Us': 'About Us',
        'Contact Us': 'Contact Us',
        'At SportGear, we believe that quality sports equipment is essential for athletic performance. Our mission is to provide athletes of all levels with premium clothing and footwear that enhance their performance and style.': 'At SportGear, we believe that quality sports equipment is essential for athletic performance. Our mission is to provide athletes of all levels with premium clothing and footwear that enhance their performance and style.',
        'Name': 'Name',
        'Email': 'Email',
        'Message': 'Message',
        'Send Message': 'Send Message',
        'Shopping Cart': 'Shopping Cart',
        'Total:': 'Total:',
        'Checkout': 'Checkout',
        '© 2024 SportGear. All rights reserved.': '© 2024 SportGear. All rights reserved.',
        'Add to Cart': 'Add to Cart',
        'Remove': 'Remove',
        'Empty cart': 'Your cart is empty'
    },
    ar: {
        'Home': 'الرئيسية',
        'Products': 'المنتجات',
        'About': 'عن',
        'Contact': 'اتصل',
        'Welcome to SportGear': 'مرحبا بكم في SportGear',
        'Premium Sports Clothing & Footwear': 'ملابس وأحذية رياضية فاخرة',
        'Shop Now': 'تسوق الآن',
        'Our Products': 'منتجاتنا',
        'All Products': 'جميع المنتجات',
        'Clothing': 'الملابس',
        'Shoes': 'الأحذية',
        'Accessories': 'الملحقات',
        'About Us': 'عن الشركة',
        'Contact Us': 'اتصل بنا',
        'At SportGear, we believe that quality sports equipment is essential for athletic performance. Our mission is to provide athletes of all levels with premium clothing and footwear that enhance their performance and style.': 'في SportGear، نعتقد أن معدات الرياضة عالية الجودة ضرورية لتحقيق الأداء الرياضي. مهمتنا هي تزويد الرياضيين من جميع المستويات بملابس وأحذية فاخرة تعزز أدائهم وأسلوبهم.',
        'Name': 'الاسم',
        'Email': 'البريد الإلكتروني',
        'Message': 'الرسالة',
        'Send Message': 'إرسال الرسالة',
        'Shopping Cart': 'سلة التسوق',
        'Total:': 'الإجمالي:',
        'Checkout': 'الدفع',
        '© 2024 SportGear. All rights reserved.': '© 2024 SportGear. جميع الحقوق محفوظة.',
        'Add to Cart': 'أضف إلى السلة',
        'Remove': 'إزالة',
        'Empty cart': 'سلتك فارغة'
    }
};

// Products Data
const products = [
    {
        id: '1',
        name: 'Pro Performance T-Shirt',
        category: 'clothing',
        price: 49.99,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
        description: 'Breathable and comfortable sports t-shirt'
    },
    {
        id: 2,
        name: 'Premium Running Shoes',
        category: 'shoes',
        price: 129.99,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
        description: 'Professional running shoes with cushioning'
    },
    {
        id: 3,
        name: 'Basketball Sneakers',
        category: 'shoes',
        price: 139.99,
        image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400&h=400&fit=crop',
        description: 'High-top basketball shoes for court play'
    },
    {
        id: 4,
        name: 'Sports Backpack',
        category: 'accessories',
        price: 89.99,
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
        description: 'Durable backpack with hydration pocket'
    },
    {
        id: 5,
        name: 'Sports Watch',
        category: 'accessories',
        price: 199.99,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
        description: 'Smart sports watch with fitness tracking'
    },
    {
        id: 6,
        name: 'Training Shoes',
        category: 'shoes',
        price: 109.99,
        image: 'photo/Training Shoes.jpg',
        description: 'Versatile training and gym shoes'
    },
    {
        id: 7,
        name: 'Running Shorts',
        category: 'clothing',
        price: 39.99,
        image: 'photo/Running Shorts.jpg',
        description: 'Lightweight and moisture-wicking shorts'
    },
    {
        id: 8,
        name: 'Wireless Earbuds',
        category: 'accessories',
        price: 99.99,
        image: 'photo/Wireless Earbuds.jpg',
        description: 'Water-resistant sports earbuds'
    },
];

// Global State
let currentLanguage = 'en';
let cart = [];
let currentFilter = 'all';

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLanguage();
    renderProducts();
    setupEventListeners();
    loadCart();
});

// Theme Management
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        updateThemeToggle();
    }
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeToggle();
}

function updateThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const isDark = document.body.classList.contains('dark-mode');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
}

// Language Management
function initLanguage() {
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage) {
        currentLanguage = savedLanguage;
    }
    document.getElementById('languageSelect').value = currentLanguage;
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
    updateAllTranslations();
}

function changeLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    updateAllTranslations();
}

function updateAllTranslations() {
    // Update elements with data attributes
    document.querySelectorAll('[data-en]').forEach(element => {
        const enText = element.getAttribute('data-en');
        const arText = element.getAttribute('data-ar');
        element.textContent = currentLanguage === 'en' ? enText : arText;
    });

    // Update placeholders
    document.querySelectorAll('[data-en-placeholder]').forEach(element => {
        const enPlaceholder = element.getAttribute('data-en-placeholder');
        const arPlaceholder = element.getAttribute('data-ar-placeholder');
        element.placeholder = currentLanguage === 'en' ? enPlaceholder : arPlaceholder;
    });

    // Re-render cart items
    updateCartUI();
}

// Products Management (local + API)
async function renderProducts(filter = 'all') {
    const productsGrid = document.getElementById('productsGrid');
    const loadingText = currentLanguage === 'en' ? 'Loading products...' : 'جارٍ تحميل المنتجات...';
    productsGrid.innerHTML = `<p>${loadingText}</p>`;

    let productsSource = products;

    try {
        const response = await fetch('http://localhost:5000/items', {
            headers: { 'Accept-Language': currentLanguage }
        });
        if (!response.ok) {
            throw new Error('Failed to load products');
        }

        const productsFromDB = await response.json();
        if (Array.isArray(productsFromDB)) {
            products.length = 0;
            products.push(...productsFromDB);
            productsSource = products;
        }
    } catch (err) {
        // Fallback to local products if API fails
        productsSource = products;
    }

    productsGrid.innerHTML = '';

    const filteredProducts = filter === 'all'
        ? productsSource
        : productsSource.filter(p => p.category === filter);

    filteredProducts.forEach(product => {
        const stockValue = Number(product.stock);
        const isOut = Number.isFinite(stockValue) && stockValue <= 0;
        const priceValue = Number(product.price);
        const priceText = Number.isFinite(priceValue) ? priceValue.toFixed(2) : (product.price ?? '');
        const description = product.description ? product.description : '';
        const categoryText = product.category || (filter !== 'all' ? filter : '');
        const categoryHtml = categoryText ? `<span class="product-category">${categoryText}</span>` : '';
        const imageSrc = product.image ? encodeURI(product.image) : '';
        const imageStyle = isOut ? 'filter: grayscale(1);' : '';
        const imageHtml = imageSrc
            ? `<img src="${imageSrc}" alt="${product.name}" class="product-image" style="${imageStyle}">`
            : `<div class="product-image image-placeholder"></div>`;
        const buttonEn = isOut ? 'Out of Stock' : 'Add to Cart';
        const buttonAr = isOut ? 'انتهي من المخزن' : 'اضف الي السله';
        const idLiteral = String(product.id).replace(/\\/g, '\\\\').replace(/'/g, "\\'");

        const productCard = document.createElement('div');
        productCard.className = `product-card ${isOut ? 'sold-out' : ''}`;
        productCard.innerHTML = `
            ${imageHtml}
            <div class="product-info">
                ${categoryHtml}
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${description}</p>
                <div class="product-footer">
                    <span class="product-price">$${priceText}</span>
                    <button class="add-to-cart-btn" data-en="${buttonEn}" data-ar="${buttonAr}"
                        ${isOut ? 'disabled' : ''} 
                        onclick="addToCart('${idLiteral}')">
                        ${currentLanguage === 'en' ? buttonEn : buttonAr}
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Cart Management
function addToCart(productId) {
    const normalizedId = String(productId);
    const product = products.find(p => String(p.id) === normalizedId);
    const existingItem = cart.find(item => String(item.id) === normalizedId);

    if (!product) {
        return;
    }

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            id: normalizedId,
            quantity: 1
        });
    }

    saveCart();
    updateCartUI();

    // Keep cart closed; user opens it via the cart icon
}

async function handleOrder(productId) {
    try {
        const response = await fetch("http://localhost:5000/order", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept-Language": currentLanguage
            },
            body: JSON.stringify({
                productId: productId,
                quantity: 1
            })
        });

        const data = await response.json();

        if (response.ok) {
            alert(currentLanguage === 'en' ? "Order placed! ✅" : "تم طلب المنتج بنجاح! ✅");
            renderProducts(currentFilter); // إعادة تحميل المنتجات عشان نحدث الـ Stock في الصفحة
        } else {
            alert(data.message); // هيظهر "المنتج خلص" لو الـ stock 0
        }
    } catch (err) {
        const message = currentLanguage === 'en' ? 'Server Error!' : 'خطأ في السيرفر!';
        alert(message);
    }
}

function removeFromCart(productId) {
    const normalizedId = String(productId);
    cart = cart.filter(item => String(item.id) !== normalizedId);
    saveCart();
    updateCartUI();
}

// دوال زيادة ونقص الكمية
function increaseQuantity(productId) {
    const normalizedId = String(productId);
    const item = cart.find(i => String(i.id) === normalizedId);
    if (item) {
        item.quantity++;
        saveCart();
        updateCartUI();
    }
}

function decreaseQuantity(productId) {
    const normalizedId = String(productId);
    const item = cart.find(i => String(i.id) === normalizedId);
    if (item) {
        item.quantity--;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    if (cart.length === 0) {
        const emptyMessage = currentLanguage === 'en' ? 'Your cart is empty' : 'سلتك فارغة';
        cartItems.innerHTML = `<p style="text-align: center; padding: 2rem; color: var(--text-secondary);">${emptyMessage}</p>`;
    } else {
                cartItems.innerHTML = cart.map(item => {
            const priceValue = Number(item.price);
            const priceText = Number.isFinite(priceValue) ? priceValue.toFixed(2) : item.price;
            const idLiteral = String(item.id).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
            return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${priceText}</div>
                    <div class="quantity-controls">
                        <button onclick="decreaseQuantity('${idLiteral}')">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="increaseQuantity('${idLiteral}')">+</button>
                    </div>
                </div>
                <button class="remove-item-btn" onclick="removeFromCart('${idLiteral}')" data-en="Remove" data-ar="حذف">
                    ${currentLanguage === 'en' ? 'Remove' : 'حذف'}
                </button>
            </div>
        `;
        }).join('');
    }

        const total = cart.reduce((sum, item) => {
        const priceValue = Number(item.price);
        if (!Number.isFinite(priceValue)) {
            return sum;
        }
        return sum + (priceValue * item.quantity);
    }, 0);
    cartTotal.textContent = `$${total.toFixed(2)}`;
}

function saveCart() {
    localStorage.setItem('sportgear_cart', JSON.stringify(cart));
}

function loadCart() {
    const savedCart = localStorage.getItem('sportgear_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
}

function showCartNotification() {
    const message = currentLanguage === 'en' ? 'Added to cart!' : 'تم الإضافة إلى السلة!';
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: var(--primary-color);
        color: white;
        padding: 1rem;
        border-radius: 8px;
        z-index: 999;
        animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 2000);
}

// Event Listeners Setup
function setupEventListeners() {
    // Theme Toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);

    // Language Select
    document.getElementById('languageSelect').addEventListener('change', (e) => {
        changeLanguage(e.target.value);
    });

    // Cart Icon
    document.getElementById('cartIcon').addEventListener('click', () => {
        document.getElementById('cartModal').classList.add('active');
    });

    // Close Cart
    document.getElementById('closeCart').addEventListener('click', () => {
        document.getElementById('cartModal').classList.remove('active');
    });

    // Cart Modal Click Outside
    document.getElementById('cartModal').addEventListener('click', (e) => {
        if (e.target.id === 'cartModal') {
            document.getElementById('cartModal').classList.remove('active');
        }
    });

    // Category Filter
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.dataset.filter;
            renderProducts(currentFilter);
        });
    });

    // CTA Button
    document.querySelector('.cta-button').addEventListener('click', () => {
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    });

    // Contact Form
    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const message = currentLanguage === 'en' ? 'Message sent successfully!' : 'تم إرسال الرسالة بنجاح!';
        alert(message);
        e.target.reset();
    });

        // Checkout Button
    const checkoutBtn = document.querySelector('.checkout-btn');
    checkoutBtn.addEventListener('click', async () => {
        if (cart.length === 0) {
            const emptyMessage = currentLanguage === 'en'
                ? 'Your cart is empty'
                : 'سلتك فارغة';
            alert(emptyMessage);
            return;
        }

        checkoutBtn.disabled = true;

        const processedIds = new Set();
        let errorMessage = '';

        for (const item of cart) {
            const productIdValue = Number(item.id);
            const productId = Number.isFinite(productIdValue) ? productIdValue : item.id;

            try {
                const response = await fetch('http://localhost:5000/order', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept-Language': currentLanguage
                    },
                    body: JSON.stringify({
                        productId: productId,
                        quantity: item.quantity
                    })
                });

                const data = await response.json().catch(() => ({}));

                if (!response.ok) {
                    errorMessage = data.message || (currentLanguage === 'en' ? 'Order failed' : 'فشل الطلب');
                    break;
                }

                processedIds.add(String(item.id));
            } catch (err) {
                errorMessage = currentLanguage === 'en' ? 'Server Error!' : 'خطأ في السيرفر!';
                break;
            }
        }

        if (errorMessage) {
            if (processedIds.size > 0) {
                cart = cart.filter(item => !processedIds.has(String(item.id)));
                saveCart();
                updateCartUI();
            }

            alert(errorMessage);
            renderProducts(currentFilter);
            checkoutBtn.disabled = false;
            return;
        }

        const message = currentLanguage === 'en'
            ? 'Thank you for your purchase!'
            : 'شكرا لشرائك!';
        alert(message);
        cart = [];
        saveCart();
        updateCartUI();
        document.getElementById('cartModal').classList.remove('active');
        renderProducts(currentFilter);
        checkoutBtn.disabled = false;
    });
}

// Add CSS animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);
