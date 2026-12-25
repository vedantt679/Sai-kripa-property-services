// Sai Krapa Property Services — site behaviour
// Business WhatsApp: wa.me/919575957549

const WHATSAPP_NUMBER = '919575957549';

const buyerServices = [
  { name: 'Ownership Verification', icon: 'fa-user-check', description: 'Confirm the seller is the lawful owner before you commit.' },
  { name: 'Registry Verification', icon: 'fa-file-contract', description: 'Check registration records and past transactions for the property.' },
  { name: 'RERA Verification', icon: 'fa-building-shield', description: 'Verify RERA registration and project approvals with confidence.' },
  { name: 'Legal Due Diligence', icon: 'fa-scale-balanced', description: 'A thorough legal review of documents, disputes and encumbrances.' },
  { name: 'Site Inspection', icon: 'fa-magnifying-glass-location', description: 'An on-ground inspection of the property, boundaries and surroundings.' },
  { name: 'Drone Survey', icon: 'fa-helicopter', description: 'Aerial survey imagery to understand the plot and its neighbourhood.' },
  { name: 'ROI Assessment', icon: 'fa-chart-line', description: 'An assessment of rental yield and appreciation potential.' },
  { name: 'NRI Property Assistance', icon: 'fa-earth-asia', description: 'End-to-end assistance for NRIs buying or managing property in India.' }
];

const sellerServices = [
  { name: 'Property Photography', icon: 'fa-camera', description: 'Professional photographs that present your property at its best.' },
  { name: 'Drone Videography', icon: 'fa-video', description: 'Stunning aerial video tours that make listings stand out.' },
  { name: 'Facebook Marketing', icon: 'fa-brands fa-facebook', description: 'Targeted Facebook campaigns to reach serious local buyers.' },
  { name: 'Instagram Marketing', icon: 'fa-brands fa-instagram', description: 'Reels and posts that showcase your property to a wider audience.' },
  { name: 'Lead Generation', icon: 'fa-bullhorn', description: 'Qualified enquiries from buyers actively looking in your area.' },
  { name: 'Buyer Screening', icon: 'fa-user-check', description: 'We screen enquiries so you only meet genuine, ready buyers.' },
  { name: 'Negotiation Support', icon: 'fa-handshake', description: 'Experienced support to help you achieve the right price.' },
  { name: 'Deal Management', icon: 'fa-folder-open', description: 'We manage paperwork and coordination through to closure.' }
];

let cart = [];

const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCartBtn = document.getElementById('closeCart');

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

function renderServices(id, list) {
  const container = document.getElementById(id);
  if (!container) return;
  container.innerHTML = list.map((service) => `
    <article class="card">
      <div class="card-icon"><i class="${service.icon.startsWith('fa-brands') ? service.icon : 'fas ' + service.icon}" aria-hidden="true"></i></div>
      <h3>${service.name}</h3>
      <p>${service.description}</p>
      <button type="button" class="add-btn" data-service="${service.name}">
        <i class="fas fa-cart-plus" aria-hidden="true"></i> Add to Cart
      </button>
    </article>`).join('');

  container.querySelectorAll('.add-btn').forEach((button) => {
    button.addEventListener('click', () => {
      addCart(button.dataset.service);
      const original = button.innerHTML;
      button.classList.add('added');
      button.innerHTML = '<i class="fas fa-check" aria-hidden="true"></i> Added';
      setTimeout(() => {
        button.classList.remove('added');
        button.innerHTML = original;
      }, 1400);
    });
  });
}

function addCart(service) {
  cart.push(service);
  renderCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  renderCart();
}

function renderCart() {
  const count = document.getElementById('cartCount');
  const badge = document.getElementById('cart');
  const items = document.getElementById('cartItems');
  if (count) count.textContent = cart.length;
  if (badge) badge.textContent = cart.length;
  if (!items) return;

  if (cart.length === 0) {
    items.innerHTML = '<p class="cart-empty">Your cart is empty. Add a buyer or seller service to get started.</p>';
    return;
  }

  items.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <span>${item}</span>
      <button type="button" data-remove="${index}" aria-label="Remove ${item} from cart">Remove</button>
    </div>`).join('');

  items.querySelectorAll('[data-remove]').forEach((button) => {
    button.addEventListener('click', () => removeItem(Number(button.dataset.remove)));
  });
}

function checkoutWhatsApp() {
  const name = document.getElementById('cname').value.trim();
  const phone = document.getElementById('cphone').value.trim();
  const location = document.getElementById('plocation').value.trim();
  const requirements = document.getElementById('req').value.trim();

  if (!name || !phone) {
    alert('Please enter your name and phone number before checkout.');
    return;
  }
  if (cart.length === 0) {
    alert('Your cart is empty. Please add at least one service.');
    return;
  }

  const message = [
    'Hello Sai Krapa Property Services, I would like to enquire about these services:',
    '',
    'Name: ' + name,
    'Phone: ' + phone,
    'Services: ' + cart.join(', '),
    'Property Location: ' + (location || '-'),
    'Requirements: ' + (requirements || '-')
  ].join('\n');

  window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message), '_blank');
}

renderServices('buyer-services', buyerServices);
renderServices('seller-services', sellerServices);
renderCart();

// Animated counters, started when the stats section scrolls into view.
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
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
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

// Lead form: save locally and open WhatsApp with the enquiry ready to send.
const leadForm = document.getElementById('leadForm');
if (leadForm) {
  leadForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(leadForm).entries());
    try {
      localStorage.setItem('lead_' + Date.now(), JSON.stringify(data));
    } catch (error) {
      // Local storage may be unavailable; the WhatsApp enquiry still goes ahead.
    }

    const labels = {
      name: 'Full Name', mobile: 'Mobile Number', whatsapp: 'WhatsApp Number',
      email: 'Email', city: 'City', country: 'Country', role: 'Buyer or Seller',
      ptype: 'Property Type', location: 'Property Location', budget: 'Budget',
      price: 'Expected Selling Price', service: 'Service Required', message: 'Message'
    };
    const lines = Object.keys(labels)
      .filter((key) => data[key] && String(data[key]).trim() !== '')
      .map((key) => labels[key] + ': ' + data[key]);

    const message = 'Hello Sai Krapa Property Services, I would like to enquire.\n\n' + lines.join('\n');
    window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message), '_blank');
  });
}

const yearElement = document.getElementById('year');
if (yearElement) yearElement.textContent = new Date().getFullYear();
