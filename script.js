const MENU = {
    pizzas: [
        { id: 'm1', name: 'Muzarella', price: 5000, desc: 'Salsa de tomate, abundante muzarella y aceitunas.', img: 'pizza_margherita.png' },
        { id: 'm2', name: 'Doble muzarella', price: 7000, desc: 'Doble porción de muzarella fundida sobre salsa de tomate.', img: 'uploads/mu.png' },
        { id: 'm3', name: 'Calabresa', price: 7000, desc: 'Salsa de tomate, muzarella, calabresa y cebolla.', img: 'pizza_calabresa.png' },
        { id: 'm4', name: 'Fugazzeta', price: 6000, desc: 'Muzarella, cebolla dorada y un toque de orégano.', img: 'uploads/554y.png' },
        { id: 'm5', name: 'Atún', price: 8000, desc: 'Atún desmenuzado sobre muzarella, cebolla y aceitunas.', img: 'uploads/at.png' },
        { id: 'm6', name: 'Salchipizza', price: 7000, desc: 'Salchichas, muzarella y salsa de tomate.', img: 'uploads/sal.png' },
        { id: 'm7', name: 'Napolitana', price: 7000, desc: 'Rodajas de tomate fresco sobre muzarella, ajo y orégano.', img: 'pizza_napolitana.png' },
        { id: 'm10', name: 'Portuguesa', price: 8000, desc: 'Jamón, huevo, cebolla, morrón y aceitunas.', img: 'pizza_portuguesa.png' },
        { id: 'e1', name: 'Especial', price: 6000, desc: 'Fetas de jamón cocido sobre muzarella, cebolla, morrón y aceitunas.', img: 'pizza_especial.png' },
        { id: 'e2', name: '4 quesos', price: 8000, desc: 'Muzarella, provolone, parmesano y queso azul.', img: 'pizza_quatro_queijos.png' },
    ],
    bebidas: [
        { id: 'b1', group: 'Sin alcohol', price: 5593, name: 'Gaseosa Coca Cola Sin Azúcar (Zero) 2.25 lts', desc: 'Gaseosa Coca Cola sin azúcar.', img: 'bebidas-productos/coca-zero-225.png' },
        { id: 'b2', group: 'Sin alcohol', price: 5593, name: 'Gaseosa Coca Cola 2.25 lts', desc: 'Gaseosa Coca Cola.', img: 'bebidas-productos/coca-225.png' },
        { id: 'b3', group: 'Sin alcohol', price: 3249, name: 'Energizante Speed 473 ml', desc: 'Energizante Speed en lata.', img: 'bebidas-productos/speed-473.png' },
        { id: 'b4', group: 'Sin alcohol', price: 4483, name: 'Gaseosa Schweppes Tónica 1.5 lts', desc: 'Gaseosa tónica Schweppes.', img: 'bebidas-productos/schweppes-tonica-15.png' },
        { id: 'b5', group: 'Sin alcohol', price: 3038, name: 'Jugo Cepita Naranja 995 ml', desc: 'Jugo Cepita de naranja.', img: 'bebidas-productos/cepita-naranja-995.png' },
        { id: 'b6', group: 'Sin alcohol', price: 3906, name: 'Jugo Cepita Naranja 1 lt', desc: 'Jugo Cepita de naranja.', img: 'bebidas-productos/cepita-naranja-1l.png' },
        { id: 'b8', group: 'Sin alcohol', price: 3906, name: 'Jugo Cepita Multifruta 1 lt', desc: 'Jugo Cepita multifruta.', img: 'bebidas-productos/cepita-multifruta-1l.png' },
        { id: 'b9', group: 'Sin alcohol', price: 5593, name: 'Gaseosa Sprite 2.25 lts', desc: 'Gaseosa Sprite.', img: 'bebidas-productos/sprite-225.png' },
        { id: 'b10', group: 'Sin alcohol', price: 1899, name: 'Energizante Speed 250 ml', desc: 'Energizante Speed en lata.', img: 'bebidas-productos/speed-250.png' },
        { id: 'b11', group: 'Sin alcohol', price: 2267, name: 'Gaseosa Schweppes Lata Tónica 310 ml', desc: 'Gaseosa tónica Schweppes en lata.', img: 'bebidas-productos/schweppes-tonica-lata.png' },
        { id: 'b12', group: 'Sin alcohol', price: 4483, name: 'Gaseosa Schweppes Pomelo Sin Azúcar 1.5 lts', desc: 'Gaseosa Schweppes pomelo sin azúcar.', img: 'bebidas-productos/schweppes-pomelo-zero.png' },
        { id: 'b13', group: 'Sin alcohol', price: 4001, name: 'Energizante Monster Energy Ultra Sunrise 473 ml', desc: 'Energizante Monster Ultra Sunrise.', img: 'bebidas-productos/monster-sunrise.png' },
        { id: 'b14', group: 'Sin alcohol', price: 4001, name: 'Energizante Monster Energy Ultra 473 ml', desc: 'Energizante Monster Ultra.', img: 'bebidas-productos/monster-ultra.png' },
        { id: 'b15', group: 'Sin alcohol', price: 4001, name: 'Energizante Monster Energy Mango Loco 473 ml', desc: 'Energizante Monster Mango Loco.', img: 'bebidas-productos/monster-mango-loco.png' },
        { id: 'b16', group: 'Sin alcohol', price: 4001, name: 'Energizante Monster Energy 473 ml', desc: 'Energizante Monster Energy.', img: 'bebidas-productos/monster-original.png' },
        { id: 'b35', group: 'Sin alcohol', price: 4001, name: 'Energizante Monster Pipeline Punch 473 ml', desc: 'Energizante Monster Pipeline Punch.', img: 'bebidas-productos/monster-pipeline-punch.png' },
        { id: 'b36', group: 'Sin alcohol', price: 4001, name: 'Energizante Monster Energy Watermelon 473 ml', desc: 'Energizante Monster Watermelon.', img: 'bebidas-productos/monster-watermelon.png' },
        { id: 'b37', group: 'Sin alcohol', price: 2603, name: 'Gaseosa Fanta Lata Misterio 473 ml', desc: 'Gaseosa Fanta sabor misterio en lata.', img: 'bebidas-productos/fanta-misterio-lata.png' },
        { id: 'b38', group: 'Sin alcohol', price: 4774, name: 'Gaseosa Fanta 1.75 lts', desc: 'Gaseosa Fanta.', img: 'bebidas-productos/fanta-175.png' },
        { id: 'b39', group: 'Sin alcohol', price: 3906, name: 'Jugo Cepita Manzana 1 lt', desc: 'Jugo Cepita de manzana.', img: 'bebidas-productos/cepita-manzana-1l.png' },
        { id: 'b17', group: 'Alcohólicas', price: 6461, name: 'Cerveza Corona 710 ml', desc: 'Botella de cerveza Corona.', img: 'bebidas-productos/corona-710.png' },
        { id: 'b18', group: 'Alcohólicas', price: 4050, name: 'Cerveza Corona 330 ml', desc: 'Botella de cerveza Corona.', img: 'bebidas-productos/corona-330.png' },
        { id: 'b19', group: 'Alcohólicas', price: 2265, name: 'Cerveza Budweiser 355 ml', desc: 'Botella de cerveza Budweiser.', img: 'bebidas-productos/budweiser-355.png' },
        { id: 'b20', group: 'Alcohólicas', price: 2604, name: 'Cerveza Budweiser lata 473 ml', desc: 'Lata de cerveza Budweiser.', img: 'bebidas-productos/budweiser-473.png' },
        { id: 'b21', group: 'Alcohólicas', price: 2604, name: 'Cerveza Quilmes lata 473 ml', desc: 'Lata de cerveza Quilmes clásica.', img: 'bebidas-productos/quilmes-473.png' },
        { id: 'b22', group: 'Alcohólicas', price: 29596, name: 'Fernet Branca 1 L', desc: 'Fernet Branca, botella de 1 litro.', img: 'bebidas-productos/fernet-1l.png' },
        { id: 'b27', group: 'Alcohólicas', price: 15910, name: 'Aperitivo Aperol 750 ml', desc: 'Aperitivo Aperol.', img: 'bebidas-productos/aperol-750.png' },
        { id: 'b28', group: 'Alcohólicas', price: 36113, name: 'Gin Tanqueray 700 ml', desc: 'Gin Tanqueray London Dry.', img: 'bebidas-productos/tanqueray-700.png' },
        { id: 'b29', group: 'Alcohólicas', price: 2796, name: 'Gin Merle lata Pink 355 ml', desc: 'Gin tonic Merle Pink en lata.', img: 'bebidas-productos/merle-pink-lata.png' },
        { id: 'b30', group: 'Alcohólicas', price: 14368, name: 'Gin Merle Pink 750 ml', desc: 'Gin Merle Pink.', img: 'bebidas-productos/merle-pink-750.png' },
        { id: 'b31', group: 'Alcohólicas', price: 14368, name: 'Gin Merle Orange 750 ml', desc: 'Gin Merle Orange.', img: 'bebidas-productos/merle-orange-750.png' },
        { id: 'b32', group: 'Alcohólicas', price: 2796, name: 'Gin Merle lata 355 ml', desc: 'Gin tonic Merle en lata.', img: 'bebidas-productos/merle-lata.png' }
    ]
};

