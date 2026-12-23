"use client"

import { useEffect, useLayoutEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { HugeiconsIcon } from "@hugeicons/react"
import { useLenis } from "lenis/react"
import { Menu01Icon } from "@hugeicons/core-free-icons"

import { navLinks } from "@/lib/site"
import { cn } from "@/lib/utils"
import { ButtonLink } from "@/components/site/button-link"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  // Arriving on another page jumps to its top. Without this the header would
  // glide from its compact form to the tall one, moving the menu as it goes.
  useLayoutEffect(() => {
    const root = document.documentElement
    if (!root.hasAttribute("data-header-ready")) return
    root.removeAttribute("data-header-ready")
    const timer = setTimeout(
      () => root.setAttribute("data-header-ready", ""),
      300
    )
    return () => {
      clearTimeout(timer)
      root.setAttribute("data-header-ready", "")
    }
  }, [pathname])
  // Smooth scrolling would otherwise move the page behind the open menu.
  const lenis = useLenis()
  useEffect(() => {
    if (!open) return
    lenis?.stop()
    return () => lenis?.start()
  }, [open, lenis])

  return (
    <header
      // Transparent over the hero, solid once the page has moved under it.
      // The data attributes on <html> come from the script in the root layout.
      className="fixed inset-x-0 top-0 z-40 px-5 text-white in-data-header-ready:transition-colors in-data-header-ready:duration-300 in-data-scrolled:bg-navy-900/95 in-data-scrolled:shadow-lg in-data-scrolled:backdrop-blur sm:px-6"
    >
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4 py-7 in-data-header-ready:transition-[padding] in-data-header-ready:duration-300 in-data-scrolled:py-3">
        <Link href="/">
          <Image
            src="/images/logo.png"
            alt="Ultra MFS Group"
            width={194}
            height={52}
            preload
            className="h-[52px] w-[194px] object-contain in-data-header-ready:transition-[width,height] in-data-header-ready:duration-300 in-data-scrolled:h-10 in-data-scrolled:w-[150px]"
          />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-9 xl:flex">
          {navLinks.map((link) => {
            const current =
              link.href === pathname ||
              (link.href !== "/" &&
                pathname.startsWith(`${link.section ?? link.href}/`))
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={link.href === pathname ? "page" : undefined}
                className={cn(
                  "relative py-2 text-[15px] leading-normal font-medium transition-colors after:absolute after:inset-x-0 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-gold-300 after:transition-[scale] after:duration-300 hover:text-gold-300 hover:after:scale-x-100",
                  current ? "text-gold-300" : "text-white/80"
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>
        <ButtonLink href="/contact" className="hidden xl:inline-flex">
          Contact Now
        </ButtonLink>
        <Sheet open={open} onOpenChange={(next) => setOpen(next)}>
          <SheetTrigger
            render={
              <Button
                variant="outline-light"
                size="icon-lg"
                className="xl:hidden"
              />
            }
          >
            <HugeiconsIcon icon={Menu01Icon} strokeWidth={2} />
            <span className="sr-only">Open menu</span>
          </SheetTrigger>
          <SheetContent side="right" data-lenis-prevent>
            <SheetTitle className="p-6 pb-0">Menu</SheetTitle>
            <nav aria-label="Mobile" className="flex flex-col px-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="py-3 text-base font-medium"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
