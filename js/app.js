// Global Toast Notification System
function showToast(message, type = "info", duration = 3000) {
    let container = document.getElementById("toast-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "toast-container";
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span class="toast-message">${message}</span>`;

    container.appendChild(toast);

    // Trigger animation
    setTimeout(() => toast.classList.add("show"), 10);

    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 300); // Wait for transition
    }, duration);
}

// Global Product Card Renderer
function renderProductCard(product) {
    if (!product) return '';
    const isWishlisted = typeof Wishlist !== 'undefined' && Wishlist.has(product.id);
    const badgeHTML = product.badge ? `<span class="product-badge">${product.badge}</span>` : '';
    const mainImage = product.images[0] || '';
    const hoverImage = product.images[1] || mainImage;

    let priceHTML = `<span class="current-price">${formatPrice(product.price)}</span>`;
    if (product.originalPrice) {
        const savings = Math.round((1 - product.price / product.originalPrice) * 100);
        priceHTML += ` 
            <span class="original-price">${formatPrice(product.originalPrice)}</span>
            <span class="savings-pill">Save ${savings}%</span>
        `;
    }

    return `
        <div class="product-card">
            <div class="product-image-container">
                ${badgeHTML}
                <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" data-wl-id="${product.id}" onclick="handleWishlistToggle(${product.id}, this)">
                    ♥
                </button>
                <a href="product.html?id=${product.id}">
                    <img src="${mainImage}" class="product-image main" alt="${product.name}" loading="lazy">
                    <img src="${hoverImage}" class="product-image hover" alt="${product.name} alternate" loading="lazy">
                </a>
                <div class="quick-add-overlay" onclick="event.preventDefault(); Cart.addItem(${product.id}, 1, ${product.sizes ? `'${product.sizes[0]}'` : 'null'}, ${product.colors ? `'${product.colors[0]}'` : 'null'})">
                    <span>Quick Add</span>
                </div>
            </div>
            <div class="product-info">
                <span class="product-brand">${product.brand}</span>
                <a href="product.html?id=${product.id}" class="product-name">${product.name}</a>
                <div class="product-rating">
                    ${getStarHTML(product.rating)}
                    <span class="review-count">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    ${priceHTML}
                </div>
            </div>
        </div>
    `;
}

// Global Wishlist Toggle Handler for UI bindings
window.handleWishlistToggle = function (id, btnElement) {
    if (typeof Wishlist !== 'undefined') {
        const added = Wishlist.toggle(id);
        if (added) {
            btnElement.classList.add('active');
        } else {
            btnElement.classList.remove('active');
        }
    }
}

// 1. Cart Module
var Cart = (function () {
    const STORAGE_KEY = "luxe_cart_v2";
    let items = [];

    function _save() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        _updateBadges();
        _animateIcon();
    }

    function _load() {
        try {
            items = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch (e) {
            items = [];
        }
    }

    function _updateBadges() {
        const count = getCount();
        document.querySelectorAll('.cart-count').forEach(badge => {
            badge.textContent = count;
            badge.style.display = count > 0 ? "flex" : "none";
        });
    }

    function _animateIcon() {
        document.querySelectorAll('.nav-cart').forEach(icon => {
            icon.classList.remove('bounce');
            void icon.offsetWidth; // trigger reflow
            icon.classList.add('bounce');
        });
    }

    function addItem(productId, qty = 1, size = null, color = null) {
        const product = getProductById(productId);
        if (!product) return;

        const key = `${productId}_${size || 'none'}_${color || 'none'}`;
        const existing = items.find(i => i.key === key);

        if (existing) {
            existing.qty += qty;
        } else {
            items.push({
                key,
                productId,
                qty,
                size,
                color,
                addedAt: Date.now()
            });
        }
        _save();
        showToast("Added to cart", "success");
    }

    function removeItem(key) {
        items = items.filter(i => i.key !== key);
        _save();
    }

    function updateQty(key, newQty) {
        const item = items.find(i => i.key === key);
        if (item) {
            if (newQty < 1) {
                removeItem(key);
            } else {
                item.qty = newQty;
                _save();
            }
        }
    }

    function clear() {
        items = [];
        _save();
    }

    function getCount() {
        return items.reduce((sum, item) => sum + item.qty, 0);
    }

    function getSubtotal() {
        return items.reduce((sum, item) => {
            const product = getProductById(item.productId);
            return sum + ((product ? product.price : 0) * item.qty);
        }, 0);
    }

    function getTax() {
        return getSubtotal() * STORE.taxRate;
    }

    function getShipping() {
        const sub = getSubtotal();
        if (sub === 0 || sub >= STORE.freeShippingThreshold) return 0;
        return 12; // Flat rate fallback
    }

    function getTotal() {
        return getSubtotal() + getTax() + getShipping();
    }

    function getEnrichedItems() {
        return items.map(item => {
            const product = getProductById(item.productId);
            return { ...item, product };
        }).filter(item => item.product); // Filter out dead products
    }

    function init() {
        _load();
        _updateBadges();
    }

    return {
        addItem, removeItem, updateQty, clear,
        getCount, getSubtotal, getTax, getShipping, getTotal,
        getEnrichedItems, init,
        getItemsRaw: () => items // for checkout step 3 purely
    };
})();

// 2. Wishlist Module
var Wishlist = (function () {
    const STORAGE_KEY = "luxe_wishlist_v2";
    let itemIds = [];

    function _save() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(itemIds));
        _updateBadges();
    }

    function _load() {
        try {
            itemIds = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch (e) {
            itemIds = [];
        }
    }

    function _updateBadges() {
        const count = getCount();
        document.querySelectorAll('.wishlist-count').forEach(badge => {
            badge.textContent = count;
            badge.style.display = count > 0 ? "flex" : "none";
        });

        // Sync heart buttons on the page
        document.querySelectorAll('[data-wl-id]').forEach(btn => {
            const id = parseInt(btn.getAttribute('data-wl-id'));
            if (has(id)) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    function toggle(productId) {
        const id = parseInt(productId);
        const index = itemIds.indexOf(id);
        let added = false;

        if (index > -1) {
            itemIds.splice(index, 1);
            showToast("Removed from Wishlist", "info");
        } else {
            itemIds.push(id);
            added = true;
            showToast("Saved to Wishlist", "success");
        }
        _save();
        return added;
    }

    function has(productId) {
        return itemIds.includes(parseInt(productId));
    }

    function getAll() {
        return itemIds.map(id => getProductById(id)).filter(p => p !== null);
    }

    function getCount() {
        return itemIds.length;
    }

    function init() {
        _load();
        _updateBadges();
    }

    return {
        toggle, has, getAll, getCount, init,
        _updateBadges
    };
})();

// 3. Auth Module
var Auth = (function () {
    const STORAGE_KEY = "luxe_user_v2";
    let currentUser = null;

    function _load() {
        try {
            currentUser = JSON.parse(localStorage.getItem(STORAGE_KEY)) || null;
        } catch (e) {
            currentUser = null;
        }
    }

    function _save() {
        if (currentUser) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(currentUser));
        } else {
            localStorage.removeItem(STORAGE_KEY);
        }
    }

    // Auto-generate some sample orders for new users
    function _generateSampleOrders() {
        const statuses = ["Delivered", "Shipped", "Processing"];
        const orders = [];
        for (let i = 0; i < 3; i++) {
            const p = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
            orders.push({
                id: "LX" + Math.floor(100000 + Math.random() * 900000),
                date: new Date(Date.now() - (Math.random() * 10000000000)).toLocaleDateString(),
                status: statuses[i],
                items: [{ name: p.name, qty: 1, price: p.price, image: p.images[0] }],
                total: p.price + 12
            });
        }
        return orders.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    function register(name, email, password) {
        if (!name || !email || !password || password.length < 6) return null;

        currentUser = {
            name,
            email,
            password, // MOCK ONLY
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=C9A96E&color=080808`,
            orders: _generateSampleOrders(),
            joinedAt: Date.now()
        };
        _save();
        return currentUser;
    }

    function login(email, password) {
        // Mock authentication - just checking if anything is stored and password length
        if (password.length >= 6) {
            _load();
            if (currentUser && currentUser.email === email) {
                return currentUser;
            }
            // Fallback if no user exists but password format is ok (for demo purposes)
            return register("Demo User", email, password);
        }
        return null;
    }

    function logout() {
        currentUser = null;
        _save();
        window.location.href = "index.html";
    }

    function getUser() {
        if (!currentUser) _load();
        return currentUser;
    }

    function isLoggedIn() {
        return getUser() !== null;
    }

    function updateUser(updates) {
        if (currentUser) {
            currentUser = { ...currentUser, ...updates };
            // Update avatar if name changed
            if (updates.name) {
                currentUser.avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(currentUser.name)}&background=C9A96E&color=080808`;
            }
            _save();
            updateNavUI();
        }
    }

    function updateNavUI() {
        const user = getUser();
        document.querySelectorAll('.nav-auth-link').forEach(el => el.style.display = user ? 'none' : 'flex');
        document.querySelectorAll('.nav-user-menu').forEach(el => {
            el.style.display = user ? 'flex' : 'none';
            if (user) {
                const img = el.querySelector('img');
                const nameSpan = el.querySelector('.user-first-name');
                if (img) img.src = user.avatar;
                if (nameSpan) nameSpan.textContent = user.name.split(' ')[0];
            }
        });
    }

    // Init run immediately
    _load();

    return {
        register, login, logout, getUser, isLoggedIn, updateUser, updateNavUI
    };
})();

// UI Initialization Helpers
function initHeader() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Add solid background on scroll
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Hide on scroll down, show on scroll up
        if (currentScroll > lastScroll && currentScroll > 200) {
            header.style.transform = `translateY(-100%)`;
        } else {
            header.style.transform = `translateY(0)`;
        }
        lastScroll = currentScroll;
    }, { passive: true });
}

function initMobileNav() {
    const hamburger = document.querySelector('.hamburger');
    const mobileNav = document.querySelector('.mobile-slide-nav');
    const overlay = document.querySelector('.nav-overlay');

    if (!hamburger || !mobileNav || !overlay) return;

    function toggleNav() {
        hamburger.classList.toggle('active');
        mobileNav.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    }

    hamburger.addEventListener('click', toggleNav);
    overlay.addEventListener('click', toggleNav);
}

function initReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { rootMargin: "0px 0px -50px 0px" });

    elements.forEach(el => observer.observe(el));
}

// Global DOM Ready
document.addEventListener("DOMContentLoaded", () => {
    Cart.init();
    Wishlist.init();
    Auth.updateNavUI();

    initHeader();
    initMobileNav();
    initReveal();

    // Also try to run page-specific scripts if they exist as functions
    if (typeof pageInit === 'function') {
        pageInit();
    }
});
