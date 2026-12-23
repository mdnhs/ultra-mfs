"use client"

import { useEffect } from "react"
import { getImageProps } from "next/image"

// The photos behind the page titles of everything in the menu.
const heroes = [
  "/images/hero.png",
  "/images/service-grasscut.png",
  "/images/service-inspection.png",
  "/images/developer.png",
  "/images/about.png",
]

/**
 * Fetches them once the current page has loaded, so that a menu click shows the
 * next page with its photo already there.
 */
export function PreloadHeroes() {
  useEffect(() => {
    const load = () =>
      heroes.forEach((src) => {
        // The same sizes as the heroes use, so that the URLs match.
        const { props } = getImageProps({
          src,
          alt: "",
          fill: true,
          sizes: "100vw",
        })
        const image = new Image()
        image.fetchPriority = "low"
        image.sizes = props.sizes ?? "100vw"
        image.srcset = props.srcSet ?? ""
      })
    if (document.readyState === "complete") {
      load()
      return
    }
    window.addEventListener("load", load, { once: true })
    return () => window.removeEventListener("load", load)
  }, [])

  return null
}
