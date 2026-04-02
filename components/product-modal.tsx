"use client"

import { useState } from "react"
import { X, ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart, Product } from "@/context/cart-context"

export function ProductModal() {
  const { selectedProduct, setSelectedProduct, addItem, setIsCartOpen } = useCart()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [selectedSize, setSelectedSize] = useState("")

  if (!selectedProduct) return null

  const images = selectedProduct.images || [selectedProduct.image]

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Выберите размер")
      return
    }
    addItem(selectedProduct, selectedSize)
    setSelectedProduct(null)
    setIsCartOpen(true)
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
      onClick={() => setSelectedProduct(null)}
    >
      {/* Close button */}
      <button
        className="absolute right-6 top-6 text-muted-foreground transition-colors hover:text-foreground"
        onClick={() => setSelectedProduct(null)}
      >
        <X className="h-8 w-8" />
      </button>

      {/* Cart icon */}
      <button
        className="absolute right-6 top-20 rounded-full border-2 border-primary bg-background p-3"
        onClick={(e) => {
          e.stopPropagation()
          setSelectedProduct(null)
          setIsCartOpen(true)
        }}
      >
        <ShoppingBag className="h-6 w-6 text-primary" />
      </button>

      {/* Back link */}
      <button
        className="absolute left-6 top-6 text-sm text-muted-foreground transition-colors hover:text-foreground"
        onClick={() => setSelectedProduct(null)}
      >
        <span className="flex items-center gap-1">
          <ChevronLeft className="h-4 w-4" />
          обратно к товарам
        </span>
      </button>

      {/* Modal content */}
      <div 
        className="flex max-h-[90vh] max-w-6xl flex-col gap-8 overflow-y-auto lg:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image section */}
        <div className="flex-1">
          {/* Main image */}
          <div className="relative aspect-[4/5] bg-black">
            <img
              src={images[currentImageIndex]}
              alt={selectedProduct.name}
              className="h-full w-full object-contain"
            />
            
            {/* Navigation arrows */}
            {images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-background/50 p-2 transition-colors hover:bg-background"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-background/50 p-2 transition-colors hover:bg-background"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="mt-4 flex gap-2 overflow-x-auto">
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`h-16 w-16 flex-shrink-0 border-2 transition-colors ${
                    currentImageIndex === index
                      ? "border-primary"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${selectedProduct.name} ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info section */}
        <div className="flex-1 text-foreground lg:max-w-md">
          <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-wider text-primary">
            {selectedProduct.name}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">{selectedProduct.sku}</p>
          
          <p className="mt-4 text-2xl font-bold text-primary">
            {selectedProduct.price.toLocaleString()} р.
          </p>

          {/* Size selector */}
          <div className="mt-6">
            <p className="mb-2 text-sm">Размер</p>
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="w-full max-w-xs border border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none"
            >
              <option value="">Выберите размер</option>
              {selectedProduct.sizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>

          {/* Add to cart button */}
          <Button
            onClick={handleAddToCart}
            className="mt-6 w-full max-w-xs border-2 border-foreground bg-transparent py-6 text-sm font-medium tracking-wider text-foreground hover:bg-foreground hover:text-background"
          >
            добавить в корзину
          </Button>

          {/* Description */}
          <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
            {selectedProduct.description}
          </p>
        </div>
      </div>
    </div>
  )
}
