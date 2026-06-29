const PRODUCTS = [
  { id: 1, name: 'CONCRETE HOODIE', price: 128, category: 'hoodies', img: 'https://images.unsplash.com/photo-1532332248682-206cc786359f?w=800&h=1200&fit=crop&auto=format', tag: 'NEW DROP', color: 'Ash Grey', sizes: ['S', 'M', 'L', 'XL'], desc: 'Heavyweight 400gsm French terry. Washed for a broken-in feel. Dropped shoulders, kangaroo pocket, ribbed hem.' },
  { id: 2, name: 'ALLEY OOP TEE', price: 58, category: 'tees', img: 'https://images.unsplash.com/photo-1624353656309-8be1a6c457be?w=800&h=1200&fit=crop&auto=format', tag: 'BESTSELLER', color: 'Faded Orange', sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], desc: '180gsm combed cotton. Garment dyed with vintage fade. Oversized cut, raw hem edges.' },
  { id: 3, name: 'RUST JACKET', price: 198, category: 'sweatshirt', img: 'https://images.unsplash.com/photo-1554925051-f668ed70d520?w=800&h=1200&fit=crop&auto=format', tag: 'LIMITED', color: 'Rust', sizes: ['S', 'M', 'L', 'XL'], desc: 'Waxed cotton shell. Removable quilted liner. YKK zippers throughout. Built for real weather.' },
  { id: 4, name: 'DAWN PARKA', price: 245, category: 'sweatshirt', img: 'https://images.unsplash.com/photo-1514471334649-46a684fb05c9?w=800&h=1200&fit=crop&auto=format', tag: '', color: 'Charcoal', sizes: ['S', 'M', 'L'], desc: 'Technical ripstop outer. Oversized hood with cinch. Internal media pocket. Storm cuffs.' },
  { id: 5, name: 'MORNING KNIT', price: 88, category: 'caps', img: 'https://images.unsplash.com/photo-1612029938221-a01e8c947edb?w=800&h=1200&fit=crop&auto=format', tag: 'NEW DROP', color: 'Washed Red', sizes: ['M', 'L', 'XL'], desc: '100% merino wool. Relaxed fit with raw needle-out seams. Faded natural dye process.' },
  { id: 6, name: 'URBAN CARGO', price: 145, category: 'bottoms', img: 'https://images.unsplash.com/photo-1604882767135-b41fac508fff?w=1200&h=800&fit=crop&auto=format', tag: '', color: 'Stone', sizes: ['28', '30', '32', '34', '36'], desc: '12oz selvedge-inspired twill. Six cargo pockets. Relaxed through the thigh, tapered below knee.' },
  { id: 7, name: 'VOID BOMBER', price: 215, category: 'sweatshirt', img: 'https://images.unsplash.com/photo-1586231912972-d0970f9ce787?w=800&h=1200&fit=crop&auto=format', tag: 'LIMITED', color: 'Black', sizes: ['S', 'M', 'L', 'XL'], desc: 'Satin shell MA-1 silhouette. Interior custom lining. Embroidered back panel. Limited 100 pieces.' },
  { id: 8, name: 'QUIET LONGSLEEVE', price: 72, category: 'tees', img: 'https://images.unsplash.com/photo-1542141807-bd474f11c313?w=800&h=1200&fit=crop&auto=format', tag: '', color: 'Concrete', sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], desc: '240gsm heavyweight jersey. Slightly cropped. Ribbed cuffs and collar. Minimal branding.' },
];

const LOOKS = [
  { id: 1, title: 'MORNING CITY', subtitle: 'The first light hits the overpass', img: 'https://images.unsplash.com/photo-1532332248682-206cc786359f?w=1200&h=1600&fit=crop&auto=format', products: [PRODUCTS[0], PRODUCTS[5]] },
  { id: 2, title: 'FRANCIS NIGHT', subtitle: 'Before the city fills with sound', img: 'https://images.unsplash.com/photo-1514471334649-46a684fb05c9?w=1200&h=1600&fit=crop&auto=format', products: [PRODUCTS[3], PRODUCTS[1]] },
  { id: 3, title: 'RUST HOUR', subtitle: 'The hour when colors fade right', img: 'https://images.unsplash.com/photo-1554925051-f668ed70d520?w=1200&h=1600&fit=crop&auto=format', products: [PRODUCTS[2], PRODUCTS[4]] },
  { id: 4, title: 'STREET VOID', subtitle: 'Where neon meets wet pavement', img: 'https://images.unsplash.com/photo-1586231912972-d0970f9ce787?w=1200&h=1600&fit=crop&auto=format', products: [PRODUCTS[6], PRODUCTS[7]] },
];



