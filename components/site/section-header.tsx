import { cn } from "@/lib/utils"
import { RisingWords } from "@/components/site/motion"

export function Eyebrow({
  tone = "light",
  children,
}: {
  tone?: "light" | "dark"
  children: React.ReactNode
}) {
  return (
    <p
      className={cn(
        "w-fit rounded-full border px-3.5 py-[7px] text-[13px] leading-[1.4] font-bold tracking-[0.12em] uppercase",
        tone === "light"
          ? "border-gold-100 bg-gold-50 text-gold-700"
          : "border-navy-700 bg-navy-800 text-gold-300"
      )}
    >
      {children}
    </p>
  )
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  className,
}: {
  eyebrow: string
  title: React.ReactNode
  description?: string
  tone?: "light" | "dark"
  align?: "left" | "center"
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" &&
          "mx-auto w-full max-w-[720px] items-center text-center",
        className
      )}
    >
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2
        data-words={typeof title === "string" || undefined}
        className={cn(
          "text-3xl leading-[1.15] font-extrabold tracking-[-0.015em] sm:text-[44px]",
          tone === "dark" && "text-white"
        )}
      >
        {typeof title === "string" ? <RisingWords text={title} /> : title}
      </h2>
      {description && (
        <p
          className={cn(
            "text-lg leading-[1.65]",
            tone === "dark" ? "text-white/70" : "text-muted-foreground"
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
