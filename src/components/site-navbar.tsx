"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import ThemeToggle from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"
import { cn } from "@/lib/utils"

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav className="hidden items-center gap-6 text-sm md:flex">
      <Link href="#featured" className="hover:text-primary" onClick={onNavigate}>
        Featured
      </Link>
      <Link href="#categories" className="hover:text-primary" onClick={onNavigate}>
        Categories
      </Link>
      <Link href="#testimonials" className="hover:text-primary" onClick={onNavigate}>
        Testimonials
      </Link>
      <Link href="#newsletter" className="hover:text-primary" onClick={onNavigate}>
        Newsletter
      </Link>
    </nav>
  )
}

export default function SiteNavbar() {
  const [hidden, setHidden] = useState(false)
  const lastYRef = useRef(0)
  const tickingRef = useRef(false)
  const [sheetOpen, setSheetOpen] = useState(false)

  useEffect(() => {
    function onScroll() {
      if (tickingRef.current) return
      tickingRef.current = true

      requestAnimationFrame(() => {
        const y = window.scrollY || 0
        const lastY = lastYRef.current
        const delta = y - lastY

        if (y <= 0) {
          setHidden(false)
        } else {
          if (delta > 4) setHidden(true)
          if (delta < -4) setHidden(false)
        }

        lastYRef.current = y
        tickingRef.current = false
      })
    }

    lastYRef.current = window.scrollY || 0
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const shouldHide = hidden && !sheetOpen

  return (
    <div
      className={cn(
        "pointer-events-none fixed left-1/2 top-3 z-50 w-[calc(100%-1rem)] -translate-x-1/2 sm:w-[min(980px,calc(100%-1rem))] md:top-4",
        "transition-transform duration-300 will-change-transform",
        shouldHide ? "-translate-y-24" : "translate-y-0",
      )}
    >
      <div className="pointer-events-auto flex items-center justify-between rounded-xl border bg-background/70 px-3 py-2 shadow-md backdrop-blur supports-[backdrop-filter]:bg-background/50 md:px-4 md:py-3">
        <div className="flex items-center gap-3">
          <Link href="#hero" className="font-semibold">
            Stride
          </Link>
          <div className="hidden md:block">
            <NavLinks onNavigate={() => setSheetOpen(false)} />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="md:hidden">
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="top" className="pt-10">
                <div className="grid gap-4 text-base">
                  <Link href="#featured" onClick={() => setSheetOpen(false)}>
                    Featured
                  </Link>
                  <Link href="#categories" onClick={() => setSheetOpen(false)}>
                    Categories
                  </Link>
                  <Link href="#testimonials" onClick={() => setSheetOpen(false)}>
                    Testimonials
                  </Link>
                  <Link href="#newsletter" onClick={() => setSheetOpen(false)}>
                    Newsletter
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </div>
  )
}
