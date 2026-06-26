import { BACKEND_URL } from "@/apiConfig/backendURL"
import { getImageUrl } from "@/utils/getImageUrl"
import Image, { StaticImageData } from "next/image"

type PageBannerProps = {
  name: string
  image: string
  title: string
}


export default function PageBanner({ name, image, title }: PageBannerProps) {
  return (
    <section className="relative h-60 md:h-120">
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-primary opacity-30 z-10" />

      {/* Background image */}
      <Image
        src={getImageUrl(image)}
        alt={name}
        fill
        priority
        className="object-cover"
      />

      {/* Content */}
      <div className="absolute inset-0 bg-primary/20 flex justify-center items-center z-20">
        <div className="flex flex-col items-center gap-1">
          <h1 className="text-neutral-1 text-4xl md:text-7xl font-heading" style={{ fontFamily: 'var(--font-cormorant)' }}>
            {title}
          </h1>
          <hr className="w-20 md:w-26 h-0.5 mb-7  bg-secondary border-0" />
        </div>

      </div>
    </section>
  )
}