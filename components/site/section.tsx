import { cn } from "@/lib/utils"
import { Reveal } from "@/components/site/motion"

export function Section({
  className,
  containerClassName,
  children,
  ...props
}: React.ComponentProps<"section"> & { containerClassName?: string }) {
  return (
    <section
      className={cn("px-5 py-16 sm:px-6 lg:py-[120px]", className)}
      {...props}
    >
      <Reveal
        className={cn("mx-auto w-full max-w-[1200px]", containerClassName)}
      >
        {children}
      </Reveal>
    </section>
  )
}
