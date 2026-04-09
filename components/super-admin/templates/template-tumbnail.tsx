import Image from "next/image"
import { TemplatePreviewNavbar } from "./template-navbar"

export function TemplateThumbnail({
  src,
  name,
}: {
  src: string
  name: string
}) {
  return (
    <div className="w-full rounded-sm overflow-hidden bg-gray-900">
      {/* Navbar */}
      <TemplatePreviewNavbar />

      {/* Image  */}
      <div className="relative w-full aspect-[16/9]">
        <Image
          src={src}
          alt={name}
          fill
          className="object-cover"
        />
      </div>

    </div>
  )
}
