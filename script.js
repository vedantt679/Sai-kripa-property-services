// Sai Krapa Property Services — Property Services Shop
// Orders are sent via WhatsApp: wa.me/919575957549
// Prices are indicative "starting from" prices; final quote confirmed on WhatsApp.

const WHATSAPP_NUMBER = '919575957549';

const CATEGORY_LABELS = {
  buyer: 'Buyer Services',
  seller: 'Seller Services',
  verification: 'Verification', pg: 'PG & Hostel Marketing', digital: 'Digital Marketing', rentals: 'Hostel & PG Rentals'
};

const PRODUCTS = [
  {
    id: 'property-verification',
    name: 'Property Verification',
    category: 'verification',
    price: 2999,
    icon: 'fa-file-circle-check',
    description: 'Complete verification of ownership, documents and approvals before you buy — so there are no surprises later.'
  },
  {
    id: 'title-document-check',
    name: 'Title & Document Check',
    category: 'verification',
    price: 1999,
    icon: 'fa-file-contract',
    description: 'A careful check of title chain, registry records and key documents for the property you are considering.'
  },
  {
    id: 'site-visit-assistance',
    name: 'Site Visit Assistance',
    category: 'buyer',
    price: 999,
    icon: 'fa-location-dot',
    description: 'We accompany you on site, check the plot or flat on the ground, and help you ask the right questions.'
  },
  {
    id: 'buyer-consultation',
    name: 'Buyer Consultation',
    category: 'buyer',
    price: 0,
    icon: 'fa-comments',
    description: 'A free consultation to understand your budget, preferred areas and the safest way to buy.'
  },
  {
    id: 'property-marketing',
    name: 'Property Marketing',
    category: 'seller',
    price: 4999,
    icon: 'fa-bullhorn',
    description: 'End-to-end marketing of your property to serious buyers across Bhopal, online and offline.'
  },
  {
    id: 'listing-photography',
    name: 'Listing & Photography',
    category: 'seller',
    price: 2499,
    icon: 'fa-camera',
    description: 'A professional listing with quality photographs that present your property at its best.'
  },
  {
    id: 'seller-consultation',
    name: 'Seller Consultation',
    category: 'seller',
    price: 0,
    icon: 'fa-handshake',
    description: 'A free consultation on pricing, timing and the best way to sell your property.'
  },
  {
    id: 'agreement-drafting-help',
    name: 'Agreement Drafting Help',
    category: 'buyer',
    price: 1499,
    icon: 'fa-pen-to-square',
    description: 'Help drafting a clear, fair sale agreement that protects your interests before you sign.'
  },
  {
    id: 'registration-assistance',
    name: 'Registration Assistance',
    category: 'buyer',
    price: 3999,
    icon: 'fa-stamp',
    description: 'Guidance and on-ground assistance through the registration process at the sub-registrar office.'
  },
  {
    id: 'loan-assistance',
    name: 'Loan Assistance',
    category: 'buyer',
    price: 1999,
    icon: 'fa-building-columns',
    description: 'Help comparing home-loan options, preparing documents and following up with the bank.'
  },
  {
    id: 'valuation-report',
    name: 'Valuation Report',
    category: 'verification',
    price: 2499,
    icon: 'fa-chart-line',
    description: 'A fair-market valuation report so you know what the property is really worth before you negotiate.'
  },
  {
    id: 'nri-property-care',
    name: 'NRI Property Care',
    category: 'seller',
    price: 5999,
    icon: 'fa-earth-asia',
    description: 'Property care, verification and sale assistance for NRIs who cannot be in Bhopal in person.'
  }, { id: 'pg-hostel-marketing', name: 'PG & Hostel Marketing', category: 'seller', price: 0, icon: 'fa-bullhorn', description: 'Digital marketing for PGs and hostels in Bhopal: listings, photos, social media and enquiry support to fill beds faster. Free consultation; final quote confirmed on WhatsApp.' }, { id: 'pg-starter', name: 'PG & Hostel Marketing — Starter (Monthly)', category: 'pg', price: 4999, icon: 'fa-bed', description: '₹4,999/month. Google Business Profile setup and management, 8 Instagram posts and WhatsApp enquiry setup for your PG or hostel.' }, { id: 'pg-growth', name: 'PG & Hostel Marketing — Growth (Monthly)', category: 'pg', price: 9999, icon: 'fa-chart-line', description: '₹9,999/month. Everything in Starter, plus Google Ads management, 12 Instagram posts, 4 reels and a monthly report. Ad spend is extra.' }, { id: 'pg-premium', name: 'PG & Hostel Marketing — Premium (Monthly)', category: 'pg', price: 14999, icon: 'fa-crown', description: '₹14,999/month. Everything in Growth, plus an admission-season campaign and a lead follow-up system. Ad spend is extra.' }, { id: 'digital-starter', name: 'Digital Marketing — Starter (Monthly)', category: 'digital', price: 9999, icon: 'fa-bullhorn', description: '₹9,999/month for local businesses: social media management with 12 posts and Google Business Profile management.' }, { id: 'digital-growth', name: 'Digital Marketing — Growth (Monthly)', category: 'digital', price: 19999, icon: 'fa-rocket', description: '₹19,999/month. Everything in Starter, plus SEO and Google/Meta Ads management. Ad spend is extra.' }, { id: 'digital-premium', name: 'Digital Marketing — Premium (Monthly)', category: 'digital', price: 29999, icon: 'fa-gem', description: '₹29,999/month. Full marketing funnel, landing page and weekly reporting for local businesses. Ad spend is extra.' }, { id: 'narmada-girls-single', name: 'Narmada Bhawan Girls PG — Single Room with Food', category: 'rentals', price: 8000, icon: 'fa-bed', description: 'Starting from approx. ₹8,000/month, food included. Single room at Narmada Bhawan Girls PG, Kolar Road, Bhopal, near LN Medical College and JK Hospital. Final rent and availability confirmed on WhatsApp.' }, { id: 'narmada-girls-double', name: 'Narmada Bhawan Girls PG — Double Sharing with Food', category: 'rentals', price: 6000, icon: 'fa-user-group', description: 'Starting from ₹6,000/month, food included. Double-sharing room at Narmada Bhawan Girls PG, Kolar Road, Bhopal, near LN Medical College and JK Hospital. Final rent and availability confirmed on WhatsApp.' }, { id: 'narmada-girls-triple', name: 'Narmada Bhawan Girls PG — Triple Sharing with Food', category: 'rentals', price: 5000, icon: 'fa-users', description: 'Starting from ₹5,000/month, food included. Triple-sharing room at Narmada Bhawan Girls PG, Kolar Road, Bhopal, near LN Medical College and JK Hospital. Final rent and availability confirmed on WhatsApp.' }, { id: 'pg-room-finding', name: 'PG Room Finding Service', category: 'rentals', price: 0, icon: 'fa-magnifying-glass-location', description: 'Free consultation. Tell us your budget and preferred area around Kolar Road, Bhopal, near LN Medical College and JK Hospital, and we will help you find a suitable PG or hostel room. Enquire on WhatsApp.' }, { id: 'boys-hostel-enquiry', name: 'Hostel/PG for Boys — Enquiry', category: 'rentals', price: 0, icon: 'fa-building', description: 'Free enquiry for boys hostel and PG options around Kolar Road, Bhopal, near LN Medical College and JK Hospital. Share your budget and move-in date on WhatsApp; options and final rent confirmed on WhatsApp.' }, { id: 'working-women-pg', name: 'Monthly PG Stay for Working Women', category: 'rentals', price: 6500, icon: 'fa-briefcase', description: 'Starting from ₹6,500/month. Monthly PG stay for working women on Kolar Road, Bhopal, near LN Medical College and JK Hospital. Ask on WhatsApp whether food is included; final rent and availability confirmed on WhatsApp.' } ]; // Cart: { productId: quantity }
