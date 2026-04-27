import Script from "next/script"
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Mail,
  Menu,
  Package,
  Phone,
  ShoppingCart,
  Star,
  Truck,
  Wallet,
  X,
} from "lucide-react"

const features = [
  {
    title: "100% Оригинал",
    description:
      "Только авторские вещи от независимых брендов и визуальных капсул без безликой масс-маркет подачи.",
  },
  {
    title: "Лимитированные дропы",
    description:
      "Небольшие партии и редкие модели, чтобы вещи не теряли характер и не встречались на каждом шагу.",
  },
  {
    title: "Быстрая доставка",
    description: "Отправляем по России через СДЭК и удобные пункты выдачи, с трекингом после оформления.",
  },
  {
    title: "Лёгкий возврат",
    description: "Если размер не подошёл, поможем с обменом или возвратом без лишней бюрократии.",
  },
]

const designers = [
  {
    name: "Артём Рыков",
    brand: "BESTIA",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
    description:
      "Работает на стыке гранжа и мрачного стритвира, собирая вещи с резким силуэтом и контрастной графикой.",
    stats: ["12 коллекций", "50+ дропов"],
  },
  {
    name: "Мария Тень",
    brand: "DARK SPIDER",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face",
    description:
      "Собирает gothic и soft-grunge эстетику в носимые вещи с характерной фактурой, сеткой и distressed-деталями.",
    stats: ["8 коллекций", "35+ моделей"],
  },
  {
    name: "Денис Волков",
    brand: "CHAIN GANG",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
    description:
      "Отвечает за акцентный деним, металл и вещи, которые собирают образ даже с самым простым верхом.",
    stats: ["6 коллекций", "40+ моделей"],
  },
  {
    name: "Алина Ворон",
    brand: "SILVER PULSE",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
    description:
      "Делает женственные, но острые модели с укороченными силуэтами, рваными краями и Y2K-настроением.",
    stats: ["10 коллекций", "80+ моделей"],
  },
]

const aboutFeatures = [
  {
    title: "Авторские подборки",
    description: "Подбираем вещи так, чтобы они работали не поодиночке, а сразу собирались в цельный образ.",
  },
  {
    title: "Проверенные материалы",
    description: "Смотрим не только на картинку, но и на плотность ткани, посадку, фурнитуру и повседневную носибельность.",
  },
  {
    title: "Понятная посадка",
    description: "Для каждой модели оставляем размеры и ракурсы, чтобы было проще выбрать вещь без сюрпризов.",
  },
]

const deliveryColumns = [
  {
    title: "Способы доставки",
    icon: Truck,
    items: [
      { strong: "СДЭК", text: "до пункта выдачи или курьером" },
      { strong: "Яндекс Доставка", text: "в крупных городах по доступным слотам" },
      { strong: "Почта России", text: "для регионов и небольших населённых пунктов" },
    ],
    note: "Трек-номер отправляем после оформления заказа.",
  },
  {
    title: "Оплата",
    icon: Wallet,
    items: [
      { strong: "Банковская карта", text: "Visa, MasterCard, Мир" },
      { strong: "СБП", text: "быстрый перевод без лишних форм" },
      { strong: "При получении", text: "если доступно для выбранной доставки" },
    ],
    note: "Платёжные данные не хранятся в магазине.",
  },
  {
    title: "Возврат и обмен",
    icon: Package,
    items: [
      { strong: "14 дней", text: "на возврат без сложных согласований" },
      { strong: "Бесплатный обмен", text: "если не подошёл размер" },
      { strong: "Быстрый возврат", text: "обычно в течение 3 рабочих дней" },
    ],
    note: "Важно сохранить товарный вид и бирки.",
  },
]

const testimonials = [
  {
    name: "Дмитрий К.",
    date: "2 недели назад",
    letter: "Д",
    text: "Вещи выглядят ровно так же, как на фото. Материал плотный, посадка удачная, ничего не выглядит дешево.",
  },
  {
    name: "Анастасия М.",
    date: "1 месяц назад",
    letter: "А",
    text: "Нравится, что магазин не похож на витрину из шаблона: подборка цельная, а вещи реально цепляют.",
  },
  {
    name: "Игорь В.",
    date: "3 недели назад",
    letter: "И",
    text: "Брал уже несколько раз. Помогли с размером, отправили быстро, фотографии и реальность не расходятся.",
  },
]

const footerNavigation = [
  { label: "Товары", href: "#products" },
  { label: "Дизайнеры", href: "#designers" },
  { label: "О нас", href: "#about" },
  { label: "Отзывы", href: "#reviews" },
]

