const products = [
  {
    id: 1,
    name: "Джемпер Butterfly Veil",
    sku: "BV-101",
    price: 7890,
    badge: "NEW",
    designer: "Мария Тень",
    brand: "DARK SPIDER",
    edition: 90,
    soldCount: 34,
    sizes: ["S", "M", "L"],
    images: ["/products/item-1/1.jpg", "/products/item-1/2.jpg", "/products/item-1/3.jpg"],
    description:
      "Полупрозрачный джемпер свободного кроя с нарочито рваными краями и контрастным принтом бабочек. Легко садится поверх топа, рубашки или платья-комбинации и собирает готовый grunge-образ без лишних деталей.",
  },
  {
    id: 2,
    name: "Джинсы Teddy Chain",
    sku: "TC-214",
    price: 12490,
    badge: "NEW",
    designer: "Денис Волков",
    brand: "CHAIN GANG",
    edition: 60,
    soldCount: 17,
    sizes: ["S", "M", "L"],
    images: ["/products/item-2/1.jpg", "/products/item-2/2.jpg", "/products/item-2/3.jpg"],
    description:
      "Широкие джинсы с декоративной сеткой из стразовых цепочек и подвесками teddy bear. Модель акцентная сама по себе: достаточно базового верха и кроссовок, чтобы получить заметный streetwear-комплект.",
  },
  {
    id: 3,
    name: "Свитшот Moon Letters",
    sku: "ML-307",
    price: 6990,
    badge: null,
    designer: "Мария Тень",
    brand: "DARK SPIDER",
    edition: 120,
    soldCount: 45,
    sizes: ["S", "M", "L", "XL"],
    images: ["/products/item-3/1.jpg", "/products/item-3/2.jpg", "/products/item-3/3.jpg"],
    description:
      "Оверсайз-свитшот с крупным графичным принтом и удлиненным рукавом. Плотный трикотаж хорошо держит форму, а расслабленный силуэт подходит как для самостоятельной носки, так и для многослойных сочетаний.",
  },
  {
    id: 4,
    name: "Футболка Thorn Cross",
    sku: "TX-118",
    price: 5590,
    badge: "SALE",
    designer: "Артём Рыков",
    brand: "BESTIA",
    edition: 100,
    soldCount: 43,
    sizes: ["M", "L", "XL"],
    images: ["/products/item-4/1.jpg", "/products/item-4/2.jpg", "/products/item-4/3.jpg"],
    description:
      "Свободная футболка в графитовом оттенке с готическим крестом и эффектом многослойности. Выглядит как уже собранный лук благодаря контрастным длинным рукавам и выразительному фронтальному принту.",
  },
  {
    id: 5,
    name: "Джемпер Spider Dust",
    sku: "SD-509",
    price: 8490,
    badge: "NEW",
    designer: "Алина Ворон",
    brand: "SILVER PULSE",
    edition: 75,
    soldCount: 28,
    sizes: ["S", "M", "L"],
    images: ["/products/item-5/1.jpg", "/products/item-5/2.jpg"],
    description:
      "Фактурный светлый джемпер с distressed-эффектом и контрастным паучьим принтом. Мягкая посадка oversize делает модель удобной для прохладных вечеров и хорошо сочетается с кожей, денимом и мини-юбками.",
  },
  {
    id: 6,
    name: "Кроп-свитер Silver Pulse",
    sku: "SP-612",
    price: 6290,
    badge: null,
    designer: "Алина Ворон",
    brand: "SILVER PULSE",
    edition: 85,
    soldCount: 31,
    sizes: ["XS", "S", "M"],
    images: ["/products/item-6/1.jpg", "/products/item-6/2.jpg"],
    description:
      "Укороченный вязаный свитер с асимметричными потертостями и крупным контрастным логотипом. Подчеркивает талию, хорошо работает с карго, мини и широкими брюками, если нужен более резкий Y2K-силуэт.",
  },
]

let cart = []
let currentProduct = null
let currentImageIndex = 0

