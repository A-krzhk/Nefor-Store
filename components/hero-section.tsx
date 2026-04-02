import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-4">
      {/* Decorative elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-1/4 h-96 w-96 bg-primary/5 blur-3xl" />
        <div className="absolute -right-20 bottom-1/4 h-96 w-96 bg-primary/5 blur-3xl" />
      </div>

      {/* Grid lines overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />

      <div className="relative z-10 text-center">
        <p className="mb-4 text-xs tracking-[0.3em] text-muted-foreground uppercase">
          Альтернативная мода
        </p>
        
        <h1 className="font-[family-name:var(--font-display)] text-6xl tracking-wider text-foreground md:text-8xl lg:text-9xl">
          <span className="block">БУДЬ</span>
          <span className="block text-primary">СОБОЙ</span>
        </h1>

        <p className="mx-auto mt-6 max-w-md text-sm text-muted-foreground md:text-base">
          Одежда и аксессуары для тех, кто не боится выделяться. 
          Готика, панк, метал — твой стиль, твои правила.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button 
            size="lg" 
            className="min-w-[200px] bg-primary text-primary-foreground tracking-widest hover:bg-primary/90"
          >
            СМОТРЕТЬ КАТАЛОГ
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            className="min-w-[200px] border-border tracking-widest text-foreground hover:bg-secondary hover:text-secondary-foreground"
          >
            НОВИНКИ
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-6 w-6 text-muted-foreground" />
      </div>
    </section>
  )
}