let cart = {};
let activeFilter = 'all';
let searchTerm = '';

const productGrid = document.getElementById('productGrid');
const noResults = document.getElementById('noResults');
const resultsInfo = document.getElementById('resultsInfo');
const searchInput = document.getElementById('searchInput');
const cartBtn = document.getElementById('cartBtn');
const cartBadge = document.getElementById('cartBadge');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCartBtn = document.getElementById('closeCart');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');
const checkoutForm = document.getElementById('checkoutForm');
const toast = document.getElementById('toast');

function formatINR(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}

function priceLabel(product) {
  if (product.price === 0) return '<span class="price-value price-free">Free</span>';
  return '<span class="price-from">Starting from</span><span class="price-value">' + formatINR(product.price) + '</span>';
}

function visibleProducts() {
  return PRODUCTS.filter((product) => {
    const matchesFilter = activeFilter === 'all' || product.category === activeFilter;
    const haystack = (product.name + ' ' + product.description + ' ' + CATEGORY_LABELS[product.category]).toLowerCase();
    return matchesFilter && haystack.includes(searchTerm);
  });
}

function renderProducts() {
  const list = visibleProducts();
  productGrid.innerHTML = list.map((product) => `
    <article class="product-card">
      <div class="product-media">
        <i class="fas ${product.icon} product-icon" aria-hidden="true"></i>
        <span class="product-category">${CATEGORY_LABELS[product.category]}</span>
      </div>
      <div class="product-body">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-price">${priceLabel(product)}</div>
        <button type="button" class="add-button" data-add="${product.id}">
          <i class="fas fa-cart-plus" aria-hidden="true"></i> Add to Cart
        </button>
      </div>
    </article>`).join('');

  noResults.hidden = list.length !== 0;
  resultsInfo.textContent = 'Showing ' + list.length + ' of ' + PRODUCTS.length + ' services';

  productGrid.querySelectorAll('[data-add]').forEach((button) => {
    button.addEventListener('click', () => {
      addToCart(button.dataset.add);
      const original = button.innerHTML;
      button.classList.add('added');
      button.innerHTML = '<i class="fas fa-check" aria-hidden="true"></i> Added to Cart';
      setTimeout(() => {
        button.classList.remove('added');
        button.innerHTML = original;
      }, 1300);
    });
  });
}

