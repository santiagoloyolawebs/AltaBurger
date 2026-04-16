// BASE DE DATOS COMPLETA - ALTA BURGER (TODOS LOS PRODUCTOS)
const menuData = [
    {
        category: "Burgers",
        items: [
            { id: 1, name: "1/4 De Libra", price: 255, img: "", desc: "1 carne de 100 grs, Cheddar, Panceta, Cebolla, Salsa de la casa." },
            { id: 2, name: "Doble 1/4 De Libra", price: 325, img: "", desc: "2 carnes de 100 grs, Cheddar, Panceta, Pepinillo, Cebolla, Salsa de la casa." },
            { id: 3, name: "Especial", price: 335, img: "", desc: "2 carnes de 100 grs, Cheddar, Panceta, Huevo, Lechuga, Tomate, Cebolla, Salsa de la casa." },
            { id: 4, name: "De La Casa", price: 355, img: "", desc: "2 carnes de 100 grs, Cheddar, Dambo, Panceta, Cebolla, Pepinillos, Salsa de la casa." },
            { id: 5, name: "Alta Krispy", price: 395, img: "", desc: "2 carnes de 100 grs, Cheddar, Queso Emmenthal, Panceta, Cebolla crispy, Salsa de la casa." },
            { id: 6, name: "Alta Chicken", price: 385, img: "", desc: "2 medallones de pollo 100 grs, Cheddar, Panceta, Huevo, Lechuga, Tomate, Mostaza, Cebolla, Salsa de la casa." },
            { id: 7, name: "Oklahoma", price: 405, img: "", desc: "Pan de papa, 2 carnes de 100 grs, Doble cheddar, Cebolla smash, Salsa de la casa." },
            { id: 8, name: "Criolla", price: 385, img: "", desc: "Pan de papa, 2 carnes de 100 grs, Criolla, Queso parrillero, Salsa de la casa." },
            { id: 9, name: "Alta Veggie", price: 305, img: "", desc: "Burger de lentejas, remolacha o calabaza, Cebolla, Lechuga, Tomate, Huevo, Pepinillos, Salsa de la casa." },
            { id: 10, name: "Super Cheese", price: 375, img: "", desc: "3 carnes de 100 grs, Cheddar, Dambo, Panceta, Cebolla, Salsa de la casa." },
            { id: 11, name: "Alta BBQ X3", price: 405, img: "", desc: "3 carnes de 100 grs, Cheddar, Panceta, Salsa BBQ, Salsa de la casa, Cebolla, Papas pay." },
            { id: 12, name: "Alta BBQ X4", price: 465, img: "", desc: "4 carnes de 100 grs, Cheddar, Panceta, Huevo, Salsa barbacoa, Salsa de la casa, Cebolla, Papas pay." },
            { id: 13, name: "Suculenta", price: 865, img: "", desc: "10 carnes de 100 grs, Cheddar, Dambo, Panceta, Cebolla, Salsa de la casa." }
        ]
    },
    {
        category: "Extras en Burgers",
        items: [
            { id: 14, name: "Extra Dambo", price: 25, img: "", desc: "Adicional de queso Dambo." },
            { id: 15, name: "Extra Cheddar", price: 25, img: "", desc: "Adicional de queso Cheddar." },
            { id: 16, name: "Extra Emmenthal", price: 25, img: "", desc: "Adicional de queso Emmenthal." },
            { id: 17, name: "Extra Huevo", price: 25, img: "", desc: "Adicional de Huevo." },
            { id: 18, name: "Extra Carne", price: 95, img: "", desc: "Medallón de carne adicional." }
        ]
    },
    {
        category: "Extras y Fritas",
        items: [
            { id: 19, name: "Fritas", price: 125, img: "", desc: "Porción de papas fritas clásicas." },
            { id: 20, name: "Fritas + Cheddar", price: 155, img: "", desc: "Papas fritas con queso cheddar." },
            { id: 21, name: "Fritas + Cheddar + Panceta", price: 195, img: "", desc: "Papas fritas con cheddar y panceta crocante." },
            { id: 22, name: "Boniatos", price: 225, img: "", desc: "Porción de boniatos fritos." }
        ]
    },
    {
        category: "Bebidas",
        items: [
            { id: 23, name: "Lata", price: 80, img: "", desc: "Gaseosa en lata." },
            { id: 24, name: "Monster", price: 130, img: "", desc: "Bebida energizante Monster." },
            { id: 25, name: "Monster Exclusivas", price: 180, img: "", desc: "Sabores exclusivos de Monster." },
            { id: 26, name: "Jack Daniel’s", price: 150, img: "", desc: "Bebida con Jack Daniel’s." },
            { id: 27, name: "Corona", price: 150, img: "", desc: "Cerveza Corona." },
            { id: 28, name: "Coca 1.5L", price: 195, img: "", desc: "Gaseosa Coca-Cola de 1.5 litros." }
        ]
    },
    {
        category: "Postres",
        items: [
            { id: 29, name: "Postres", price: 180, img: "", desc: "Variedad de postres clásicos." },
            { id: 30, name: "Porción de torta", price: 210, img: "", desc: "Exquisita porción de torta." },
            { id: 31, name: "Franui", price: 295, img: "", desc: "Frambuesas bañadas en chocolate Franui." }
        ]
    }
];

