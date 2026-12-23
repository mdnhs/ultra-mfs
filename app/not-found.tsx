import { ButtonLink } from "@/components/site/button-link"
import { HeaderSpacer } from "@/components/site/header-spacer"

export default function NotFound() {
  return (
    <section className="flex min-h-[560px] flex-col bg-navy-900 px-5 text-white sm:px-6">
      <HeaderSpacer />
      <div className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col items-start justify-center gap-5 py-16">
        <h1 className="text-4xl leading-[1.15] font-extrabold sm:text-[44px]">
          Page not found
        </h1>
        <p className="text-lg leading-[1.65] text-white/80">
          The page you are looking for does not exist.
        </p>
        <ButtonLink href="/">Back to Home</ButtonLink>
      </div>
    </section>
  )
}
