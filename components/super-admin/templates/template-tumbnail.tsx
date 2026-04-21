import Image from "next/image"

export function TemplateThumbnail({
  src,
  name,
}: {
  src: string
  name: string
}) {
  return (
    <div className="w-full rounded-none overflow-hidden bg-gray-900">

      {/* Image  */}
      <div className="relative w-full aspect-[16/9]">
        <Image
          src={src}
          alt={name}
          fill
          className="object-cover rounded-none"
          unoptimized
        />
      </div>

    </div>
  )
}
