// Products Data with designer info and limited edition
const products = [
  {
    id: 1,
    name: "Bestia Ryodan",
    sku: "best01",
    price: 5400,
    badge: "Хит",
    designer: "Артём Рыков",
    brand: "BESTIA",
    edition: 150,
    soldCount: 127,
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop&sat=-100",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop&brightness=0.8"
    ],
    description: "Демисезонная куртка бомбер оверсайз из плотной водоотталкивающей ткани. Капюшон неформальной куртки отстегивается и можно её носить вместе с худи. Демисезонный бомбер для подростка очень объемный с утеплителем 150 гр. на м, что дает возможность гулять в нем при температуре от -10 до +10. Нефор куртка подойдет для современного подростка, который увлекается аниме, японским минимализмом и альт стиль."
  },
  {
    id: 2,
    name: "Bestia Lips",
    sku: "best08",
    price: 5400,
    badge: null,
    designer: "Артём Рыков",
    brand: "BESTIA",
    edition: 100,
    soldCount: 43,
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=800&fit=crop&sat=-100",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=800&fit=crop&brightness=0.8"
    ],
    description: "Стильная куртка с уникальным принтом губ. Выполнена из плотного материала, идеально подходит для демисезонного периода. Оверсайз крой обеспечивает комфорт и свободу движений."
  },
  {
    id: 3,
    name: "Dark Spider Hoodie",
    sku: "hood03",
    price: 3200,
    badge: "Новинка",
    designer: "Мария Тень",
    brand: "DARK SPIDER",
    edition: 200,
    soldCount: 67,
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=800&fit=crop&sat=-100",
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=800&fit=crop&brightness=0.8"
    ],
    description: "Худи с принтом паука на спине. Мягкий хлопок с начесом, удобный капюшон и карман-кенгуру. Идеально для повседневной носки в альтернативном стиле."
  },
  {
    id: 4,
    name: "Chain Cargo Pants",
    sku: "pant04",
    price: 4100,
    badge: null,
    designer: "Денис Волков",
    brand: "CHAIN GANG",
    edition: 80,
    soldCount: 52,
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=800&fit=crop&sat=-100",
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=800&fit=crop&brightness=0.8"
    ],
    description: "Карго штаны с цепями и множеством карманов. Широкий крой, плотный хлопок. Декоративные цепи съемные. Идеальное дополнение к любому нефор образу."
  },
  {
    id: 5,
    name: "Gothic Ring Set",
    sku: "acc05",
    price: 1800,
    badge: "-20%",
    designer: "Алина Ворон",
    brand: "GOTHIC SILVER",
    edition: 300,
    soldCount: 234,
    images: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=800&fit=crop&sat=-100",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=800&fit=crop&brightness=0.8"
    ],
    description: "Набор из 5 колец в готическом стиле. Черненое серебро, различные размеры и дизайны. Черепа, кресты и кельтские узоры."
  },
  {
    id: 6,
    name: "Skull Chain Necklace",
    sku: "acc06",
    price: 2400,
    badge: null,
    designer: "Алина Ворон",
    brand: "GOTHIC SILVER",
    edition: 120,
    soldCount: 89,
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=800&fit=crop&sat=-100",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=800&fit=crop&brightness=0.8"
    ],
    description: "Цепочка с подвеской в виде черепа. Длина цепи 60 см, регулируется. Качественный сплав с черным покрытием."
  }
];

// Cart State
let cart = [];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const productModal = document.getElementById('productModal');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalBack = document.getElementById('modalBack');
const modalMainImage = document.getElementById('modalMainImage');
const modalThumbnails = document.getElementById('modalThumbnails');
const modalTitle = document.getElementById('modalTitle');
const modalSku = document.getElementById('modalSku');
const modalMeta = document.getElementById('modalMeta');
const modalPrice = document.getElementById('modalPrice');
const modalSizeSelect = document.getElementById('modalSizeSelect');
const modalDescription = document.getElementById('modalDescription');
const modalAddToCart = document.getElementById('modalAddToCart');
const galleryPrev = document.getElementById('galleryPrev');
const galleryNext = document.getElementById('galleryNext');

