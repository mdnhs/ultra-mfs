import { cn } from "@/lib/utils"
import { Separator } from "@/components/ui/separator"
import { ButtonLink } from "@/components/site/button-link"
import { CheckItem } from "@/components/site/check-item"
import { Icon } from "@/components/site/icon"
import { Section } from "@/components/site/section"
import { SectionHeader } from "@/components/site/section-header"

const plans = [
  {
    name: "Free Trial",
    price: "10 orders",
    text: "Free grass cut or snow removal orders to test our quality.",
    features: [
      "10 free grass cut or snow removal orders",
      "QC verified on every order",
      "24/7 service team",
    ],
    cta: { label: "Start Free Trial", href: "/contact" },
  },
  {
    name: "First Month",
    price: "50% off",
    text: "Half price on all grass cut and snow removal orders after signing up.",
    features: [
      "50% off grass cut orders",
      "50% off snow removal orders",
      "Valid for your first month",
    ],
    cta: { label: "Claim Offer", href: "/offer" },
    popular: true,
  },
  {
    name: "Custom Quote",
    price: "Per order",
    text: "Pricing based on your client servers, order types and volume.",
    features: [
      "All order types covered",
      "500+ submissions per day",
      "Rush service available",
    ],
    cta: { label: "Request a Quote", href: "/contact" },
  },
]

export function PricingPlans() {
  return (
    <Section containerClassName="flex flex-col gap-10 lg:gap-14">
      <SectionHeader
        align="center"
        eyebrow="Pricing"
        title="Simple ways to get started"
        description="Per-order pricing tailored to your platform and volume — no long-term commitment."
      />
      <ul className="grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <li
            key={plan.name}
            className={cn(
              "flex flex-col gap-6 rounded-3xl border px-6 py-10 sm:px-9 lg:min-h-[521px]",
              plan.popular
                ? "border-navy-900 bg-navy-900 text-white"
                : "bg-muted"
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-xl leading-[1.35] font-bold">{plan.name}</h3>
              {plan.popular && (
                <span className="rounded-full bg-gold-500 px-3 py-[5px] text-sm leading-normal font-medium text-navy-900">
                  Most popular
                </span>
              )}
            </div>
            <p
              className={cn(
                "text-[44px] leading-[1.15] font-extrabold tracking-[-0.015em]",
                plan.popular && "text-gold-300"
              )}
            >
              {plan.price}
            </p>
            <p
              className={cn(
                "text-base leading-[1.65]",
                plan.popular ? "text-white/70" : "text-muted-foreground"
              )}
            >
              {plan.text}
            </p>
            <Separator
              className={cn("h-px w-full", plan.popular && "bg-navy-700")}
            />
            <ul className="flex flex-1 flex-col gap-3.5">
              {plan.features.map((feature) => (
                <CheckItem
                  key={feature}
                  className={plan.popular ? "text-white/90" : undefined}
                >
                  {feature}
                </CheckItem>
              ))}
            </ul>
            <ButtonLink
              href={plan.cta.href}
              variant={plan.popular ? "default" : "dark"}
            >
              {plan.cta.label}
              <Icon
                name={plan.popular ? "arrow-right-navy" : "arrow-right-white"}
                size={18}
              />
            </ButtonLink>
          </li>
        ))}
      </ul>
    </Section>
  )
}
