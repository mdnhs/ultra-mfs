"use client"

import { useEffect, useRef } from "react"
import { animate, inView } from "motion/react"

// Nothing here hides content in the server HTML, or anything already on screen:
// doing either makes the page blink on reload.

const ease = [0.22, 1, 0.36, 1] as const

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

/** Fades its content up as it scrolls into view, if it starts out below it. */
export function Reveal({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node || prefersReducedMotion()) return
    if (node.getBoundingClientRect().top < window.innerHeight) return

    const reset = () => {
      node.style.opacity = ""
      node.style.transform = ""
    }
    node.style.opacity = "0"
    node.style.transform = "translateY(24px)"
    const stop = inView(
      node,
      () => {
        animate(node, { opacity: 1, y: [24, 0] }, { duration: 0.6, ease })
      },
      { margin: "0px 0px -80px 0px" }
    )
    return () => {
      stop()
      reset()
    }
  }, [])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

/** Counts up to a figure such as "209,000" or "99%" when scrolled to. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node || prefersReducedMotion()) return
    // Already on screen: resetting it to zero would look like a flicker.
    if (node.getBoundingClientRect().top < window.innerHeight) return

    const target = Number(value.replace(/\D/g, ""))
    const suffix = value.replace(/[\d,]/g, "")
    const format = (n: number) => Math.round(n).toLocaleString("en-US") + suffix
    let controls: ReturnType<typeof animate> | undefined
    node.textContent = format(0)
    const stop = inView(node, () => {
      controls = animate(0, target, {
        duration: 1.4,
        ease,
        onUpdate: (latest) => {
          node.textContent = format(latest)
        },
      })
    })
    return () => {
      stop()
      controls?.stop()
      node.textContent = value
    }
  }, [value])

  // Screen readers get the final figure, not the running one.
  return (
    <>
      <span ref={ref} aria-hidden className="tabular-nums">
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </>
  )
}