const cartButton = document.getElementById('cartButton');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');
const cartItems = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartFooter = document.getElementById('cartFooter');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');

let currentProduct = null;
let currentImageIndex = 0;

// Render Products
function renderProducts() {
  productsGrid.innerHTML = products.map(product => {
    const remaining = product.edition - product.soldCount;
    return `
    <div class="product-card" data-id="${product.id}">
      <div class="product-image">
        <img src="${product.images[0]}" alt="${product.name}">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
      </div>
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <span class="product-sku">${product.sku}</span>
        <div class="product-meta">
          <span class="product-designer">${product.brand}</span>
          <span class="product-edition">Осталось: ${remaining} из ${product.edition}</span>
        </div>
        <div class="product-footer">
          <span class="product-price">${formatPrice(product.price)}</span>
          <button class="product-btn" onclick="event.stopPropagation(); quickAddToCart(${product.id})">В корзину</button>
        </div>
      </div>
    </div>
  `}).join('');

  // Add click handlers
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', () => {
      const productId = parseInt(card.dataset.id);
      openProductModal(productId);
    });
  });
}

// Format Price
function formatPrice(price) {
  return price.toLocaleString('ru-RU') + ' р.';
}

// Open Product Modal
function openProductModal(productId) {
  currentProduct = products.find(p => p.id === productId);
  if (!currentProduct) return;

  currentImageIndex = 0;
  const remaining = currentProduct.edition - currentProduct.soldCount;
  
  modalTitle.textContent = currentProduct.name;
  modalSku.textContent = currentProduct.sku;
  modalPrice.textContent = formatPrice(currentProduct.price);
  modalDescription.textContent = currentProduct.description;
  modalMainImage.src = currentProduct.images[0];
  modalMainImage.alt = currentProduct.name;

  // Render meta info (designer, edition)
  modalMeta.innerHTML = `
    <div class="modal-meta-item">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
      <span>Дизайнер: <strong>${currentProduct.designer}</strong> (${currentProduct.brand})</span>
    </div>
    <div class="modal-meta-item">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/>
        <path d="M2 17l10 5 10-5"/>
        <path d="M2 12l10 5 10-5"/>
      </svg>
      <span>Лимитированный тираж: <strong>${remaining} из ${currentProduct.edition}</strong></span>
    </div>
    <div class="modal-meta-item modal-meta-original">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
        <polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
      <span>100% авторский оригинал</span>
    </div>
  `;

  // Render thumbnails
  modalThumbnails.innerHTML = currentProduct.images.map((img, index) => `
    <div class="thumbnail ${index === 0 ? 'active' : ''}" data-index="${index}">
      <img src="${img}" alt="${currentProduct.name}">
    </div>
  `).join('');

  // Add thumbnail click handlers
  document.querySelectorAll('.thumbnail').forEach(thumb => {
    thumb.addEventListener('click', () => {
      currentImageIndex = parseInt(thumb.dataset.index);
      updateGallery();
    });
  });

  productModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

// Close Product Modal
function closeProductModal() {
  productModal.classList.remove('active');
  document.body.style.overflow = '';
  currentProduct = null;
}

// Update Gallery
function updateGallery() {
  if (!currentProduct) return;
  
  modalMainImage.src = currentProduct.images[currentImageIndex];
  
  document.querySelectorAll('.thumbnail').forEach((thumb, index) => {
    thumb.classList.toggle('active', index === currentImageIndex);
  });
}

// Gallery Navigation
function nextImage() {
  if (!currentProduct) return;
  currentImageIndex = (currentImageIndex + 1) % currentProduct.images.length;
  updateGallery();
}

function prevImage() {
  if (!currentProduct) return;
  currentImageIndex = (currentImageIndex - 1 + currentProduct.images.length) % currentProduct.images.length;
  updateGallery();
}

// Quick Add to Cart
function quickAddToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  
  addToCart(product, 'M/46/160см');
}

