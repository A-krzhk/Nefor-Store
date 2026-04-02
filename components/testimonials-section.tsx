import { Quote } from "lucide-react"

const testimonials = [
  {
    id: 1,
    text: "Наконец-то нашёл магазин, где понимают, что такое настоящий стиль. Качество на высоте, доставка быстрая.",
    author: "Дмитрий",
    location: "Москва",
  },
  {
    id: 2,
    text: "Заказывала цепи и кольца — всё супер! Не потемнели, не облезли. Буду заказывать ещё.",
    author: "Алина",
    location: "Санкт-Петербург",
  },
  {
    id: 3,
    text: "Худи DARKNESS — просто огонь. Ношу уже полгода, качество не потеряло. Рекомендую всем своим.",
    author: "Максим",
    location: "Екатеринбург",
  },
]

export function TestimonialsSection() {
  return (
    <section className="bg-secondary py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-12 text-center md:mb-16">
          <p className="mb-2 text-xs tracking-[0.3em] text-primary uppercase">Отзывы</p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl tracking-wider text-foreground md:text-6xl">
            НАШИ КЛИЕНТЫ
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="group border border-border bg-card p-6 transition-colors hover:border-primary/50 md:p-8"
            >
              <Quote className="h-8 w-8 text-primary/30" />
              
              <p className="mt-4 text-sm leading-relaxed text-foreground md:text-base">
                {`"${testimonial.text}"`}
              </p>

              <div className="mt-6 border-t border-border pt-4">
                <p className="font-medium text-foreground">{testimonial.author}</p>
                <p className="text-xs text-muted-foreground">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