const productsGrid = document.getElementById("productsGrid")
const productModal = document.getElementById("productModal")
const modalOverlay = document.getElementById("modalOverlay")
const modalClose = document.getElementById("modalClose")
const modalBack = document.getElementById("modalBack")
const modalMainImage = document.getElementById("modalMainImage")
const modalThumbnails = document.getElementById("modalThumbnails")
const modalTitle = document.getElementById("modalTitle")
const modalSku = document.getElementById("modalSku")
const modalMeta = document.getElementById("modalMeta")
const modalPrice = document.getElementById("modalPrice")
const modalSizeSelect = document.getElementById("modalSizeSelect")
const modalDescription = document.getElementById("modalDescription")
const modalAddToCart = document.getElementById("modalAddToCart")
const galleryPrev = document.getElementById("galleryPrev")
const galleryNext = document.getElementById("galleryNext")
const cartButton = document.getElementById("cartButton")
const cartSidebar = document.getElementById("cartSidebar")
const cartOverlay = document.getElementById("cartOverlay")
const cartClose = document.getElementById("cartClose")
const cartItems = document.getElementById("cartItems")
const cartEmpty = document.getElementById("cartEmpty")
const cartFooter = document.getElementById("cartFooter")
const cartCount = document.getElementById("cartCount")
const cartTotal = document.getElementById("cartTotal")
const mobileMenuBtn = document.getElementById("mobileMenuBtn")
const mobileNav = document.getElementById("mobileNav")
const newsletterForm = document.getElementById("newsletterForm")
const header = document.getElementById("header")

function formatPrice(price) {
  return `${price.toLocaleString("ru-RU")} ₽`
}

function getRemaining(product) {
  return product.edition - product.soldCount
}

function renderProducts() {
  if (!productsGrid) return

  productsGrid.innerHTML = products
    .map((product) => {
      const remaining = getRemaining(product)

      return `
        <div class="product-card" data-id="${product.id}">
          <div class="product-image">
            <img src="${product.images[0]}" alt="${product.name}">
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
          </div>
          <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <span class="product-sku">${product.sku}</span>
            <div class="product-meta">
              <div class="product-meta-line">
                <span class="product-meta-label">Дизайнер:</span>
                <span class="product-meta-value">${product.designer} (${product.brand})</span>
              </div>
              <div class="product-meta-line">
                <span class="product-meta-label">Тираж:</span>
                <span class="product-meta-value">${remaining} из ${product.edition}</span>
              </div>
              <div class="product-meta-line product-meta-original">
                <span class="product-meta-value">100% авторский оригинал</span>
              </div>
            </div>
            <div class="product-footer">
              <span class="product-price">${formatPrice(product.price)}</span>
              <button class="product-btn" onclick="event.stopPropagation(); quickAddToCart(${product.id})">В корзину</button>
            </div>
          </div>
        </div>
      `
    })
    .join("")

  document.querySelectorAll(".product-card").forEach((card) => {
    card.addEventListener("click", () => {
      const productId = Number(card.getAttribute("data-id"))
      openProductModal(productId)
    })
  })
}

function renderSizeOptions(product) {
  if (!modalSizeSelect) return

  modalSizeSelect.innerHTML = product.sizes
    .map((size, index) => `<option value="${size}" ${index === 0 ? "selected" : ""}>${size}</option>`)
    .join("")
}

