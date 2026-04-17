import Image from "next/image";

interface RoomsProps {
    name: string;
    price: string;
    image: string;
}

const rooms: RoomsProps[] = [
    {
        name: "Standard Room",
        price: "From $1,200/night",
        image: "/public/about-banner.png",
    },
    {
        name: "Deluxe Room",
        price: "From $1,800/night",
        image: "/public/about-banner.png",
    },
    {
        name: "Royal Suites",
        price: "From $3,200/night",
        image: "/public/about-banner.png",
    },
];

export default function RoomsSection() {
    return (
        <section className="bg-[#FDFDFD] py-16 px-6 text-center">
            <div className="text-center mb-10">
                <p className="text-sm font-bold text-[#C9960C] uppercase mb-2">
                    Accommodations
                </p>
                <h2
                    className="text-2xl md:text-3xl font-bold text-primary-12 mb-3 
  after:content-[''] after:block after:w-14 after:h-[2px] 
  after:bg-[#C9960C] after:mt-1 after:mx-auto"
                    style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                    Luxury Rooms &amp; Suites
                </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto">
                {rooms.map((room) => (
                    <div
                        key={room.name}
                    >
                        <div className="relative w-full aspect-[4/3] overflow-hidden">
                            <Image
                                src={room.image}
                                alt={room.name}
                                fill
                                unoptimized
                                className="object-cover"
                            />
                          

                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                            <div className="absolute bottom-0 left-0 right-0 p-5 text-left">
                                <p className="text-[9px] tracking-[2px] font-light text-[#D3A938] uppercase mb-1">
                                    {room.price}
                                </p>
                                <p
                                    className="text-lg md:text-xl font-bold text-[#FDFDFD] mb-3"
                                    style={{ fontFamily: 'var(--font-cormorant)' }}
                                >
                                    {room.name}
                                </p>
                            </div>
                        </div>
                          </div>
                ))}
                    </div>
        </section>

    );
}