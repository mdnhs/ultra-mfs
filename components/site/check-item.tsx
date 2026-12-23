import { cn } from "@/lib/utils"
import { Icon } from "@/components/site/icon"

export function CheckItem({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <li
      className={cn(
        "flex items-center gap-3 text-base leading-[1.65] font-semibold",
        className
      )}
    >
      <Icon name="check-circle" size={22} className="shrink-0" />
      {children}
    </li>
  )
}
