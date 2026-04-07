import Image from "next/image"

export function TemplateThumbnail({ src, name }: { src: string; name: string }) {
    console.log(src);
    
  return (
    <div className="relative w-full aspect-[16/9] overflow-hidden rounded-t-l bg-gray-900">
      <Image
        src={src}
        alt={name}
        fill
        className="object-cover"
        unoptimized
      />
{/* 
      <div className="absolute inset-0 bg-gradient-to-b from-slate-700 via-slate-800 to-slate-900 flex flex-col items-center justify-center gap-1">
        <p className="text-white/60 text-2xl font-serif italic text-center px-4">
          Where History<br />Meets <span className="text-white">Luxury</span>
        </p>
      </div> */}
    </div>
  )
}