function cartEntries() {
  return Object.keys(cart)
    .map((id) => ({ product: PRODUCTS.find((p) => p.id === id), qty: cart[id] }))
    .filter((entry) => entry.product && entry.qty > 0);
}

function cartCount() {
  return cartEntries().reduce((sum, entry) => sum + entry.qty, 0);
}

function cartTotal() {
  return cartEntries().reduce((sum, entry) => sum + entry.product.price * entry.qty, 0);
}

let toastTimer;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  requestAnimationFrame(() => toast.classList.add('show'));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => { toast.hidden = true; }, 260);
  }, 2200);
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  renderCart();
  const product = PRODUCTS.find((p) => p.id === id);
  showToast(product.name + ' added to your cart');
  if (cartBadge) {
    cartBadge.classList.remove('bump');
    void cartBadge.offsetWidth;
    cartBadge.classList.add('bump');
  }
}

function setQty(id, qty) {
  if (qty <= 0) delete cart[id];
  else cart[id] = qty;
  renderCart();
}

function renderCart() {
  const entries = cartEntries();
  const count = cartCount();
  if (cartBadge) cartBadge.textContent = count;
  if (cartCountEl) cartCountEl.textContent = count;
  if (cartTotalEl) cartTotalEl.textContent = formatINR(cartTotal());

  if (entries.length === 0) {
    cartItemsEl.innerHTML = '<div class="cart-empty"><i class="fas fa-cart-shopping" aria-hidden="true"></i>Your cart is empty.<br>Add a service from the shop to get started.</div>';
    return;
  }

  cartItemsEl.innerHTML = entries.map(({ product, qty }) => `
    <div class="cart-line">
      <div class="cart-line-top">
        <div>
          <div class="cart-line-name">${product.name}</div>
          <div class="cart-line-unit">${product.price === 0 ? 'Free' : 'Starting from ' + formatINR(product.price)} · ${CATEGORY_LABELS[product.category]}</div>
        </div>
        <button type="button" class="cart-line-remove" data-remove="${product.id}">Remove</button>
      </div>
      <div class="cart-line-bottom">
        <span class="qty-control">
          <button type="button" data-dec="${product.id}" aria-label="Decrease quantity of ${product.name}">−</button>
          <span class="qty-value">${qty}</span>
          <button type="button" data-inc="${product.id}" aria-label="Increase quantity of ${product.name}">+</button>
        </span>
        <span class="cart-line-total">${product.price === 0 ? 'Free' : formatINR(product.price * qty)}</span>
      </div>
    </div>`).join('');

  cartItemsEl.querySelectorAll('[data-inc]').forEach((button) => {
    button.addEventListener('click', () => setQty(button.dataset.inc, (cart[button.dataset.inc] || 0) + 1));
  });
  cartItemsEl.querySelectorAll('[data-dec]').forEach((button) => {
    button.addEventListener('click', () => setQty(button.dataset.dec, (cart[button.dataset.dec] || 0) - 1));
  });
  cartItemsEl.querySelectorAll('[data-remove]').forEach((button) => {
    button.addEventListener('click', () => setQty(button.dataset.remove, 0));
  });
}

