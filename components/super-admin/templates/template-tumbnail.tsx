import Image from "next/image"

export function TemplateThumbnail({
  src,
  name,
}: {
  src: string
  name: string
}) {
  return (
    <div className="relative w-full h-[190px] overflow-hidden rounded-sm bg-gray-100">
      <Image
        src={src || "/placeholder.png"}
        alt={name}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    </div>
  )
}