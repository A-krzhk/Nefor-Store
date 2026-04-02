import Link from "next/link"

const footerLinks = {
  shop: [
    { label: "Каталог", href: "#catalog" },
    { label: "Новинки", href: "#new" },
    { label: "Скидки", href: "#" },
    { label: "Размерная сетка", href: "#" },
  ],
  info: [
    { label: "О нас", href: "#about" },
    { label: "Доставка", href: "#" },
    { label: "Оплата", href: "#" },
    { label: "Возврат", href: "#" },
  ],
  social: [
    { label: "Telegram", href: "#" },
    { label: "VK", href: "#" },
    { label: "Instagram", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-background py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Logo & Description */}
          <div className="md:col-span-1">
            <Link href="/" className="inline-block">
              <span className="font-[family-name:var(--font-display)] text-3xl tracking-wider text-primary">
                NEFOR
              </span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Онлайн-магазин альтернативной моды. Твой стиль — твои правила.
            </p>
          </div>

          {/* Shop links */}
          <div>
            <h4 className="mb-4 text-xs font-bold tracking-widest text-foreground uppercase">
              Магазин
            </h4>
            <ul className="space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info links */}
          <div>
            <h4 className="mb-4 text-xs font-bold tracking-widest text-foreground uppercase">
              Информация
            </h4>
            <ul className="space-y-2">
              {footerLinks.info.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Contact */}
          <div>
            <h4 className="mb-4 text-xs font-bold tracking-widest text-foreground uppercase">
              Связаться
            </h4>
            <ul className="space-y-2">
              {footerLinks.social.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">
              support@nefor.store
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-xs text-muted-foreground">
            © 2026 NEFOR STORE. Все права защищены.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="text-xs text-muted-foreground transition-colors hover:text-primary">
              Политика конфиденциальности
            </Link>
            <Link href="#" className="text-xs text-muted-foreground transition-colors hover:text-primary">
              Публичная оферта
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