function openCart() {
  cartSidebar.classList.add('active');
  cartSidebar.setAttribute('aria-hidden', 'false');
  if (cartOverlay) cartOverlay.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartSidebar.classList.remove('active');
  cartSidebar.setAttribute('aria-hidden', 'true');
  if (cartOverlay) cartOverlay.hidden = true;
  document.body.style.overflow = '';
}

if (cartBtn) cartBtn.addEventListener('click', openCart);
if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeCart();
});

// Category filter tabs
document.querySelectorAll('.filter-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    activeFilter = tab.dataset.filter;
    document.querySelectorAll('.filter-tab').forEach((other) => {
      const isActive = other === tab;
      other.classList.toggle('is-active', isActive);
      other.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
    renderProducts();
  });
});

// Search
if (searchInput) {
  searchInput.addEventListener('input', () => {
    searchTerm = searchInput.value.trim().toLowerCase();
    renderProducts();
  });
}

// Checkout: send the order via WhatsApp
if (checkoutForm) {
  checkoutForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const entries = cartEntries();
    if (entries.length === 0) {
      alert('Your cart is empty. Please add at least one service before checkout.');
      return;
    }
    const name = document.getElementById('cname').value.trim();
    const phone = document.getElementById('cphone').value.trim();
    const location = document.getElementById('plocation').value.trim();
    const notes = document.getElementById('req').value.trim();
    if (!name || !phone) {
      alert('Please enter your name and phone number.');
      return;
    }

    const lines = entries.map(({ product, qty }, index) => {
      const priceText = product.price === 0 ? 'Free' : 'starting from ' + formatINR(product.price);
      const lineTotal = product.price === 0 ? 'Free' : formatINR(product.price * qty);
      return (index + 1) + '. ' + product.name + ' x ' + qty + ' (' + priceText + ') = ' + lineTotal;
    });

    const message = [
      'Hello Sai Krapa Property Services, I would like to order these services:',
      '',
      ...lines,
      '',
      'Indicative subtotal: ' + formatINR(cartTotal()) + ' (final quote to be confirmed)',
      '',
      'Name: ' + name,
      'Phone: ' + phone,
      'Property Location: ' + (location || '-'),
      'Notes: ' + (notes || '-')
    ].join('\n');

    window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message), '_blank');
  });
}

// Animated trust counters
function animateCounter(element) {
  const target = Number(element.dataset.target) || 0;
  const duration = 1400;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    element.textContent = Math.round(target * (1 - Math.pow(1 - progress, 3)));
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const counters = document.querySelectorAll('.counter');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((observed) => {
    observed.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach((counter) => observer.observe(counter));
} else {
  counters.forEach(animateCounter);
}

const yearElement = document.getElementById('year');
if (yearElement) yearElement.textContent = new Date().getFullYear();

renderProducts();
renderCart();