const CATEGORIES = ['ALL', 'HOODIES', 'TEES', 'SWEATSHIRT', 'BOTTOMS', 'CAPS'];
const mobileMenu = document.getElementById('mobileMenu');
const openMenuButton = document.querySelector('.mobile-menu-button');
const closeMenuButton = document.getElementById('closeMenu');
const themeToggle = document.getElementById('themeToggle');
const newsletterForm = document.getElementById('newsletterForm');
const newsletterSuccess = document.getElementById('newsletterSuccess');
const emailInput = document.getElementById('emailInput');
const contactForm = document.getElementById('contactForm');
const contactSuccess = document.getElementById('contactSuccess');

function getCartItems() {
  try {
    return JSON.parse(localStorage.getItem('alleyCart') || '[]');
  } catch {
    return [];
  }
}

function setCartItems(items) {
  localStorage.setItem('alleyCart', JSON.stringify(items));
  updateBagCount();
}

function updateBagCount() {
  const count = getCartItems().reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('.bag-count').forEach((node) => {
    node.textContent = count > 0 ? String(count) : '0';
  });
}

function addToCart(productId, size = null, qty = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const chosenSize = size || product.sizes[0] || 'ONE';
  const existing = getCartItems();
  const updated = [...existing];
  const index = updated.findIndex((item) => item.id === productId && item.size === chosenSize);
  if (index >= 0) {
    updated[index].qty += qty;
  } else {
    updated.push({ id: productId, size: chosenSize, qty, name: product.name, price: product.price, img: product.img });
  }
  setCartItems(updated);
}

function removeFromCart(productId, size) {
  const remaining = getCartItems().filter((item) => !(item.id === productId && item.size === size));
  setCartItems(remaining);
}

function updateCartQuantity(productId, size, qty) {
  const items = getCartItems().map((item) => {
    if (item.id === productId && item.size === size) {
      return { ...item, qty: Math.max(qty, 1) };
    }
    return item;
  });
  setCartItems(items);
}

function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}

function initMobileMenu() {
  if (openMenuButton && mobileMenu) {
    openMenuButton.addEventListener('click', () => {
      mobileMenu.classList.add('open');
    });
  }

  if (closeMenuButton && mobileMenu) {
    closeMenuButton.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
    });
  }
}

/* ── MEGA MENU ── */
function initMegaMenu() {
  const overlay = document.getElementById('megaOverlay');
  const triggers = document.querySelectorAll('.nav-trigger');
  let currentOpen = null;

  function openPanel(menuId) {
    // Close any open panel first
    closeAll();
    const panel = document.getElementById('mega-' + menuId);
    const trigger = document.querySelector(`[data-menu="${menuId}"] .nav-trigger`);
    if (!panel || !trigger) return;

    panel.classList.add('is-open');
    trigger.classList.add('active');
    trigger.setAttribute('aria-expanded', 'true');
    if (overlay) overlay.classList.add('is-visible');
    currentOpen = menuId;
  }

  function closeAll() {
    document.querySelectorAll('.mega-panel.is-open').forEach(p => p.classList.remove('is-open'));
    document.querySelectorAll('.nav-trigger.active').forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-expanded', 'false');
    });
    if (overlay) overlay.classList.remove('is-visible');
    currentOpen = null;
  }

  triggers.forEach(trigger => {
    const item = trigger.closest('.mega-item');
    const menuId = item ? item.dataset.menu : null;
    if (!menuId) return;

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      if (currentOpen === menuId) {
        closeAll();
      } else {
        openPanel(menuId);
      }
    });
  });

  // Support internal anchor links inside the mega menu.
  // We must NOT preventDefault; we only close the menu so navigation can happen.
  document.querySelectorAll('[data-shop-anchor]').forEach((a) => {
    a.addEventListener('click', () => {
      closeAll();
    });
  });



  // Close on overlay click
  if (overlay) {
    overlay.addEventListener('click', closeAll);
  }

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.site-header')) {
      closeAll();
    }
  });
}