const footerInfo = [
  { label: "Доставка и оплата", href: "#delivery" },
  { label: "Акции", href: "#promo" },
  { label: "Возврат и обмен", href: "#delivery" },
  { label: "Политика конфиденциальности", href: "#contacts" },
]

export default function HomePage() {
  return (
    <>
      <header className="header" id="header">
        <div className="header-container">
          <a href="/" className="logo" aria-label="NEFOR STORE">
            <Package className="logo-icon" />
            <span>NEFOR STORE</span>
          </a>

          <nav className="nav">
            <a href="#products" className="nav-link">
              Товары
            </a>
            <a href="#designers" className="nav-link">
              Дизайнеры
            </a>
            <a href="#delivery" className="nav-link">
              Доставка
            </a>
            <a href="#reviews" className="nav-link">
              Отзывы
            </a>
          </nav>

          <button className="cart-button" id="cartButton" aria-label="Открыть корзину">
            <ShoppingCart />
            <span className="cart-count" id="cartCount">
              0
            </span>
          </button>

          <button className="mobile-menu-btn" id="mobileMenuBtn" aria-label="Открыть меню">
            <Menu />
          </button>
        </div>

        <nav className="mobile-nav" id="mobileNav">
          <a href="#products" className="mobile-nav-link">
            Товары
          </a>
          <a href="#designers" className="mobile-nav-link">
            Дизайнеры
          </a>
          <a href="#delivery" className="mobile-nav-link">
            Доставка
          </a>
          <a href="#reviews" className="mobile-nav-link">
            Отзывы
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-bg" />
          <div className="hero-content">
            <span className="hero-tag">АЛЬТЕРНАТИВНАЯ МОДА</span>
            <h1 className="hero-title">БУДЬ СОБОЙ</h1>
            <p className="hero-subtitle">
              Одежда и акцентные вещи для тех, кто не хочет выглядеть как все. Гранж, gothic, y2k и dark streetwear
              в одной витрине.
            </p>
            <div className="hero-buttons">
              <a href="#products" className="btn btn-primary">
                Смотреть товары
              </a>
              <a href="#about" className="btn btn-secondary">
                О магазине
              </a>
            </div>
          </div>
          <div className="hero-scroll">
            <span>Листай вниз</span>
            <ChevronDown />
          </div>
        </section>

        <section className="promo-banner" id="promo">
          <div className="container">
            <div className="promo-content">
              <div className="promo-icon">
                <Package />
              </div>
              <div className="promo-text">
                <span className="promo-label">АКЦИЯ</span>
                <h3>Скидка 15% на первый заказ по промокоду NEFOR15</h3>
                <p>Бесплатная доставка при заказе от 5000 рублей</p>
              </div>
            </div>
          </div>
        </section>

        <section className="features" id="features">
          <div className="container">
            <h2 className="section-title">ПОЧЕМУ МЫ</h2>
            <p className="section-subtitle">Подборка без случайных вещей и без ощущения витрины из конструктора</p>

            <div className="features-grid">
              {features.map((feature) => (
                <div className="feature-card" key={feature.title}>
                  <div className="feature-icon">
                    <Check />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="products" id="products">
          <div className="container">
            <h2 className="section-title">НОВИНКИ</h2>
            <p className="section-subtitle">Новая подборка товаров с обновлёнными фотографиями и детальным описанием</p>
            <div className="products-grid" id="productsGrid" />
          </div>
        </section>

        <section className="designers" id="designers">
          <div className="container">
            <h2 className="section-title">НАШИ ДИЗАЙНЕРЫ</h2>
            <p className="section-subtitle">Люди и бренды, которые собирают визуальный характер магазина</p>

            <div className="designers-grid">
              {designers.map((designer) => (
                <div className="designer-card" key={designer.name}>
                  <div className="designer-avatar">
                    <img src={designer.image} alt={designer.name} />
                  </div>
                  <div className="designer-info">
                    <h3>{designer.name}</h3>
                    <span className="designer-brand">{designer.brand}</span>
                    <p>{designer.description}</p>
                    <div className="designer-stats">
                      {designer.stats.map((stat) => (
                        <span key={stat}>{stat}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="about" id="about">
          <div className="container">
            <div className="about-grid">
              <div className="about-content">
                <span className="about-tag">О НАС</span>
                <h2 className="about-title">NEFOR STORE — для тех, кто собирает образ осознанно</h2>
                <p className="about-text">
                  Магазин собран вокруг эстетики, а не вокруг случайного каталога. Здесь вещи с характером:
                  акцентный деним, distressed-трикотаж, тёмная графика и силуэты, которые работают вместе.
                </p>
                <p className="about-text">
                  Мы подбираем ассортимент так, чтобы в подборке были не просто отдельные товары, а готовые точки
                  входа в стиль. Поэтому в центре витрины только новые поступления, а не хаотичный набор категорий.
                </p>

                <div className="about-stats">
                  <div className="stat">
                    <span className="stat-number">10K+</span>
                    <span className="stat-label">Клиентов</span>
                  </div>
                  <div className="stat">
                    <span className="stat-number">500+</span>
                    <span className="stat-label">Товаров</span>
                  </div>
                  <div className="stat">
                    <span className="stat-number">5</span>
                    <span className="stat-label">Лет работы</span>
                  </div>
                </div>
              </div>

              <div className="about-features">
                {aboutFeatures.map((feature) => (
                  <div className="about-feature" key={feature.title}>
                    <div className="about-feature-icon">
                      <Check />
                    </div>
                    <div>
                      <h4>{feature.title}</h4>
                      <p>{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="delivery" id="delivery">
          <div className="container">
            <h2 className="section-title">ДОСТАВКА И ОПЛАТА</h2>
            <p className="section-subtitle">Прозрачные условия без скрытых пунктов</p>

            <div className="delivery-grid">
              {deliveryColumns.map((column) => {
                const Icon = column.icon
                return (
                  <div className="delivery-card" key={column.title}>
                    <div className="delivery-icon">
                      <Icon />
                    </div>
                    <h3>{column.title}</h3>
                    <ul className="delivery-list">
                      {column.items.map((item) => (
                        <li key={item.strong}>
                          <strong>{item.strong}</strong>
                          <span>{item.text}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="delivery-note">
                      <Check />
                      <span>{column.note}</span>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="delivery-prices">
              <h4>Стоимость доставки</h4>
              <div className="price-table">
                <div className="price-row">
                  <span>Заказ от 5000 руб.</span>
                  <span className="price-free">БЕСПЛАТНО</span>
                </div>
                <div className="price-row">
                  <span>Заказ до 5000 руб.</span>
                  <span>от 290 руб.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="testimonials" id="reviews">
          <div className="container">
            <h2 className="section-title">ОТЗЫВЫ</h2>
            <p className="section-subtitle">Что говорят о магазине после получения заказов</p>

            <div className="testimonials-grid">
              {testimonials.map((testimonial) => (
                <div className="testimonial-card" key={testimonial.name}>
                  <div className="testimonial-stars">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} fill="currentColor" />
                    ))}
                  </div>
                  <p className="testimonial-text">{`"${testimonial.text}"`}</p>
                  <div className="testimonial-author">
                    <div className="testimonial-avatar">{testimonial.letter}</div>
                    <div>
                      <span className="testimonial-name">{testimonial.name}</span>
                      <span className="testimonial-date">{testimonial.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="newsletter">
          <div className="container">
            <div className="newsletter-content">
              <h2 className="newsletter-title">БУДЬ В КУРСЕ</h2>
              <p className="newsletter-text">
                Подпишись на рассылку и получи скидку 15% на первый заказ. О новых поступлениях сообщаем без спама.
              </p>
              <form className="newsletter-form" id="newsletterForm">
                <input type="email" placeholder="Твой email" required />
                <button type="submit" className="btn btn-primary">
                  Подписаться
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer" id="contacts">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="/" className="logo">
                <Package className="logo-icon" />
                <span>NEFOR STORE</span>
              </a>
              <p>
                Альтернативная мода для тех, кто не боится выделяться. Готика, панк, металл и тёмный streetwear в
                одной подборке.
              </p>
              <div className="social-links">
                <a href="https://vk.com" className="social-link" target="_blank" rel="noreferrer" aria-label="VK">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M3.8 7.2c.1-.5.4-.7.9-.7h2.7c.4 0 .6.2.7.5.4 1.1 1.1 2.2 1.8 3.1.4.5.6.6.8.6.2 0 .2-.1.2-.5V7.3c-.1-.6-.4-.7-.4-.9 0-.2.1-.3.4-.3h4.2c.4 0 .5.2.5.6v3.8c0 .4.1.5.2.5.2 0 .4-.1.8-.5.8-.9 1.5-2.1 1.9-3 .1-.3.3-.5.7-.5h2.7c.5 0 .7.2.5.7-.3 1.2-2.6 4.5-2.6 4.5-.2.3-.2.5 0 .8.2.2.8.8 1.2 1.3.8.9 1.4 1.7 1.6 2.2.2.5 0 .8-.5.8h-3c-.4 0-.6-.1-.9-.5-.4-.5-.7-.9-1-1.3-.5-.5-.7-.6-.9-.6-.2 0-.3.1-.3.4v1.3c0 .4-.1.6-1.1.6-1.7 0-3.6-1-4.9-3-1.9-2.7-2.5-4.8-2.7-5.3Z" />
                  </svg>
                </a>
                <a href="https://t.me" className="social-link" target="_blank" rel="noreferrer" aria-label="Telegram">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M20.7 4.3c.3-.1.7.2.6.6l-2.8 13.2c-.1.5-.7.7-1.1.4l-4.2-3.1-2.1 2c-.2.2-.6.1-.6-.3v-3.3l7.2-6.5c.2-.2 0-.5-.2-.4L8.5 12 4.6 10.8c-.5-.1-.5-.8 0-1l16.1-5.5Z" />
                  </svg>
                </a>
                <a href="https://youtube.com" className="social-link" target="_blank" rel="noreferrer" aria-label="YouTube">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M21.6 7.2a2.9 2.9 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.9 2.9 0 0 0-2 2A30 30 0 0 0 2 12a30 30 0 0 0 .4 4.8 2.9 2.9 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.9 2.9 0 0 0 2-2A30 30 0 0 0 22 12a30 30 0 0 0-.4-4.8ZM10 15.5v-7l6 3.5-6 3.5Z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="footer-links">
              <h4>Навигация</h4>
              <ul>
                {footerNavigation.map((item) => (
                  <li key={item.label}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-links">
              <h4>Информация</h4>
              <ul>
                {footerInfo.map((item) => (
                  <li key={item.label}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-contacts">
              <h4>Контакты</h4>
              <ul>
                <li>
                  <Mail />
                  <span>info@neforstore.ru</span>
                </li>
                <li>
                  <Phone />
                  <span>+7 (999) 123-45-67</span>
                </li>
                <li>
                  <Clock3 />
                  <span>Пн-Вс: 10:00 - 22:00</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© 2026 NEFOR STORE. Все права защищены.</p>
          </div>
        </div>
      </footer>

      <div className="modal" id="productModal">
        <div className="modal-overlay" id="modalOverlay" />
        <div className="modal-content">
          <button className="modal-close" id="modalClose" aria-label="Закрыть">
            <X />
          </button>

          <button className="modal-back" id="modalBack">
            <ChevronLeft />
            <span>обратно к товарам</span>
          </button>

          <div className="modal-body">
            <div className="modal-gallery">
              <div className="modal-main-image">
                <img
                  id="modalMainImage"
                  src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=="
                  alt=""
                />
                <button className="gallery-nav gallery-prev" id="galleryPrev" aria-label="Предыдущее фото">
                  <ChevronLeft />
                </button>
                <button className="gallery-nav gallery-next" id="galleryNext" aria-label="Следующее фото">
                  <ChevronRight />
                </button>
              </div>
              <div className="modal-thumbnails" id="modalThumbnails" />
            </div>

            <div className="modal-info">
              <h2 className="modal-title" id="modalTitle" />
              <span className="modal-sku" id="modalSku" />
              <div className="modal-meta" id="modalMeta" />
              <span className="modal-price" id="modalPrice" />

              <div className="modal-size">
                <label htmlFor="modalSizeSelect">Размер</label>
                <select id="modalSizeSelect" />
              </div>

              <button className="btn-add-cart" id="modalAddToCart">
                добавить в корзину
              </button>

              <p className="modal-description" id="modalDescription" />
            </div>
          </div>
        </div>
      </div>

      <div className="cart-overlay" id="cartOverlay" />
      <div className="cart-sidebar" id="cartSidebar">
        <div className="cart-header">
          <h3>Ваш заказ</h3>
          <button className="cart-close" id="cartClose" aria-label="Закрыть корзину">
            <X />
          </button>
        </div>

        <div className="cart-items" id="cartItems" />

        <div className="cart-empty" id="cartEmpty">
          <ShoppingCart />
          <p>Корзина пуста</p>
        </div>

        <div className="cart-footer" id="cartFooter">
          <div className="cart-total">
            <span>Сумма:</span>
            <span id="cartTotal">0 ₽</span>
          </div>
          <button className="btn-checkout">Оформить заказ</button>
        </div>
      </div>

      <Script src="/storefront.js" strategy="afterInteractive" />
    </>
  )
}