function openProductModal(productId) {
  currentProduct = products.find((product) => product.id === productId)

  if (!currentProduct || !productModal || !modalMainImage || !modalTitle || !modalSku || !modalMeta || !modalPrice || !modalDescription) {
    return
  }

  currentImageIndex = 0
  const remaining = getRemaining(currentProduct)

  modalTitle.textContent = currentProduct.name
  modalSku.textContent = currentProduct.sku
  modalPrice.textContent = formatPrice(currentProduct.price)
  modalDescription.textContent = currentProduct.description
  modalMainImage.src = currentProduct.images[0]
  modalMainImage.alt = currentProduct.name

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
  `

  renderSizeOptions(currentProduct)

  if (modalThumbnails) {
    modalThumbnails.innerHTML = currentProduct.images
      .map(
        (image, index) => `
          <div class="thumbnail ${index === 0 ? "active" : ""}" data-index="${index}">
            <img src="${image}" alt="${currentProduct.name} ${index + 1}">
          </div>
        `,
      )
      .join("")

    document.querySelectorAll(".thumbnail").forEach((thumb) => {
      thumb.addEventListener("click", () => {
        currentImageIndex = Number(thumb.getAttribute("data-index"))
        updateGallery()
      })
    })
  }

  productModal.classList.add("active")
  document.body.style.overflow = "hidden"
}

function closeProductModal() {
  if (!productModal) return

  productModal.classList.remove("active")
  document.body.style.overflow = ""
  currentProduct = null
}

function updateGallery() {
  if (!currentProduct || !modalMainImage) return

  modalMainImage.src = currentProduct.images[currentImageIndex]

  document.querySelectorAll(".thumbnail").forEach((thumb, index) => {
    thumb.classList.toggle("active", index === currentImageIndex)
  })
}

function nextImage() {
  if (!currentProduct) return
  currentImageIndex = (currentImageIndex + 1) % currentProduct.images.length
  updateGallery()
}

function prevImage() {
  if (!currentProduct) return
  currentImageIndex = (currentImageIndex - 1 + currentProduct.images.length) % currentProduct.images.length
  updateGallery()
}

function addToCart(product, size) {
  const existingItem = cart.find((item) => item.id === product.id && item.size === size)

  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      sku: product.sku,
      price: product.price,
      image: product.images[0],
      size,
      quantity: 1,
    })
  }

  updateCart()
}

function quickAddToCart(productId) {
  const product = products.find((item) => item.id === productId)
  if (!product) return

  addToCart(product, product.sizes[0])
}

function addToCartFromModal() {
  if (!currentProduct || !modalSizeSelect) return

  addToCart(currentProduct, modalSizeSelect.value || currentProduct.sizes[0])
  closeProductModal()
  openCart()
}

function removeFromCart(id, size) {
  cart = cart.filter((item) => !(item.id === id && item.size === size))
  updateCart()
}

function updateQuantity(id, size, delta) {
  const item = cart.find((cartItem) => cartItem.id === id && cartItem.size === size)
  if (!item) return

  item.quantity += delta

  if (item.quantity <= 0) {
    removeFromCart(id, size)
  } else {
    updateCart()
  }
}

function updateCart() {
  if (!cartItems || !cartEmpty || !cartFooter || !cartCount || !cartTotal) return

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  cartCount.textContent = String(totalItems)

  if (cart.length === 0) {
    cartItems.innerHTML = ""
    cartEmpty.classList.add("active")
    cartFooter.classList.add("hidden")
    cartTotal.textContent = "0 ₽"
    return
  }

  cartEmpty.classList.remove("active")
  cartFooter.classList.remove("hidden")

  cartItems.innerHTML = cart
    .map(
      (item) => `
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
            <button class="cart-item-remove" onclick="removeFromCart(${item.id}, '${item.size}')">✕</button>
          </div>
        </div>
      `,
    )
    .join("")

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  cartTotal.textContent = formatPrice(total)
}

function openCart() {
  if (!cartSidebar || !cartOverlay) return

  cartSidebar.classList.add("active")
  cartOverlay.classList.add("active")
  document.body.style.overflow = "hidden"
}

function closeCart() {
  if (!cartSidebar || !cartOverlay) return

  cartSidebar.classList.remove("active")
  cartOverlay.classList.remove("active")
  document.body.style.overflow = ""
}

function toggleMobileMenu() {
  if (!mobileNav || !mobileMenuBtn) return

  mobileNav.classList.toggle("active")
  mobileMenuBtn.classList.toggle("active")
}

document.querySelectorAll(".mobile-nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    if (!mobileNav || !mobileMenuBtn) return

    mobileNav.classList.remove("active")
    mobileMenuBtn.classList.remove("active")
  })
})

if (modalOverlay) modalOverlay.addEventListener("click", closeProductModal)
if (modalClose) modalClose.addEventListener("click", closeProductModal)
if (modalBack) modalBack.addEventListener("click", closeProductModal)
if (galleryNext) galleryNext.addEventListener("click", nextImage)
if (galleryPrev) galleryPrev.addEventListener("click", prevImage)
if (modalAddToCart) modalAddToCart.addEventListener("click", addToCartFromModal)
if (cartButton) cartButton.addEventListener("click", openCart)
if (cartClose) cartClose.addEventListener("click", closeCart)
if (cartOverlay) cartOverlay.addEventListener("click", closeCart)
if (mobileMenuBtn) mobileMenuBtn.addEventListener("click", toggleMobileMenu)

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (productModal?.classList.contains("active")) closeProductModal()
    if (cartSidebar?.classList.contains("active")) closeCart()
    if (mobileNav?.classList.contains("active")) toggleMobileMenu()
  }

  if (productModal?.classList.contains("active")) {
    if (event.key === "ArrowRight") nextImage()
    if (event.key === "ArrowLeft") prevImage()
  }
})

if (newsletterForm) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault()
    alert("Спасибо за подписку! Скидка 15% отправлена на вашу почту.")
    newsletterForm.reset()
  })
}

window.addEventListener("scroll", () => {
  if (!header) return
  header.style.boxShadow = window.pageYOffset > 100 ? "0 2px 20px rgba(0,0,0,0.5)" : "none"
})

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const href = anchor.getAttribute("href")
    if (!href || href === "#") return

    const target = document.querySelector(href)
    if (!target) return

    event.preventDefault()
    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  })
})

renderProducts()
updateCart()

window.quickAddToCart = quickAddToCart
window.removeFromCart = removeFromCart
window.updateQuantity = updateQuantity
