import Link from "next/link"

import { cn } from "@/lib/utils"
import { Icon } from "@/components/site/icon"

export function IconCard({
  icon,
  title,
  text,
  href,
  className,
}: {
  icon: string
  title: string
  text: string
  href?: string
  className?: string
}) {
  return (
    <li
      className={cn(
        "relative flex flex-col gap-[18px] rounded-[20px] border bg-card p-8",
        "transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_44px_rgb(10_23_41/0.12)]",
        href && "hover:border-gold-500",
        className
      )}
    >
      <span className="flex size-14 items-center justify-center rounded-2xl border border-gold-100 bg-gold-50">
        <Icon name={icon} size={28} />
      </span>
      <h3 className="text-xl leading-[1.35] font-bold">
        {href ? (
          <Link href={href} className="after:absolute after:inset-0">
            {title}
          </Link>
        ) : (
          title
        )}
      </h3>
      <p className="text-base leading-[1.65] text-muted-foreground">{text}</p>
    </li>
  )
}
