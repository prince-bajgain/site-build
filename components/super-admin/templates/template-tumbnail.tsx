import { getImageUrl } from "@/utils/getImageUrl"
import Image from "next/image"

export function TemplateThumbnail({
  src,
  name,
}: {
  src: string
  name: string
}) {
  return (
    <div className="relative w-full h-47.5 overflow-hidden rounded-sm bg-gray-100">
      <Image
        src={getImageUrl(src)}
        alt={name}
        fill
        unoptimized
        className="object-cover"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    </div>
  )
}