"use client"

import { useState } from "react"

const categories = [
  {
    id: 1,
    title: "ОДЕЖДА",
    description: "Футболки, худи, куртки",
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600&h=800&fit=crop",
  },
  {
    id: 2,
    title: "АКСЕССУАРЫ",
    description: "Цепи, кольца, браслеты",
    image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=600&h=800&fit=crop",
  },
  {
    id: 3,
    title: "ОБУВЬ",
    description: "Берцы, платформы, кеды",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=800&fit=crop&sat=-100",
  },
  {
    id: 4,
    title: "МЕРЧ",
    description: "Постеры, патчи, значки",
    image: "https://images.unsplash.com/photo-1614179924047-e1ab49a0a0cf?w=600&h=800&fit=crop",
  },
]

export function CategoriesSection() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section id="catalog" className="bg-background py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-12 md:mb-16">
          <p className="mb-2 text-xs tracking-[0.3em] text-primary uppercase">Категории</p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl tracking-wider text-foreground md:text-6xl">
            КАТАЛОГ
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <div
              key={category.id}
              className="group relative aspect-[3/4] cursor-pointer overflow-hidden border border-border bg-card"
              onMouseEnter={() => setHoveredId(category.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${category.image})` }}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-background/70 transition-all duration-300 group-hover:bg-background/50" />

              {/* Content */}
              <div className="relative flex h-full flex-col justify-end p-6">
                <p className="mb-1 text-xs tracking-widest text-muted-foreground">
                  {category.description}
                </p>
                <h3 className="font-[family-name:var(--font-display)] text-3xl tracking-wider text-foreground transition-colors group-hover:text-primary">
                  {category.title}
                </h3>

                {/* Animated line */}
                <div 
                  className={`mt-4 h-px bg-primary transition-all duration-500 ${
                    hoveredId === category.id ? "w-full" : "w-0"
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
