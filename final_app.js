// ════════════════════════════════════════════
//  DATA STRUCTURE
// ════════════════════════════════════════════
const categories = [
  { id: 'all',         name: 'All Products',   icon: '✦' },
  { id: 'tops',        name: 'Tops & Shirts',  icon: '👔' },
  { id: 'outerwear',   name: 'Outerwear',      icon: '🧥' },
  { id: 'bottoms',     name: 'Bottoms',        icon: '👖' },
  { id: 'footwear',    name: 'Footwear',       icon: '👞' },
  { id: 'accessories', name: 'Accessories',    icon: '🧣' },
];

const products = [
  // TOPS
  // TOPS — men only
  { id:1,  cat:'tops',        name:'Oxford Dress Shirt',     desc:'Classic Fit · 100% Cotton',          price:89,  badge:'Bestseller', badgeClass:'gold', icon:'👔', img:'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=80' },
  { id:2,  cat:'tops',        name:'Merino Polo Shirt',      desc:'Slim Fit · Extra Fine Merino',        price:110, badge:'New',        badgeClass:'dark', icon:'🟦', img:'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80' },
  { id:3,  cat:'tops',        name:'Linen Summer Shirt',     desc:'Relaxed Fit · Pure Linen',            price:75,  badge:'',           badgeClass:'',     icon:'🌿', img:'https://images.unsplash.com/photo-1602810316693-3667c854239a?w=600&q=80' },
  { id:4,  cat:'tops',        name:'Cashmere Crewneck',      desc:'Regular Fit · Scottish Cashmere',     price:195, badge:'Premium',    badgeClass:'gold', icon:'🧶', img:'https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=600&q=80' },
  // OUTERWEAR — men only
  { id:5,  cat:'outerwear',   name:'Italian Wool Overcoat',  desc:'Long Cut · Pure Italian Wool',        price:420, badge:'Premium',    badgeClass:'gold', icon:'🧥', img:'https://images.unsplash.com/photo-1520975954732-35dd22299614?w=600&q=80' },
  { id:6,  cat:'outerwear',   name:'Leather Biker Jacket',   desc:'Slim Fit · Full-grain Leather',       price:380, badge:'New',        badgeClass:'dark', icon:'🫡', img:'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=600&q=80' },
  { id:7,  cat:'outerwear',   name:'Technical Parka',        desc:'Regular · Waterproof Shell',          price:260, badge:'',           badgeClass:'',     icon:'🧤', img:'https://www.give-r.com/cdn/shop/files/CGG-Waxed-Lifestyle-03.jpg?v=1762811558' },
  // BOTTOMS — men only
  { id:8,  cat:'bottoms',     name:'Slim Chino Trousers',    desc:'Slim Fit · Stretch Cotton Twill',     price:98,  badge:'Bestseller', badgeClass:'gold', icon:'👖', img:'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80' },
  { id:9,  cat:'bottoms',     name:'Selvedge Denim Jeans',   desc:'Regular Fit · Japanese Selvedge',     price:165, badge:'Premium',    badgeClass:'gold', icon:'🔵', img:'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80' },
  { id:10, cat:'bottoms',     name:'Linen Dress Trousers',   desc:'Tailored · Linen Blend',              price:120, badge:'New',        badgeClass:'dark', icon:'⬜', img:'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=600&q=80' },
  // FOOTWEAR — men only
  { id:11, cat:'footwear',    name:'Oxford Derby Shoes',     desc:'Calfskin Leather · Goodyear Welt',    price:280, badge:'Bestseller', badgeClass:'gold', icon:'👞', img:'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=600&q=80' },
  { id:12, cat:'footwear',    name:'Suede Chelsea Boots',    desc:'Pull-on · Premium Calf Suede',        price:245, badge:'',           badgeClass:'',     icon:'🥾', img:'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=600&q=80' },
  { id:13, cat:'footwear',    name:'White Leather Sneakers', desc:'Classic Court · Italian Leather',     price:175, badge:'New',        badgeClass:'dark', icon:'👟', img:'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&q=80' },
  // ACCESSORIES — men only
  { id:14, cat:'accessories', name:'Cashmere Scarf',         desc:'Scottish Cashmere · Fringe Edge',     price:115, badge:'Premium',    badgeClass:'gold', icon:'🧣', img:'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&q=80' },
  { id:15, cat:'accessories', name:'Full-Grain Leather Belt',desc:'Solid Brass Buckle · 3.5cm Width',   price:85,  badge:'',           badgeClass:'',     icon:'🟤', img:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80' },
  { id:16, cat:'accessories', name:'Merino Wool Flat Cap',   desc:'100% Merino Wool · Classic Cut',     price:65,  badge:'Bestseller', badgeClass:'gold', icon:'🎩', img:'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=600&q=80' },
];

// ════════════════════════════════════════════
//  STATE
// ════════════════════════════════════════════
let selectedCategory = 'all';
const quantities = {};
const wishlist   = new Set();
const cart       = {};

products.forEach(p => { quantities[p.id] = 1; });

// ════════════════════════════════════════════
//  RENDER CATEGORIES
// ════════════════════════════════════════════
function renderCategories() {
  document.getElementById('categoryList').innerHTML = categories.map(cat => {
    const count = cat.id === 'all' ? products.length : products.filter(p => p.cat === cat.id).length;
    return `
      <button class="category-btn ${selectedCategory === cat.id ? 'active' : ''}" onclick="selectCategory('${cat.id}')">
        <span class="cat-icon">${cat.icon}</span>
        ${cat.name}
        <span class="cat-count">${count}</span>
      </button>`;
  }).join('');
}

// ════════════════════════════════════════════
//  RENDER PRODUCTS
// ════════════════════════════════════════════
function renderProducts() {
  const filtered = selectedCategory === 'all' ? products : products.filter(p => p.cat === selectedCategory);
  const cat = categories.find(c => c.id === selectedCategory);
  document.getElementById('categoryTitle').textContent = cat.name;
  document.getElementById('productCount').textContent = `${filtered.length} product${filtered.length !== 1 ? 's' : ''}`;

  document.getElementById('productsGrid').innerHTML = filtered.map((p, i) => `
    <div class="product-card" style="animation-delay:${i * 0.06}s">
      <div class="card-image">
        <img src="${p.img}" alt="${p.name}" loading="lazy"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"/>
        <div class="fallback" style="display:none">${p.icon}</div>
        ${p.badge ? `<span class="card-badge ${p.badgeClass}">${p.badge}</span>` : ''}
        <button class="wishlist-btn" onclick="toggleWishlist(${p.id},this)" title="Wishlist">
          ${wishlist.has(p.id) ? '❤️' : '🤍'}
        </button>
      </div>
      <div class="card-body">
        <div class="card-category">${categories.find(c=>c.id===p.cat)?.name||''}</div>
        <div class="card-name">${p.name}</div>
        <div class="card-desc">${p.desc}</div>
        <div class="card-price-row">
          <span class="card-price">$${p.price}.00</span>
          <span class="card-price-unit">USD</span>
        </div>
        <div class="qty-row">
          <span class="qty-label">Quantity</span>
          <div class="qty-controls">
            <button class="qty-btn" onclick="changeQty(${p.id},-1)">−</button>
            <div class="qty-value" id="qty-${p.id}">${quantities[p.id]}</div>
            <button class="qty-btn" onclick="changeQty(${p.id},+1)">+</button>
          </div>
        </div>
        <button class="add-btn" id="addbtn-${p.id}" onclick="addToCart(${p.id})">
          Add to Cart
        </button>
      </div>
    </div>
  `).join('');
}

// ════════════════════════════════════════════
//  CATEGORY
// ════════════════════════════════════════════
function selectCategory(catId) {
  selectedCategory = catId;
  renderCategories();
  renderProducts();
  document.getElementById('shopSection').scrollIntoView({behavior:'smooth', block:'start'});
}

// ════════════════════════════════════════════
//  QUANTITY ON CARD
// ════════════════════════════════════════════
function changeQty(id, delta) {
  quantities[id] = Math.max(1, Math.min(10, (quantities[id]||1) + delta));
  const el = document.getElementById(`qty-${id}`);
  if (el) el.textContent = quantities[id];
}

// ════════════════════════════════════════════
//  WISHLIST
// ════════════════════════════════════════════
function toggleWishlist(id, btn) {
  if (wishlist.has(id)) { wishlist.delete(id); btn.textContent = '🤍'; }
  else { wishlist.add(id); btn.textContent = '❤️'; showToast('Added to wishlist'); }
}

// ════════════════════════════════════════════
//  ADD TO CART
// ════════════════════════════════════════════
function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  const qty = quantities[id] || 1;
  cart[id] ? cart[id].qty += qty : (cart[id] = { product, qty });

  const btn = document.getElementById(`addbtn-${id}`);
  if (btn) {
    btn.classList.add('added');
    btn.textContent = `✓ Added (${cart[id].qty})`;
    setTimeout(() => { btn.classList.remove('added'); btn.textContent = 'Add to Cart'; }, 1600);
  }
  showToast(`${product.name} added to cart`);
  updateCartUI();
}

