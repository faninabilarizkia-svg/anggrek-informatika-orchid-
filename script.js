// Mobile menu
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});
document.querySelectorAll('.nav-menu a').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({behavior: 'smooth', block: 'start'});
    });
});

// 🔔 NOTIFICATION (BARU)
const notificationBtn = document.getElementById('notificationBtn');
notificationBtn.addEventListener('click', () => {
    const notifHTML = `
        <div class="notification-overlay" id="notifOverlay">
            <div class="notification-container">
                <h3><i class="fas fa-bell"></i> Notifikasi (2 Baru)</h3>
                <div class="notif-list">
                    <div class="notif-item">
                        <i class="fas fa-gift"></i>
                        <div>
                            <h4>Promo 20% Berlaku!</h4>
                            <p>Diskon untuk pembelian 3 pot atau lebih</p>
                        </div>
                        <span class="notif-time">1 jam lalu</span>
                    </div>
                    <div class="notif-item">
                        <i class="fas fa-truck"></i>
                        <div>
                            <h4>Pesanan #1234 Dikirim</h4>
                            <p>Estimasi sampai 2 hari lagi</p>
                        </div>
                        <span class="notif-time">3 jam lalu</span>
                    </div>
                </div>
                <button id="closeNotif" class="close-notif-btn">Tutup</button>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', notifHTML);
    document.getElementById('closeNotif').addEventListener('click', () => {
        document.getElementById('notifOverlay').remove();
    });
});

// 🔍 SEARCH (FULL)
const searchBtn = document.getElementById('searchBtn');
searchBtn.addEventListener('click', () => {
    const searchHTML = `
        <div class="search-overlay" id="searchOverlay">
            <div class="search-container">
                <input type="text" id="searchInput" placeholder="Cari anggrek favoritmu... 🌸">
                <button id="closeSearch"><i class="fas fa-times"></i></button>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', searchHTML);
    document.getElementById('searchInput').focus();
    document.getElementById('closeSearch').onclick = () => document.getElementById('searchOverlay').remove();
    
    document.getElementById('searchInput').onkeypress = (e) => {
        if (e.key === 'Enter') {
            const query = e.target.value.toLowerCase();
            document.querySelectorAll('.product-card').forEach(card => {
                const name = card.querySelector('h3').textContent.toLowerCase();
                card.style.display = name.includes(query) ? 'block' : 'none';
            });
        }
    };
});

// 🛒 CART (FULL)
const cartBtn = document.getElementById('cartBtn');
let cartItems = [];
cartBtn.addEventListener('click', () => {
    const total = cartItems.reduce((sum, item) => sum + parseInt(item.price), 0);
    const cartHTML = `
        <div class="cart-overlay" id="cartOverlay">
            <div class="cart-container">
                <h3><i class="fas fa-shopping-bag"></i> Keranjang (${cartItems.length})</h3>
                <div class="cart-items">
                    ${cartItems.map((item, index) => `
                        <div class="cart-item">
                            <img src="${item.image}" alt="${item.name}">
                            <div>
                                <h4>${item.name}</h4>
                                <p>${item.price}</p>
                            </div>
                            <button onclick="removeFromCart(${index})">×</button>
                        </div>
                    `).join('')}
                </div>
                ${cartItems.length ? `
                    <div class="cart-total">
                        <strong>Total: ${formatRupiah(total)}</strong>
                    </div>
                    <button class="checkout-btn" onclick="checkout()">Checkout</button>
                ` : '<p style="text-align:center;color:var(--text-light);">Keranjang kosong</p>'}
                <button id="closeCart" class="close-cart-btn">Tutup</button>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', cartHTML);
    document.getElementById('closeCart').onclick = () => document.getElementById('cartOverlay').remove();
});

// Add to cart
document.querySelectorAll('.add-to-cart, .buy-package').forEach((btn, index) => {
    btn.addEventListener('click', function() {
        const productCard = this.closest('.product-card') || this.closest('.blog-card');
        const name = productCard?.querySelector('h3').textContent || 'Paket Spesial';
        const price = productCard?.querySelector('.price').textContent || this.parentElement.querySelector('.blog-price').textContent;
        const image = productCard?.querySelector('img').src || 'https://images.unsplash.com/photo-1587059396493-7370989bc8b9?w=60';
        
        cartItems.push({name, price, image});
        updateCartCount();
        
        // Fly animation
        const rect = this.getBoundingClientRect();
        const cartIcon = document.querySelector('.cart-icon');
        const flyCart = document.createElement('div');
        flyCart.style.cssText = `position:fixed;width:30px;height:30px;background:var(--dusty-rose);border-radius:50%;left:${rect.left+rect.width/2}px;top:${rect.top+rect.height/2}px;z-index:10000;transition:all 0.6s cubic-bezier(0.68,-0.55,0.265,1.55);`;
        flyCart.innerHTML = '<i class="fas fa-check" style="color:white;font-size:12px;line-height:30px;text-align:center;"></i>';
        document.body.appendChild(flyCart);
        
        setTimeout(() => {
            flyCart.style.left = cartIcon.getBoundingClientRect().left + 'px';
            flyCart.style.top = cartIcon.getBoundingClientRect().top + 'px';
            flyCart.style.transform = 'scale(0)';
        }, 100);
        
        setTimeout(() => {
            document.body.removeChild(flyCart);
            this.textContent = 'Ditambahkan!';
            this.style.background = 'var(--gold)';
            setTimeout(() => {
                this.textContent = this.classList.contains('buy-package') ? 'Beli Paket' : '+ Keranjang';
                this.style.background = '';
            }, 1500);
        }, 700);
    });
});

function updateCartCount() {
    document.querySelector('.cart-count').textContent = cartItems.length;
}

function removeFromCart(index) {
    cartItems.splice(index, 1);
    updateCartCount();
    document.getElementById('cartOverlay').remove();
    setTimeout(() => cartBtn.click(), 100);
}

function checkout() {
    alert(`Terima kasih! Total ${cartItems.length} item: Rp ${formatRupiah(cartItems.reduce((sum, item) => sum + parseInt(item.price.replace(/[^\d]/g, '')), 0))}\nAkan diarahkan ke WhatsApp...`);
    window.open('https://wa.me/6281234567890?text=Saya ingin checkout:\n' + cartItems.map(item => `- ${item.name} ${item.price}`).join('\n'), '_blank');
}

function formatRupiah(angka) {
    return 'Rp ' + angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Filters
document.getElementById('categoryFilter').onchange = filterProducts;
document.getElementById('priceFilter').oninput = function() {
    document.getElementById('priceValue').textContent = formatRupiah(this.value);
    filterProducts();
};

function filterProducts() {
    const category = document.getElementById('categoryFilter').value;
    const maxPrice = parseInt(document.getElementById('priceFilter').value);
    
    document.querySelectorAll('.product-card').forEach(card => {
        const cat = card.dataset.category;
        const price = parseInt(card.dataset.price);
        
        if ((category === 'all' || cat === category) && price <= maxPrice) {
            card.style.display = 'block';
            card.style.opacity = '1';
        } else {
            card.style.opacity = '0.5';
            setTimeout(() => { card.style.display = 'none'; }, 300);
        }
    });
}

// Parallax
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.floating-flower');
    if (heroImage) heroImage.style.transform = `translateY(${scrolled * 0.5}px)`;
});