let cart = [];
let selectedDrinkGroup = 'Sin alcohol';
let deliveryMap = null;
let deliveryMarker = null;
let deliveryPointSelected = false;
let deliveryPoint = null;

function init() {
    renderMenu();
    setupEventListeners();
    updateCartUI();
}

function formatPrice(amount) {
    return `$ ${new Intl.NumberFormat('es-AR', { maximumFractionDigits: 0 }).format(amount)}`;
}

function normalizeText(value) {
    return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

function renderMenu(searchTerm = '') {
    const query = normalizeText(searchTerm);
    let matchCount = 0;
    for (const category in MENU) {
        const grid = document.getElementById(`grid-${category}`);
        const section = document.getElementById(category);
        if (!grid || !section) continue;
        const matches = MENU[category].filter(item => !query || normalizeText(`${item.name} ${item.desc}`).includes(query));
        matchCount += matches.length;
        section.classList.toggle('search-visible', Boolean(query) && matches.length > 0);
        section.classList.toggle('active', !query && document.querySelector(`.tab-btn[data-target="${category}"]`)?.classList.contains('active'));

        const renderCard = item => `
            <div class="menu-card">
                <img src="${item.img}" alt="${item.name}" class="${category === 'bebidas' ? 'drink-product-image' : ''}" loading="lazy">
                <div class="card-info">
                    <div><h3>${item.name}</h3><p class="desc">${item.desc}</p></div>
                    <div class="card-bottom">
                        <span class="price">${formatPrice(item.price)}</span>
                        <button class="add-btn" onclick="addToCart('${item.id}', '${category}')">Agregar</button>
                    </div>
                </div>
            </div>`;

        if (category === 'bebidas') {
            if (query && !matches.some(item => item.group === selectedDrinkGroup) && matches.length) {
                selectedDrinkGroup = matches[0].group;
            }
            document.querySelectorAll('.drink-filter').forEach(button => {
                const active = button.dataset.drinkGroup === selectedDrinkGroup;
                button.classList.toggle('active', active);
                button.setAttribute('aria-pressed', String(active));
            });
            grid.innerHTML = matches
                .filter(item => item.group === selectedDrinkGroup)
                .sort((a, b) => selectedDrinkGroup === 'Sin alcohol' ? b.price - a.price : a.price - b.price)
                .map(renderCard).join('');
        } else {
            grid.innerHTML = matches.sort((a, b) => a.price - b.price).map(renderCard).join('');
        }
    }
    document.querySelector('.category-tabs').classList.toggle('searching', Boolean(query));
    document.getElementById('search-empty').hidden = !query || matchCount > 0;
}

window.addToCart = (id, category) => {
    const product = MENU[category].find(p => p.id === id);
    const existing = cart.find(item => item.id === id);
    
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    
    updateCartUI();
    playPopSound();
};

function updateCartUI() {
    const count = cart.reduce((acc, item) => acc + item.qty, 0);
    const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    
    document.querySelector('.cart-count').textContent = count;
    document.getElementById('cart-total-price').textContent = formatPrice(total);
    
    const list = document.getElementById('cart-items-list');
    document.getElementById('checkout-options').hidden = cart.length === 0;
    if (cart.length === 0) {
        list.innerHTML = '<p class="empty-msg">Tu carrito está vacío.</p>';
        document.getElementById('checkout-btn').disabled = true;
    } else {
        list.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span class="price">${formatPrice(item.price * item.qty)}</span>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="updateQty('${item.id}', -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="updateQty('${item.id}', 1)">+</button>
                </div>
            </div>
        `).join('');
        document.getElementById('checkout-btn').disabled = false;
    }
}

window.updateQty = (id, delta) => {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
    }
    updateCartUI();
};

function setupEventListeners() {
    document.getElementById('menu-search').addEventListener('input', event => renderMenu(event.target.value));

    document.querySelectorAll('.drink-filter').forEach(button => {
        button.addEventListener('click', () => {
            selectedDrinkGroup = button.dataset.drinkGroup;
            renderMenu(document.getElementById('menu-search').value);
        });
    });

    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.category-section').forEach(s => s.classList.remove('active'));
            
            btn.classList.add('active');
            document.getElementById(btn.dataset.target).classList.add('active');
            document.getElementById('menu-search').value = '';
            renderMenu();
        });
    });

    // Cart Modal
    const modal = document.getElementById('cart-modal');
    document.getElementById('cart-floating-btn').addEventListener('click', () => {
        modal.classList.add('open');
        if (cart.length) setTimeout(ensureDeliveryMap, 120);
    });

    document.querySelector('.close-modal').addEventListener('click', () => {
        modal.classList.remove('open');
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('open');
    });

    document.querySelectorAll('input[name="fulfillment"]').forEach(input => input.addEventListener('change', () => {
        const delivery = document.querySelector('input[name="fulfillment"]:checked').value === 'delivery';
        document.getElementById('delivery-fields').hidden = !delivery;
        clearCheckoutError();
        if (delivery) setTimeout(ensureDeliveryMap, 120);
    }));
    document.querySelectorAll('input[name="payment"]').forEach(input => input.addEventListener('change', () => {
        const cash = document.querySelector('input[name="payment"]:checked').value === 'cash';
        document.getElementById('cash-fields').hidden = !cash;
        document.getElementById('transfer-note').hidden = cash;
        clearCheckoutError();
    }));
    document.getElementById('delivery-address').addEventListener('input', clearCheckoutError);
    document.getElementById('cash-amount').addEventListener('input', clearCheckoutError);
    document.getElementById('locate-btn').addEventListener('click', locateCustomer);

    // Checkout
    document.getElementById('checkout-btn').addEventListener('click', () => {
        if (!cart.length) return;
        const delivery = document.querySelector('input[name="fulfillment"]:checked').value === 'delivery';
        const payment = document.querySelector('input[name="payment"]:checked').value;
        const address = document.getElementById('delivery-address').value.trim();
        const cashAmount = document.getElementById('cash-amount').value.trim();
        if (delivery && !address) return showCheckoutError('Ingresá la dirección de entrega.');
        if (delivery && !deliveryPointSelected) return showCheckoutError('Marcá el punto de entrega en el mapa o usá tu ubicación.');
        if (payment === 'cash' && cashAmount && Number(cashAmount) <= 0) return showCheckoutError('El monto aproximado debe ser mayor a cero.');

        const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
        const rows = ['¡Hola! Quisiera hacer un pedido:', '', ...cart.map(item => `• ${item.qty}x ${item.name} - ${formatPrice(item.price * item.qty)}`), '', `*Total: ${formatPrice(total)}*`, '', `Entrega: ${delivery ? 'Envío' : 'Retiro por el local'}`];
        if (delivery) {
            rows.push(`Dirección: ${address}`, `Ubicación en mapa: https://www.google.com/maps?q=${deliveryPoint.lat.toFixed(6)},${deliveryPoint.lng.toFixed(6)}`);
        }
        if (payment === 'cash') {
            rows.push('Pago: EFECTIVO');
            if (cashAmount) rows.push(`Monto aproximado con el que abonaré: ${formatPrice(Number(cashAmount))}`);
        } else {
            rows.push('Pago: TRANSFERENCIA', 'Alias: matiasarturi (Brubank)', '', 'ADJUNTAR COMPROBANTE DE TRANSFERENCIA A CONTINUACIÓN');
        }
        const encoded = encodeURIComponent(rows.join('\n'));
        window.open(`https://wa.me/5492216964069?text=${encoded}`, '_blank');
    });
}