// ════════════════════════════════════════════
//  CART QTY
// ════════════════════════════════════════════
function changeCartQty(id, delta) {
  if (!cart[id]) return;
  const newQty = cart[id].qty + delta;
  if (newQty < 1) { removeFromCart(id); return; }
  cart[id].qty = Math.min(10, newQty);
  updateCartUI();
}

function removeFromCart(id) {
  const name = cart[id]?.product?.name;
  delete cart[id];
  updateCartUI();
  if (name) showToast(`${name} removed`);
}

function clearCart() {
  Object.keys(cart).forEach(k => delete cart[k]);
  updateCartUI();
  showToast('Cart cleared');
}

// ════════════════════════════════════════════
//  UPDATE CART UI — PRICING ALGORITHM
// ════════════════════════════════════════════
function updateCartUI() {
  const items      = Object.values(cart);
  const totalQty   = items.reduce((s,i) => s + i.qty, 0);
  const subtotal   = items.reduce((s,i) => s + i.product.price * i.qty, 0);
  const shipping   = subtotal === 0 ? 0 : subtotal >= 150 ? 0 : 9.99;
  const grandTotal = subtotal + shipping;

  document.getElementById('cartCount').textContent  = totalQty;
  document.getElementById('itemCount').textContent  = `${totalQty} item${totalQty!==1?'s':''}`;
  document.getElementById('subtotal').textContent   = `$${subtotal.toFixed(2)}`;
  document.getElementById('shipping').textContent   = subtotal===0 ? '—' : shipping===0 ? 'FREE ✓' : `$${shipping.toFixed(2)}`;
  document.getElementById('grandTotal').textContent = `$${grandTotal.toFixed(2)}`;
  document.getElementById('checkoutBtn').disabled   = items.length === 0;

  const note = document.getElementById('shippingNote');
  note.textContent = subtotal>0 && subtotal<150
    ? `Add $${(150-subtotal).toFixed(2)} more for free shipping`
    : subtotal>=150 ? '✓ You qualify for free shipping!' : '';

  const itemsEl = document.getElementById('cartItems');
  if (items.length === 0) {
    itemsEl.innerHTML = `
      <div class="empty-cart">
        <div class="big-icon">🛍</div>
        <p>Your cart is empty</p>
        <small>Add items to get started</small>
      </div>`;
    return;
  }

  itemsEl.innerHTML = items.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.product.img}" alt="${item.product.name}"
        onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"/>
      <div class="cart-item-fb" style="display:none">${item.product.icon}</div>
      <div>
        <div class="cart-item-name">${item.product.name}</div>
        <div class="cart-item-sub">${item.product.desc}</div>
        <div class="cart-item-controls">
          <div class="qty-controls">
            <button class="qty-btn" onclick="changeCartQty(${item.product.id},-1)">−</button>
            <div class="qty-value" style="width:34px;height:30px;font-size:13px">${item.qty}</div>
            <button class="qty-btn" onclick="changeCartQty(${item.product.id},+1)">+</button>
          </div>
        </div>
        <button class="cart-remove" onclick="removeFromCart(${item.product.id})">Remove</button>
      </div>
      <div>
        <div class="cart-item-price">$${(item.product.price*item.qty).toFixed(2)}</div>
        <div class="cart-item-unit">$${item.product.price} × ${item.qty}</div>
      </div>
    </div>
  `).join('');
}

// ════════════════════════════════════════════
//  CHECKOUT
// ════════════════════════════════════════════
function checkout() {
  const items    = Object.values(cart);
  const subtotal = items.reduce((s,i) => s + i.product.price * i.qty, 0);
  const total    = subtotal + (subtotal<150 ? 9.99 : 0);
  document.getElementById('modalTotal').textContent = `Order Total: $${total.toFixed(2)}`;
  document.getElementById('modalOverlay').classList.add('open');
  toggleCart();
  Object.keys(cart).forEach(k => delete cart[k]);
  updateCartUI();
}
function closeModal() { document.getElementById('modalOverlay').classList.remove('open'); }

// ════════════════════════════════════════════
//  CART TOGGLE
// ════════════════════════════════════════════
function toggleCart() {
  document.getElementById('cartPanel').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('open');
}

// ════════════════════════════════════════════
//  TOAST
// ════════════════════════════════════════════
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

// ════════════════════════════════════════════
//  INIT
// ════════════════════════════════════════════
renderCategories();
renderProducts();
updateCartUI();
