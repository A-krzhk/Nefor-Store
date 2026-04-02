"use client"

import { X, Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/context/cart-context"

export function CartSidebar() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    removeItem,
    updateQuantity,
    totalPrice,
  } = useCart()

  if (!isCartOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[90] bg-black/60"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Sidebar */}
      <div className="fixed right-0 top-0 z-[100] flex h-full w-full max-w-md flex-col bg-background shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border p-6">
          <h2 className="font-[family-name:var(--font-display)] text-2xl tracking-wider text-primary">
            Ваш заказ
          </h2>
          <button
            onClick={() => setIsCartOpen(false)}
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <p className="text-center text-muted-foreground">Корзина пуста</p>
          ) : (
            <div className="flex flex-col gap-6">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}`}
                  className="flex gap-4"
                >
                  {/* Thumbnail */}
                  <div className="h-20 w-20 flex-shrink-0 overflow-hidden border border-border">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <h3 className="text-sm font-medium text-foreground">
                        {item.product.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        Размер: {item.size}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {item.product.sku}
                      </p>
                    </div>
                  </div>

                  {/* Quantity controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.product.id,
                          item.size,
                          item.quantity - 1
                        )
                      }
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-6 text-center text-sm text-foreground">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.product.id,
                          item.size,
                          item.quantity + 1
                        )
                      }
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Price */}
                  <div className="flex flex-col items-end justify-between">
                    <span className="text-sm font-medium text-foreground">
                      {(item.product.price * item.quantity).toLocaleString()} р.
                    </span>
                    <button
                      onClick={() => removeItem(item.product.id, item.size)}
                      className="text-muted-foreground transition-colors hover:text-primary"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-border p-6">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Сумма:</span>
            <span className="text-lg font-bold text-foreground">
              {totalPrice.toLocaleString()} р.
            </span>
          </div>
          <Button
            className="w-full bg-secondary py-6 text-sm font-medium tracking-wider text-foreground hover:bg-secondary/80"
            disabled={items.length === 0}
          >
            Оформить заказ
          </Button>
        </div>
      </div>
    </>
  )
}