function showCheckoutError(message) {
    const error = document.getElementById('checkout-error');
    error.textContent = message;
    error.hidden = false;
}

function clearCheckoutError() {
    const error = document.getElementById('checkout-error');
    if (error) error.hidden = true;
}

function setDeliveryPoint(latlng) {
    deliveryPoint = { lat: latlng.lat, lng: latlng.lng };
    deliveryPointSelected = true;
    if (deliveryMarker) deliveryMarker.setLatLng(latlng);
    clearCheckoutError();
}

function ensureDeliveryMap() {
    const mapElement = document.getElementById('delivery-map');
    if (!mapElement || !window.L || document.getElementById('delivery-fields').hidden) return;
    const start = [-34.9214, -57.9544];
    if (!deliveryMap) {
        deliveryMap = L.map(mapElement, { scrollWheelZoom: false }).setView(start, 14);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
            maxZoom: 19
        }).addTo(deliveryMap);
        deliveryMarker = L.marker(start, { draggable: true }).addTo(deliveryMap);
        deliveryMarker.on('dragend', event => setDeliveryPoint(event.target.getLatLng()));
        deliveryMap.on('click', event => setDeliveryPoint(event.latlng));
    }
    setTimeout(() => deliveryMap.invalidateSize(), 80);
}

function locateCustomer() {
    if (!navigator.geolocation) return showCheckoutError('Este dispositivo no permite acceder a la ubicación. Marcá el punto en el mapa.');
    const button = document.getElementById('locate-btn');
    button.disabled = true;
    button.textContent = 'Buscando ubicación…';
    navigator.geolocation.getCurrentPosition(position => {
        const point = { lat: position.coords.latitude, lng: position.coords.longitude };
        ensureDeliveryMap();
        deliveryMap.setView(point, 17);
        setDeliveryPoint(point);
        button.disabled = false;
        button.textContent = '◎ Usar mi ubicación';
    }, () => {
        button.disabled = false;
        button.textContent = '◎ Usar mi ubicación';
        showCheckoutError('No pudimos obtener tu ubicación. Revisá los permisos o marcá el punto en el mapa.');
    }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
}

function playPopSound() {
    const context = new (window.AudioContext || window.webkitAudioContext)();
    const osc = context.createOscillator();
    const gain = context.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, context.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, context.currentTime + 0.1);
    
    gain.gain.setValueAtTime(0.1, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.1);
    
    osc.connect(gain);
    gain.connect(context.destination);
    
    osc.start();
    osc.stop(context.currentTime + 0.1);
}

init();