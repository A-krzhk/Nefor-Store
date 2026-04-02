"use client"

import { Button } from "@/components/ui/button"
import { ShoppingBag } from "lucide-react"
import { useCart, Product } from "@/context/cart-context"

const products: Product[] = [
  {
    id: 1,
    name: "Худи DARKNESS",
    sku: "dark01",
    price: 4990,
    oldPrice: 5990,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&h=1000&fit=crop",
      "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=800&h=1000&fit=crop",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&h=1000&fit=crop",
    ],
    tag: "NEW",
    description: "Оверсайз худи из плотного хлопка с начесом. Капюшон на шнурках, карман-кенгуру. Принт выполнен методом DTF-печати, устойчив к стирке. Идеально подходит для холодной погоды и создания многослойных образов в альтернативном стиле.",
    sizes: ["XS/42/150см", "S/44/160см", "M/46/170см", "L/48/175см", "XL/50/180см"],
  },
  {
    id: 2,
    name: "Цепь CHAOS",
    sku: "chain01",
    price: 1990,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=1000&fit=crop",
    ],
    description: "Массивная цепь из нержавеющей стали с чернением. Длина регулируется карабином. Устойчива к влаге и окислению. Отличный аксессуар для создания дерзкого образа.",
    sizes: ["40см", "50см", "60см"],
  },
  {
    id: 3,
    name: "Футболка REVOLT",
    sku: "tee01",
    price: 2490,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&h=600&fit=crop&sat=-100",
    images: [
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&h=1000&fit=crop&sat=-100",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=1000&fit=crop&sat=-100",
    ],
    tag: "SALE",
    description: "Футболка свободного кроя из 100% хлопка. Плотность ткани 180 г/м2. Принт на груди и спине. Усиленные швы на плечах. Подойдет для повседневной носки и концертов.",
    sizes: ["XS/42/150см", "S/44/160см", "M/46/170см", "L/48/175см", "XL/50/180см"],
  },
  {
    id: 4,
    name: "Берцы STORM",
    sku: "boot01",
    price: 8990,
    image: "https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=500&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=800&h=1000&fit=crop",
    ],
    description: "Классические берцы на толстой подошве. Натуральная кожа, металлические люверсы, молния сбоку для удобства. Высота голенища 20 см. Протектор подошвы обеспечивает отличное сцепление.",
    sizes: ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45"],
  },
  {
    id: 5,
    name: "Кольцо SKULL",
    sku: "ring01",
    price: 990,
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=500&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&h=1000&fit=crop",
    ],
    tag: "NEW",
    description: "Кольцо с черепом из ювелирной стали 316L. Гипоаллергенно, не темнеет со временем. Детализированный рельеф черепа с патинированием. Отлично сочетается с другими кольцами.",
    sizes: ["16", "17", "18", "19", "20", "21", "22"],
  },
  {
    id: 6,
    name: "Куртка REBEL",
    sku: "jack01",
    price: 12990,
    oldPrice: 15990,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&h=1000&fit=crop",
      "https://images.unsplash.com/photo-1544923246-77307dd628b5?w=800&h=1000&fit=crop",
    ],
    description: "Демисезонная куртка-бомбер из плотной водоотталкивающей ткани. Капюшон отстегивается. Утеплитель 150 г/м2 позволяет носить при температуре от -10 до +10. Множество карманов, включая внутренние.",
    sizes: ["XS/42/150см", "S/44/160см", "M/46/170см", "L/48/175см", "XL/50/180см"],
  },
]

export function ProductsSection() {
  const { setSelectedProduct, addItem, setIsCartOpen } = useCart()

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation()
    // Add with first size as default
    addItem(product, product.sizes[0])
    setIsCartOpen(true)
  }

  return (
    <section id="new" className="bg-secondary py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:mb-16 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-xs tracking-[0.3em] text-primary uppercase">Популярное</p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl tracking-wider text-foreground md:text-6xl">
              НОВИНКИ
            </h2>
          </div>
          <Button 
            variant="outline" 
            className="w-fit border-border tracking-widest text-foreground hover:bg-card hover:text-foreground"
          >
            СМОТРЕТЬ ВСЕ
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <div
              key={product.id}
              className="group relative cursor-pointer border border-border bg-card transition-colors hover:border-primary/50"
              onClick={() => setSelectedProduct(product)}
            >
              {/* Tag */}
              {product.tag && (
                <span className={`absolute left-4 top-4 z-10 px-2 py-1 text-xs font-bold tracking-wider ${
                  product.tag === "SALE" ? "bg-primary text-primary-foreground" : "bg-foreground text-background"
                }`}>
                  {product.tag}
                </span>
              )}

              {/* Image */}
              <div className="relative aspect-[5/6] overflow-hidden">
                <div
                  className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url(${product.image})` }}
                />
                
                {/* Quick add overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-background/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Button 
                    size="lg"
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                    onClick={(e) => handleQuickAdd(e, product)}
                  >
                    <ShoppingBag className="mr-2 h-4 w-4" />
                    В КОРЗИНУ
                  </Button>
                </div>
              </div>

              {/* Info */}
              <div className="p-4">
                <h3 className="text-sm font-medium tracking-wide text-foreground">
                  {product.name}
                </h3>
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-lg font-bold text-foreground">
                    {product.price.toLocaleString()} ₽
                  </span>
                  {product.oldPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      {product.oldPrice.toLocaleString()} ₽
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
