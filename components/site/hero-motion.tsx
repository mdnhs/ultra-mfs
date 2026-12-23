import { cn } from "@/lib/utils"

/** A heading line that slides up out of a mask as the page opens. */
export function MaskedLine({
  delay = 0,
  children,
}: {
  delay?: number
  children: React.ReactNode
}) {
  return (
    <span className="-mb-[0.15em] block overflow-hidden pb-[0.15em]">
      <span
        className="block in-data-entered:animate-none! motion-safe:animate-rise-line"
        style={{ animationDelay: `${delay}ms` }}
      >
        {children}
      </span>
    </span>
  )
}

/** Props that fade a block up as the page opens, `delay` milliseconds in. */
export function riseIn(delay: number, className?: string) {
  return {
    className: cn(
      "in-data-entered:animate-none! motion-safe:animate-rise-in",
      className
    ),
    style: { animationDelay: `${delay}ms` },
  }
}
