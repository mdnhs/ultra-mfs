import Image from "next/image"

export function Icon({
  name,
  size,
  className,
}: {
  name: string
  size: number
  className?: string
}) {
  return (
    <Image
      src={`/icons/${name}.svg`}
      alt=""
      width={size}
      height={size}
      className={className}
    />
  )
}