function initNewsletter() {
  if (newsletterForm && newsletterSuccess && emailInput) {
    newsletterForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!emailInput.value.trim()) return;
      newsletterSuccess.style.display = 'block';
      emailInput.value = '';
    });
  }
}

function initContactForm() {
  if (contactForm && contactSuccess) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      contactSuccess.style.display = 'block';
      contactForm.reset();
    });
  }
}

function applyTheme(theme) {
  document.documentElement.classList.toggle('light', theme === 'light');
  if (themeToggle) {
    themeToggle.textContent = theme === 'light' ? '🌙' : '☀️';
  }
}

function toggleTheme() {
  const currentTheme = localStorage.getItem('alleyTheme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('alleyTheme', nextTheme);
  applyTheme(nextTheme);
}

function initThemeToggle() {
  const savedTheme = localStorage.getItem('alleyTheme');
  const initialTheme = savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(initialTheme);
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }
}

function createProductCard(item) {
  return `
    <article class="product-card">
      <a class="product-thumb-link" href="product.html?id=${item.id}" style="background-image:url('${item.img}')">
        ${item.tag ? `<span class="product-tag ${item.tag === 'LIMITED' ? 'limited' : item.tag === 'BESTSELLER' ? 'bestseller' : ''}">${item.tag}</span>` : ''}
      </a>
      <div class="product-info">
        <div>
          <h3>${item.name}</h3>
          <p>${item.color}</p>
        </div>
        <span>${formatPrice(item.price)}</span>
      </div>
      <button class="quick-add" data-product-id="${item.id}" type="button">QUICK ADD</button>
    </article>
  `;
}

function renderShopPage() {
  const filterContainer = document.getElementById('categoryFilters');
  const productsContainer = document.getElementById('shopProducts');
  const itemCount = document.getElementById('itemCount');
  if (!filterContainer || !productsContainer || !itemCount) return;
  let activeCategory = 'ALL';

  function updateProducts() {
    const filtered = activeCategory === 'ALL' ? PRODUCTS : PRODUCTS.filter((product) => product.category.toUpperCase() === activeCategory);
    itemCount.textContent = `${filtered.length} ITEMS`;
    productsContainer.innerHTML = filtered.map(createProductCard).join('');
    bindQuickAddButtons();
  }

  if (filterContainer) {
    filterContainer.innerHTML = CATEGORIES.map((category) => `
      <button class="filter-btn ${category === activeCategory ? 'active' : ''}" type="button" data-category="${category}">${category}</button>
    `).join('');
    filterContainer.querySelectorAll('[data-category]').forEach((button) => {
      button.addEventListener('click', () => {
        activeCategory = button.dataset.category || 'ALL';
        filterContainer.querySelectorAll('.filter-btn').forEach((btn) => btn.classList.toggle('active', btn.dataset.category === activeCategory));
        updateProducts();
      });
    });
  }

  updateProducts();
}

function renderCollectionPage() {
  const list = document.getElementById('collectionList');
  if (!list) return;

  list.innerHTML = LOOKS.map((look, index) => `
    <article class="collection-item ${index % 2 === 1 ? 'reversed' : ''}">
      <div class="collection-image" style="background-image:url('${look.img}')"></div>
      <div class="collection-copy">
        <p class="eyebrow muted">LOOK ${String(look.id).padStart(2, '0')}</p>
        <h2>${look.title}</h2>
        <p>${look.subtitle}</p>
        <div class="collection-products">
          ${look.products.map((product) => `
            <a class="collection-product" href="product.html?id=${product.id}">
              <img src="${product.img}" alt="${product.name}" />
              <div>
                <span>${product.name}</span>
                <strong>${formatPrice(product.price)}</strong>
              </div>
            </a>
          `).join('')}
        </div>
      </div>
    </article>
  `).join('');
}

