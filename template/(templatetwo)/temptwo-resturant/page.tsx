import Image from "next/image";


const Restaurant = () => {
    return (
        <div className="bg-himalyan-2 min-h-screen">
           {/* ─── Hero Banner ─── */}
                 <section className="relative w-full h-80 md:h-125 overflow-hidden">
                   <Image
                     src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1600&q=80"
                     alt="About Us — Hotel"
                     fill
                     priority
                     className="object-cover object-center"
                     sizes="100vw"
                   />
                   <div className="absolute inset-0 bg-black/45" />
                   <div className="absolute inset-0 flex items-center px-8 lg:px-16 pt-40">
                     <h1
                       style={{ fontFamily: "'Cormorant Garamond', serif" }}
                       className={`text-himalyan-2 text-4xl md:text-7xl font-semibold tracking-wide`}
                     >
                      Restaurant & Menu
                     </h1>
                   </div>
                 </section>
        </div>
    )
}

export default Restaurant