// ESTADO DE LA APLICACIÓN Y DOM
let cart = [];
const productMap = new Map();
menuData.forEach(cat => cat.items.forEach(item => productMap.set(item.id, item)));

const domElements = {
    categoryNav: document.getElementById('category-nav'),
    menuContainer: document.getElementById('menu-container'),
    sidebar: document.getElementById('cart-sidebar'),
    overlay: document.getElementById('cart-overlay'),
    body: document.body,
    cartItemsContainer: document.getElementById('cart-items'),
    cartCount: document.getElementById('cart-count'),
    totalPriceEl: document.getElementById('total-price'),
    deliveryMethod: document.getElementById('delivery-method'),
    deliveryAddress: document.getElementById('delivery-address'),
    deliveryWarning: document.getElementById('delivery-warning'), 
    addressError: document.getElementById('address-error'),
    paymentMethod: document.getElementById('payment-method'),
    toastContainer: document.getElementById('toast-container'),
    backToTopBtn: document.getElementById('back-to-top'),
    menuAnchor: document.getElementById('menu-anchor')
};

// 1. RENDERIZAR MENÚ Y NAVEGACIÓN CON ANIMACIONES
function renderMenu() {
    let menuHTML = '';
    let navHTML = '';

    menuData.forEach((category, index) => {
        const sectionId = `cat-${index}`;
        navHTML += `<button class="cat-btn" onclick="scrollToSection('${sectionId}')">${category.category}</button>`;

        let gridHTML = `
            <div id="${sectionId}" class="category-section">
                <h2 class="category-title reveal">${category.category}</h2>
                <div class="product-grid">
        `;
        
        gridHTML += category.items.map(item => {
            const finalImgPath = item.img ? `assets/${item.img}` : 'assets/altaburger.jpeg';
            return `
                <div class="card reveal">
                    <img src="${finalImgPath}" onerror="this.src='assets/altaburger.jpeg'" loading="lazy" alt="${item.name}">
                    <h3>${item.name}</h3>
                    <p>${item.desc}</p>
                    <div class="card-bottom">
                        <span class="price">$${item.price.toLocaleString('es-AR')}</span>
                        <button class="add-btn" onclick="addToCart(${item.id}, '${item.name.replace(/'/g, "\\'")}')">AGREGAR</button>
                    </div>
                </div>
            `;
        }).join('');

        gridHTML += `</div></div>`;
        menuHTML += gridHTML;
    });

    domElements.categoryNav.innerHTML = navHTML;
    domElements.menuContainer.innerHTML = menuHTML;
    
    // Iniciar observador de animaciones (Scroll Reveal)
    initReveal();
}

// 2. OBSERVADOR DE SCROLL PARA ANIMACIONES (REVEAL)
function initReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// 3. FUNCIONES DE SCROLL
function scrollToSection(id) {
    const section = document.getElementById(id);
    if (section) {
        const headerOffset = window.innerWidth > 768 ? 90 : 120; 
        const y = section.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
    }
}

function scrollToMenu() {
    if (domElements.menuAnchor) {
        const y = domElements.menuAnchor.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: y, behavior: 'smooth' });
    }
}

window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
        domElements.backToTopBtn.classList.add('show');
    } else {
        domElements.backToTopBtn.classList.remove('show');
    }
});