function renderCartPage() {
  const cartItemsContainer = document.getElementById('cartItems');
  const cartSummary = document.getElementById('cartSummary');
  if (!cartItemsContainer || !cartSummary) return;

  const items = getCartItems();
  if (items.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-cart">
        <p class="empty-title">Your bag is empty.</p>
        <p class="empty-copy">Add a few pieces from the shop to get started.</p>
        <a class="button button-primary" href="shop.html">SHOP NOW</a>
      </div>
    `;
    cartSummary.innerHTML = '';
    return;
  }

  cartItemsContainer.innerHTML = items.map((item) => `
    <div class="cart-item">
      <div class="cart-thumb" style="background-image:url('${item.img}')"></div>
      <div class="cart-details">
        <div class="cart-item-header">
          <div>
            <p class="cart-name">${item.name}</p>
            <p class="cart-meta">Size: ${item.size}</p>
          </div>
          <button class="cart-remove" data-product-id="${item.id}" data-size="${item.size}" type="button">Remove</button>
        </div>
        <div class="cart-actions">
          <div class="quantity-control">
            <button class="qty-button" data-action="decrease" data-product-id="${item.id}" data-size="${item.size}">−</button>
            <span>${item.qty}</span>
            <button class="qty-button" data-action="increase" data-product-id="${item.id}" data-size="${item.size}">+</button>
          </div>
          <p class="cart-price">${formatPrice(item.price * item.qty)}</p>
        </div>
      </div>
    </div>
  `).join('');

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal > 150 ? 0 : 10;
  const total = subtotal + shipping;

  cartSummary.innerHTML = `
    <div class="summary-card">
      <h3>Order summary</h3>
      <div class="summary-row"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
      <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
      <div class="summary-row total"><span>Total</span><span>${formatPrice(total)}</span></div>
      <a class="button button-primary checkout-button" href="payment.html">CHECKOUT</a>
    </div>
  `;

  cartItemsContainer.querySelectorAll('.cart-remove').forEach((button) => {
    button.addEventListener('click', () => {
      const id = Number(button.dataset.productId);
      const size = button.dataset.size || 'ONE';
      removeFromCart(id, size);
      renderCartPage();
    });
  });

  cartItemsContainer.querySelectorAll('.qty-button').forEach((button) => {
    button.addEventListener('click', () => {
      const id = Number(button.dataset.productId);
      const size = button.dataset.size || 'ONE';
      const action = button.dataset.action;
      const item = getCartItems().find((cartItem) => cartItem.id === id && cartItem.size === size);
      if (!item) return;
      if (action === 'decrease') {
        const nextQty = item.qty - 1;
        if (nextQty <= 0) {
          removeFromCart(id, size);
        } else {
          updateCartQuantity(id, size, nextQty);
        }
      } else {
        updateCartQuantity(id, size, item.qty + 1);
      }
      renderCartPage();
    });
  });
}

function renderPaymentPage() {
  const paymentsContainer = document.getElementById('paymentItems');
  const paymentsTotals = document.getElementById('paymentTotals');
  const paymentForm = document.getElementById('paymentForm');
  const paymentConfirmation = document.getElementById('paymentConfirmation');
  if (!paymentsContainer || !paymentsTotals || !paymentForm || !paymentConfirmation) return;

  const items = getCartItems();
  if (items.length === 0) {
    paymentsContainer.innerHTML = `
      <div class="empty-cart">
        <p class="empty-title">No items in your cart.</p>
        <p class="empty-copy">Return to the shop to add the finishing touches.</p>
        <a class="button button-primary" href="shop.html">SHOP NOW</a>
      </div>
    `;
    paymentsTotals.innerHTML = '';
    paymentForm.style.display = 'none';
    return;
  }

  paymentForm.style.display = 'block';
  paymentConfirmation.style.display = 'none';

  paymentsContainer.innerHTML = items.map((item) => `
    <div class="payment-item">
      <div class="payment-item-title">
        <span>${item.name}</span>
        <strong>${formatPrice(item.price * item.qty)}</strong>
      </div>
      <div class="payment-item-meta">Size ${item.size} • Qty ${item.qty}</div>
    </div>
  `).join('');

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal > 150 ? 0 : 10;
  const total = subtotal + shipping;

  paymentsTotals.innerHTML = `
    <div class="summary-card payment-summary-card">
      <h3>Order summary</h3>
      <div class="summary-row"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
      <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
      <div class="summary-row total"><span>Total</span><span>${formatPrice(total)}</span></div>
      <p class="payment-instructions">Complete payment to confirm your order.</p>
    </div>
  `;

  paymentForm.addEventListener('submit', (event) => {
    event.preventDefault();
    setCartItems([]);
    updateBagCount();
    paymentForm.style.display = 'none';
    paymentsTotals.style.display = 'none';
    paymentsContainer.style.display = 'none';
    paymentConfirmation.style.display = 'block';
  });
}

function renderProductPage() {
  const detailContainer = document.getElementById('productDetail');
  if (!detailContainer) return;

  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get('id')) || 1;
  const product = PRODUCTS.find((item) => item.id === id) || PRODUCTS[0];

  detailContainer.innerHTML = `
    <div class="product-grid-detail">
      <div class="detail-image" style="background-image:url('${product.img}')">
        ${product.tag ? `<span class="product-tag ${product.tag === 'LIMITED' ? 'limited' : product.tag === 'BESTSELLER' ? 'bestseller' : ''}">${product.tag}</span>` : ''}
      </div>
      <div class="detail-info">
        <a href="shop.html" class="small-link">← BACK TO SHOP</a>
        <p class="eyebrow accent">${product.color}</p>
        <h1>${product.name}</h1>
        <p class="product-price">${formatPrice(product.price)}</p>
        <p class="product-desc">${product.desc}</p>
        <div class="size-block">
          <p class="size-label">SIZE</p>
          <div class="size-options">${product.sizes.map((size) => `
            <button type="button" class="size-button" data-size="${size}">${size}</button>
          `).join('')}</div>
          <p class="size-hint" id="sizeHint">Please select a size</p>
        </div>
        <button class="button button-primary" id="addToCartButton" type="button">ADD TO BAG</button>
        <p class="product-note">Free shipping on orders over $150. 30-day returns.</p>
      </div>
    </div>
  `;

  const sizeButtons = detailContainer.querySelectorAll('.size-button');
  const sizeHint = detailContainer.querySelector('#sizeHint');
  const addButton = detailContainer.querySelector('#addToCartButton');
  let selectedSize = '';

  sizeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      sizeButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');
      selectedSize = button.dataset.size || '';
      if (sizeHint) {
        sizeHint.style.opacity = '0';
      }
    });
  });

  if (addButton) {
    addButton.addEventListener('click', () => {
      if (!selectedSize) {
        if (sizeHint) {
          sizeHint.style.opacity = '1';
        }
        return;
      }
      addToCart(product.id, selectedSize);
      addButton.textContent = 'ADDED TO BAG ✓';
      setTimeout(() => {
        addButton.textContent = 'ADD TO BAG';
      }, 1600);
    });
  }
}

function bindQuickAddButtons() {
  document.querySelectorAll('.quick-add').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      const productId = Number(button.dataset.productId || '0');
      if (!productId) return;
      addToCart(productId);
      button.textContent = 'ADDED TO BAG ✓';
      button.style.backgroundColor = 'var(--accent)';
      button.style.color = 'var(--accent-foreground)';
      setTimeout(() => {
        button.textContent = 'QUICK ADD';
        button.style.backgroundColor = 'rgba(14, 14, 14, 0.9)';
        button.style.color = 'var(--text)';
      }, 1500);
    });
  });
}

function initPages() {
  updateBagCount();
  initMobileMenu();
  initMegaMenu();
  initThemeToggle();
  initNewsletter();
  initContactForm();
  bindQuickAddButtons();

  const page = document.body.dataset.page;
  if (page === 'shop') {
    renderShopPage();
  } else if (page === 'collection') {
    renderCollectionPage();
  } else if (page === 'cart') {
    renderCartPage();
  } else if (page === 'payment') {
    renderPaymentPage();
  } else if (page === 'product') {
    renderProductPage();
  }
}

window.addEventListener('DOMContentLoaded', initPages);
