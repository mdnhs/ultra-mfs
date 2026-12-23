"use client"

import { Fragment, useEffect, useRef } from "react"
import { animate, inView } from "motion/react"

// Nothing here hides content in the server HTML, or anything already on screen:
// doing either makes the page blink on reload.

const ease = [0.16, 1, 0.3, 1] as const

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

/** What should arrive on its own: grid items rather than the grid as a block. */
function revealTargets(parent: Element): HTMLElement[] {
  return Array.from(parent.children).flatMap((child) => {
    if (!(child instanceof HTMLElement)) return []
    // Headings built from rising words animate themselves.
    if (child.matches("[data-words], .sr-only")) return []
    if (child.matches("ul.grid, dl.grid")) {
      return Array.from(child.children) as HTMLElement[]
    }
    if (child.querySelector("[data-words], ul.grid, dl.grid")) {
      return revealTargets(child)
    }
    return [child]
  })
}

/** Brings its content up piece by piece, for the pieces that start off screen. */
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

    const waiting = revealTargets(node).filter(
      (item) => item.getBoundingClientRect().top >= window.innerHeight
    )
    const show = (item: HTMLElement) => {
      item.style.opacity = ""
      item.style.transform = ""
    }
    const stops = waiting.map((item) => {
      // Grid items in one row follow each other from left to right. The order
      // comes from their place in the grid: observers report in any order.
      const column = item.parentElement?.matches("ul.grid, dl.grid")
        ? Array.from(item.parentElement.children).indexOf(item) % 4
        : 0
      item.style.opacity = "0"
      item.style.transform = "translateY(40px)"
      return inView(
        item,
        () => {
          // Cleared afterwards so that hover effects can move the element.
          animate(
            item,
            { opacity: 1, y: [40, 0] },
            { duration: 0.8, ease, delay: column * 0.12 }
          ).then(() => show(item))
        },
        { margin: "0px 0px -60px 0px" }
      )
    })
    return () => {
      stops.forEach((stop) => stop())
      waiting.forEach(show)
    }
  }, [])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

/** A line of text whose words rise out of a mask when scrolled to. */
export function RisingWords({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node || prefersReducedMotion()) return
    if (node.getBoundingClientRect().top < window.innerHeight) return

    const words = Array.from(node.querySelectorAll<HTMLElement>("[data-word]"))
    words.forEach((word) => (word.style.transform = "translateY(110%)"))
    const stop = inView(
      node,
      () => {
        words.forEach((word, index) => {
          animate(
            word,
            { y: ["110%", "0%"] },
            { duration: 0.9, ease, delay: index * 0.07 }
          )
        })
      },
      { margin: "0px 0px -60px 0px" }
    )
    return () => {
      stop()
      words.forEach((word) => (word.style.transform = ""))
    }
  }, [text])

  return (
    <span ref={ref}>
      {text.split(" ").map((word, index) => (
        <Fragment key={index}>
          {index > 0 && " "}
          {/* The padding keeps descenders from being cut off by the mask. */}
          <span className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-top">
            <span data-word className="inline-block">
              {word}
            </span>
          </span>
        </Fragment>
      ))}
    </span>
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
