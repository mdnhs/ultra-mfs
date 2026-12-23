"use client"

import { useSyncExternalStore } from "react"
import { ReactLenis } from "lenis/react"

import "lenis/dist/lenis.css"

const query = "(prefers-reduced-motion: reduce)"

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query)
  media.addEventListener("change", onChange)
  return () => media.removeEventListener("change", onChange)
}

export function SmoothScroll() {
  // Off on the server and for visitors who asked for reduced motion.
  const enabled = useSyncExternalStore(
    subscribe,
    () => !window.matchMedia(query).matches,
    () => false
  )

  if (!enabled) return null

  return (
    <ReactLenis
      root
      options={{
        // Smooth in-page links such as /#development.
        anchors: true,
        // Let inner scroll areas scroll on their own.
        allowNestedScroll: true,
        // Don't carry momentum over to the next page.
        stopInertiaOnNavigate: true,
      }}
    />
  )
}