// Add to Cart from Modal
function addToCartFromModal() {
  if (!currentProduct) return;
  
  const size = modalSizeSelect.value;
  addToCart(currentProduct, size);
  closeProductModal();
  openCart();
}

// Add to Cart
function addToCart(product, size) {
  const existingItem = cart.find(item => item.id === product.id && item.size === size);
  
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      sku: product.sku,
      price: product.price,
      image: product.images[0],
      size: size,
      quantity: 1
    });
  }
  
  updateCart();
}

// Remove from Cart
function removeFromCart(id, size) {
  cart = cart.filter(item => !(item.id === id && item.size === size));
  updateCart();
}

// Update Quantity
function updateQuantity(id, size, delta) {
  const item = cart.find(item => item.id === id && item.size === size);
  if (!item) return;
  
  item.quantity += delta;
  
  if (item.quantity <= 0) {
    removeFromCart(id, size);
  } else {
    updateCart();
  }
}

// Update Cart UI
function updateCart() {
  // Update cart count
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;
  
  // Update cart items
  if (cart.length === 0) {
    cartItems.innerHTML = '';
    cartEmpty.classList.add('active');
    cartFooter.classList.add('hidden');
  } else {
    cartEmpty.classList.remove('active');
    cartFooter.classList.remove('hidden');
    
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-image">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-details">Размер: ${item.size}<br>${item.sku}</div>
          <div class="cart-item-controls">
            <button class="quantity-btn" onclick="updateQuantity(${item.id}, '${item.size}', -1)">−</button>
            <span class="cart-item-quantity">${item.quantity}</span>
            <button class="quantity-btn" onclick="updateQuantity(${item.id}, '${item.size}', 1)">+</button>
          </div>
        </div>
        <div class="cart-item-right">
          <span class="cart-item-price">${formatPrice(item.price * item.quantity)}</span>
          <button class="cart-item-remove" onclick="removeFromCart(${item.id}, '${item.size}')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="15" y1="9" x2="9" y2="15"/>
              <line x1="9" y1="9" x2="15" y2="15"/>
            </svg>
          </button>
        </div>
      </div>
    `).join('');
    
    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = formatPrice(total);
  }
}

// Open/Close Cart
function openCart() {
  cartSidebar.classList.add('active');
  cartOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartSidebar.classList.remove('active');
  cartOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

// Mobile menu toggle
function toggleMobileMenu() {
  mobileNav.classList.toggle('active');
  mobileMenuBtn.classList.toggle('active');
}

// Close mobile menu on link click
document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('active');
    mobileMenuBtn.classList.remove('active');
  });
});

// Event Listeners
modalOverlay.addEventListener('click', closeProductModal);
modalClose.addEventListener('click', closeProductModal);
modalBack.addEventListener('click', closeProductModal);
galleryNext.addEventListener('click', nextImage);
galleryPrev.addEventListener('click', prevImage);
modalAddToCart.addEventListener('click', addToCartFromModal);

cartButton.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

mobileMenuBtn.addEventListener('click', toggleMobileMenu);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (productModal.classList.contains('active')) {
      closeProductModal();
    }
    if (cartSidebar.classList.contains('active')) {
      closeCart();
    }
    if (mobileNav.classList.contains('active')) {
      toggleMobileMenu();
    }
  }
  if (productModal.classList.contains('active')) {
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
  }
});

// Newsletter form
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Спасибо за подписку! Скидка 10% отправлена на вашу почту.');
  e.target.reset();
});

// Header scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const header = document.getElementById('header');
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.5)';
  } else {
    header.style.boxShadow = 'none';
  }
  
  lastScroll = currentScroll;
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Initialize
renderProducts();
updateCart();
