import type { Metadata } from "next"
import { Plus_Jakarta_Sans } from "next/font/google"

import "./globals.css"
import { cn } from "@/lib/utils"
import { Footer } from "@/components/site/footer"
import { Header } from "@/components/site/header"
import { PreloadHeroes } from "@/components/site/preload-heroes"
import { SmoothScroll } from "@/components/site/smooth-scroll"

// Runs before React does, so a reload part-way down the page paints the solid
// header straight away. The header styles itself from these attributes.
// The browser restores the scroll position and paints one frame before it sends
// a scroll event, so the state is also saved on leaving and reapplied here.
const headerScrollScript = `(function () {
  var root = document.documentElement
  var key = "header-scrolled:" + location.pathname
  function update() {
    root.toggleAttribute("data-scrolled", window.scrollY > 8)
  }
  try {
    var type = performance.getEntriesByType("navigation")[0].type
    if (type !== "navigate" && sessionStorage.getItem(key) === "1") {
      root.setAttribute("data-scrolled", "")
    }
  } catch (e) {}
  addEventListener("pagehide", function () {
    try {
      sessionStorage.setItem(
        "header-scrolled:" + location.pathname,
        window.scrollY > 8 ? "1" : "0"
      )
    } catch (e) {}
  })
  addEventListener("scroll", update, { passive: true })
  addEventListener("load", function () {
    update()
    setTimeout(function () {
      root.setAttribute("data-header-ready", "")
    }, 300)
    // The hero entrance is for opening the site. Once it has played, later
    // pages show their heroes straight away.
    setTimeout(function () {
      root.setAttribute("data-entered", "")
    }, 1600)
  })
})()`

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "Ultra MFS Group — Property Preservation & Data Processing",
  description:
    "Grasscut, inspection and snow removal work orders updated across every major preservation platform, with a dedicated QC team behind every order.",
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={cn("font-sans antialiased", jakarta.variable)}
      // The script below adds attributes to <html> before hydration.
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: headerScrollScript }} />
        <Header />
        <main>{children}</main>
        <Footer />
        <SmoothScroll />
        <PreloadHeroes />
      </body>
    </html>
  )
}
