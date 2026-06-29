import { getImageUrl } from "@/utils/getImageUrl"
import Image from "next/image"

type PageBannerProps = {
  name: string
  image: string
  title: string
}

export default function PageBanner({ name, image, title }: PageBannerProps) {
  return (
    <section className="relative h-80 sm:h-80 md:h-96 lg:h-120">
      {/* Background image */}
      <Image
        src={getImageUrl(image)}
        alt={name}
        fill
        priority
        className="object-cover object-center"
      />

      {/* Gradient overlay — stronger at bottom for legibility on mobile */}
      <div className="absolute inset-0 bg-linear-to-t from-primary/70 via-primary/30 to-primary/20 z-10" />

      {/* Content */}
      <div className="absolute inset-0 z-20 flex flex-col justify-end items-center pb-8 sm:pb-10 md:justify-center md:pb-0">
        <h1
          className="text-neutral-1 text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-heading text-center px-4 leading-tight tracking-wide"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          {title}
        </h1>
        <hr className="w-16 sm:w-20 md:w-26 h-0.5 mt-3 bg-secondary border-0" />
      </div>
    </section>
  )
}