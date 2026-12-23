"use client"

import { contact } from "@/lib/site"
import { Icon } from "@/components/site/icon"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const control =
  "h-auto rounded-xl bg-white px-[18px] py-[15px] text-base leading-[1.65] shadow-none placeholder:text-muted-foreground/70 md:text-base"

export function ContactForm() {
  // No backend yet: hand the message to the visitor's email app.
  function onSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const body = `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(String(data.get("subject")))}&body=${encodeURIComponent(body)}`
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex min-w-0 flex-1 flex-col gap-5 rounded-3xl border bg-card p-6 shadow-[0_24px_56px_rgb(10_23_41/0.06)] sm:p-10"
    >
      <h3 className="text-2xl leading-[1.3] font-bold tracking-[-0.005em]">
        Send us a message
      </h3>
      <FieldGroup className="flex-1 gap-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field className="gap-2">
            <FieldLabel htmlFor="name" className="font-semibold">
              Your Name *
            </FieldLabel>
            <Input
              id="name"
              name="name"
              required
              autoComplete="name"
              placeholder="Enter your name"
              className={control}
            />
          </Field>
          <Field className="gap-2">
            <FieldLabel htmlFor="email" className="font-semibold">
              Your Email *
            </FieldLabel>
            <Input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="Enter your email"
              className={control}
            />
          </Field>
        </div>
        <Field className="gap-2">
          <FieldLabel htmlFor="subject" className="font-semibold">
            Subject
          </FieldLabel>
          <Input
            id="subject"
            name="subject"
            placeholder="What is this about?"
            className={control}
          />
        </Field>
        <Field className="flex-1 gap-2">
          <FieldLabel htmlFor="message" className="font-semibold">
            Your Message
          </FieldLabel>
          <Textarea
            id="message"
            name="message"
            placeholder="Write your message…"
            className={`${control} min-h-32 flex-1`}
          />
        </Field>
      </FieldGroup>
      <Button type="submit" size="pill" className="w-full">
        Send Message
        <Icon name="arrow-right-navy" size={18} />
      </Button>
    </form>
  )
}