// 4. LÓGICA COMPLETA DEL CARRITO
function toggleCart() {
    domElements.sidebar.classList.toggle('open');
    domElements.overlay.classList.toggle('show');
    domElements.body.style.overflow = domElements.sidebar.classList.contains('open') ? 'hidden' : ''; 
}

function addToCart(id, name) {
    const product = productMap.get(id);
    if (!product) return;

    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    
    updateCartUI();
    showToast(name);
}

// 5. NOTIFICACIONES FLOTANTES (TOAST)
function showToast(productName) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fas fa-check-circle"></i> <span><b>${productName}</b> al pedido</span>`;
    
    domElements.toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// 6. ACTUALIZAR UI DEL CARRITO
function updateQty(id, change) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.qty += change;
        if (item.qty <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
        updateCartUI();
    }
}

function updateCartUI() {
    if (cart.length === 0) {
        domElements.cartItemsContainer.innerHTML = '<p class="empty-cart">El carrito está vacío :(</p>';
        domElements.cartCount.innerText = 0;
        domElements.totalPriceEl.innerText = '$0';
        return;
    }

    let total = 0;
    let count = 0;

    const cartHTML = cart.map(item => {
        total += item.price * item.qty;
        count += item.qty;
        
        return `
            <div class="cart-item">
                <div class="item-info">
                    <h4>${item.name}</h4>
                    <span>$${(item.price * item.qty).toLocaleString('es-AR')}</span>
                </div>
                <div class="item-controls">
                    <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                </div>
            </div>
        `;
    }).join('');

    domElements.cartItemsContainer.innerHTML = cartHTML;
    domElements.cartCount.innerText = count;
    domElements.totalPriceEl.innerText = `$${total.toLocaleString('es-AR')}`;
}

// 7. EVENTOS DEL FORMULARIO DE ENVÍO
domElements.deliveryMethod.addEventListener('change', (e) => {
    domElements.deliveryAddress.classList.remove('error');
    domElements.addressError.classList.add('hidden');

    if (e.target.value === 'Envío a domicilio') {
        domElements.deliveryAddress.classList.remove('hidden');
        domElements.deliveryWarning.classList.remove('hidden'); 
    } else {
        domElements.deliveryAddress.classList.add('hidden');
        domElements.deliveryWarning.classList.add('hidden'); 
        domElements.deliveryAddress.value = ''; 
    }
});

domElements.deliveryAddress.addEventListener('input', () => {
    domElements.deliveryAddress.classList.remove('error');
    domElements.addressError.classList.add('hidden');
});

// 8. GENERAR EL MENSAJE DE WHATSAPP
function sendOrder() {
    if (cart.length === 0) {
        alert("¡Agregá algo al carrito primero!"); 
        return;
    }

    const delivery = domElements.deliveryMethod.value;
    const payment = domElements.paymentMethod.value;
    const address = domElements.deliveryAddress.value.trim(); 
    
    if (delivery === 'Envío a domicilio' && address === '') {
        domElements.deliveryAddress.classList.add('error');
        domElements.addressError.classList.remove('hidden');
        domElements.deliveryAddress.focus(); 
        return;
    }

    let total = 0;
    let orderDetails = cart.map(item => {
        total += item.price * item.qty;
        return `🔸 ${item.qty}x ${item.name} ($${item.price.toLocaleString('es-AR')} c/u)`;
    }).join('\n');

    let text = `🍔 *NUEVO PEDIDO - ALTABURGER* 🍔\n\n`;
    text += `*Detalle del pedido:*\n${orderDetails}\n\n`;
    text += `💳 *Método de pago:* ${payment}\n`;
    text += `🛵 *Entrega:* ${delivery}\n`;
    
    if (delivery === 'Envío a domicilio') {
        text += `📍 *Dirección:* ${address}\n`;
    }
    
    text += `\n💰 *TOTAL A ABONAR: $${total.toLocaleString('es-AR')}*\n\n`;
    text += `¡Muchas gracias! 🍔`;

    // ACÁ VA EL NÚMERO DE WHATSAPP AL QUE LLEGAN LOS PEDIDOS
    const phone = "541122454518"; 
    const url = `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(text)}`;
    
    window.open(url, '_blank');
}

// INICIALIZAR LA APLICACIÓN AL CARGAR
renderMenu();