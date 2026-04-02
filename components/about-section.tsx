import { Skull, Zap, Shield, Heart } from "lucide-react"

const features = [
  {
    icon: Skull,
    title: "УНИКАЛЬНЫЙ СТИЛЬ",
    description: "Эксклюзивные дизайны, которые не найдёшь в масс-маркете",
  },
  {
    icon: Shield,
    title: "КАЧЕСТВО",
    description: "Только проверенные материалы и надёжные производители",
  },
  {
    icon: Zap,
    title: "БЫСТРАЯ ДОСТАВКА",
    description: "Отправляем по всей России в течение 24 часов",
  },
  {
    icon: Heart,
    title: "ДЛЯ СВОИХ",
    description: "Мы сами из субкультуры и понимаем, что тебе нужно",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="bg-background py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Text content */}
          <div>
            <p className="mb-2 text-xs tracking-[0.3em] text-primary uppercase">О магазине</p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl tracking-wider text-foreground md:text-6xl">
              NEFOR STORE
            </h2>
            
            <div className="mt-8 space-y-4 text-muted-foreground">
              <p>
                Мы создали NEFOR для всех, кто устал от однообразия масс-маркета. 
                Для тех, кто слушает тяжёлую музыку, носит чёрное и не боится 
                выражать себя через одежду.
              </p>
              <p>
                Наша команда — это такие же неформалы, как и ты. Мы тщательно 
                отбираем каждую вещь, чтобы она соответствовала духу субкультуры 
                и при этом была качественной и удобной.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-10">
              <div>
                <p className="font-[family-name:var(--font-display)] text-3xl text-primary md:text-4xl">
                  5K+
                </p>
                <p className="mt-1 text-xs tracking-widest text-muted-foreground uppercase">
                  Клиентов
                </p>
              </div>
              <div>
                <p className="font-[family-name:var(--font-display)] text-3xl text-primary md:text-4xl">
                  500+
                </p>
                <p className="mt-1 text-xs tracking-widest text-muted-foreground uppercase">
                  Товаров
                </p>
              </div>
              <div>
                <p className="font-[family-name:var(--font-display)] text-3xl text-primary md:text-4xl">
                  4.9
                </p>
                <p className="mt-1 text-xs tracking-widest text-muted-foreground uppercase">
                  Рейтинг
                </p>
              </div>
            </div>
          </div>

          {/* Features grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group border border-border bg-card p-6 transition-colors hover:border-primary/50"
              >
                <feature.icon className="h-8 w-8 text-primary" />
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl tracking-wider text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
