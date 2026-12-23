"use client"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export function FilterBar({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: string[]
  value: string
  onChange: (value: string) => void
}) {
  return (
    <ToggleGroup
      aria-label={label}
      value={[value]}
      // Pressing the active filter again keeps it selected.
      onValueChange={(next: string[]) => onChange(next[0] ?? value)}
      variant="outline"
      spacing={2.5}
      className="w-full flex-wrap"
    >
      {options.map((option) => (
        <ToggleGroupItem
          key={option}
          value={option}
          className="h-auto cursor-pointer rounded-full border-border px-[18px] py-2.5 leading-normal font-semibold shadow-none aria-pressed:border-navy-900 aria-pressed:bg-navy-900 aria-pressed:text-white"
        >
          {option}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
