"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
    }
  }

  return (
    <section className="bg-background py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="border border-border bg-card p-8 md:p-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-2 text-xs tracking-[0.3em] text-primary uppercase">Подписка</p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl tracking-wider text-foreground md:text-5xl">
              БУДЬ В ТЕМЕ
            </h2>
            
            <p className="mt-4 text-muted-foreground">
              Подпишись на рассылку и получи скидку 10% на первый заказ. 
              Узнавай первым о новинках и акциях.
            </p>

            {submitted ? (
              <div className="mt-8 border border-primary/30 bg-primary/10 p-4">
                <p className="text-foreground">
                  Спасибо за подписку! Проверь почту для получения промокода.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Input
                  type="email"
                  placeholder="Твой email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 border-border bg-input text-foreground placeholder:text-muted-foreground focus:border-primary"
                />
                <Button 
                  type="submit"
                  size="lg"
                  className="bg-primary text-primary-foreground tracking-widest hover:bg-primary/90"
                >
                  ПОДПИСАТЬСЯ
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
