import Link from "next/link"
import type { VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

// On hover a second colour sweeps in from the left. Icons are image files with a
// fixed colour, so they are recoloured with filters to stay legible on it.
const wipe =
  "relative isolate overflow-hidden before:absolute before:inset-0 before:-z-10 before:[clip-path:inset(0_100%_0_0)] before:transition-[clip-path] before:duration-500 hover:before:[clip-path:inset(0)] [&>img]:transition-[translate,filter] [&>img]:duration-300 hover:[&>img:last-child]:translate-x-1"

const wipeColors = {
  default:
    "before:bg-navy-700 hover:text-white hover:[&>img]:brightness-0 hover:[&>img]:invert",
  dark: "before:bg-gold-500 hover:text-navy-900 hover:[&>img]:brightness-0",
  "outline-light":
    "before:bg-white hover:text-navy-900 hover:[&>img]:brightness-0",
}

export function ButtonLink({
  className,
  variant,
  size = "pill",
  ...props
}: React.ComponentProps<typeof Link> & VariantProps<typeof buttonVariants>) {
  const key = variant ?? "default"
  return (
    <Link
      className={cn(
        buttonVariants({ variant, size }),
        key in wipeColors && [wipe, wipeColors[key as keyof typeof wipeColors]],
        className
      )}
      {...props}
    />
  )
}
