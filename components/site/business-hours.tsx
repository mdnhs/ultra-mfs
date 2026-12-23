import { Icon } from "@/components/site/icon"

const hours = [
  ["Monday – Friday", "8:00am – 8:00pm (GMT)"],
  ["Saturday", "10:00am – 2:00pm (GMT)"],
  ["Sunday", "Closed"],
]

export function BusinessHours({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="flex flex-col gap-3.5 rounded-[20px] border bg-card p-7">
        <h3 className="flex items-center gap-2.5 text-xl leading-[1.35] font-bold">
          <Icon name="clock" size={22} />
          Business Hours
        </h3>
        <dl className="flex flex-col gap-3.5 text-base leading-[1.65]">
          {hours.map(([day, time]) => (
            <div key={day} className="flex flex-wrap justify-between gap-x-4">
              <dt className="text-muted-foreground">{day}</dt>
              <dd className="font-semibold">{time}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
