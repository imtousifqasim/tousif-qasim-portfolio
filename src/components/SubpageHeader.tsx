"use client"

import Link from "next/link"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"

const links = [
  { name: "Home", href: "/", phone: false },
  { name: "Services", href: "/#services", phone: true },
  { name: "Pricing", href: "/#pricing", phone: false },
  { name: "Portfolio", href: "/#portfolio", phone: false },
  { name: "Contact", href: "/#contact", phone: true },
]

export function SubpageHeader() {
  const { theme, setTheme } = useTheme()

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4">
      <nav className="max-w-6xl mx-auto bg-background/60 backdrop-blur-xl border border-border shadow-[0_8px_32px_rgba(0,0,0,0.12)] rounded-full px-4 sm:px-6 py-2">
        <div className="flex items-center justify-between h-14">
          <Link href="/" className="text-xl font-bold text-brand hover:scale-105 transition-transform">
            Tousif.
          </Link>
          <div className="flex items-center gap-4 sm:gap-6">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium text-muted-foreground hover:text-emerald-600 transition-colors ${link.phone ? "" : "hidden md:block"}`}
              >
                {link.name}
              </Link>
            ))}
            <Button
              variant="ghost"
              size="icon"
              aria-label="Switch light or dark mode"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-full w-9 h-9 border border-border hover:bg-muted"
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </Button>
          </div>
        </div>
      </nav>
    </header>
  )
}
