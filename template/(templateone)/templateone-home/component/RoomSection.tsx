import Image from "next/image";

const rooms = [
  {
    id: 1,
    title: "Standard Room",
    price: "$1,200/NIGHT",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&q=80",
    amenities: ["Wifi", "Hair dryer", "Wardrobe", "Air Conditioning", "Hot Shower"],
  },
  {
    id: 2,
    title: "Deluxe Room",
    price: "$1,200/NIGHT",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=900&q=80",
    amenities: ["Wifi", "Hair dryer", "Wardrobe", "Mini Bar", "City View"],
  },
  {
    id: 3,
    title: "Royal Suites",
    price: "$1,200/NIGHT",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=900&q=80",
    amenities: ["Wifi", "Butler Service", "Jacuzzi", "Private Lounge", "Sea View"],
  },
];

function RoomCard({ room }: { room: (typeof rooms)[number] }) {
  return (
    <div className="relative group cursor-pointer h-full gap-6">
      {/* Image */}
      <Image
        src={room.image}
        alt={room.title}
        fill
        className="object-cover object-center"
        sizes="(max-width: 768px) 100vw, 33vw"
      />

      {/* Default gradient */}
      <div className="absolute inset-0 bg-linear-to-t from-foreground/80 via-foreground/20 to-transparent transition-opacity duration-400 group-hover:opacity-0" />

      {/* Hover gradient */}
      <div className="absolute inset-0 bg-linear-to-t from-foreground/90 via-foreground/55 to-foreground/10 opacity-0 transition-opacity duration-400 group-hover:opacity-100" />

      {/* Default — price + title only */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 transition-opacity duration-300 group-hover:opacity-0">
        <p className="text-[11px] font-bold tracking-[0.15em] uppercase text-secondary mb-1">
          From <span>{room.price}</span>
        </p>
        <h3
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-background text-3xl font-light leading-tight"
        >
          {room.title}
        </h3>
      </div>

      {/* Hover — price + title + amenities */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <p className="text-[11px] font-bold tracking-[0.15em] uppercase text-primary mb-1">
          From <span>{room.price}</span>
        </p>
        <h3
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-background text-3xl font-light leading-tight mb-4"
        >
          {room.title}
        </h3>
        <div className="flex flex-wrap gap-x-3 gap-y-1.5">
          {room.amenities.map((a) => (
            <span key={a} className="flex items-center gap-1.5 text-background text-xs">
              <span className="w-1 h-1 rounded-full bg-primary shrink-0" />
              {a}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function LuxuryRoomsSection() {
  return (
 <section className="w-full bg-neutral-1 py-20 lg:py-24">
            <div className="max-w-7xl mx-auto px-1 lg:px-2">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <p className="text-[14px] font-bold tracking-[0.22em] uppercase text-primary mb-5">
            Accommodations
          </p>
          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-4xl md:text-5xl font-light text-foreground mb-4 leading-tight"
          >
            Luxury Rooms &amp; Suites
          </h2>
          <span className="block w-16 h-0.5 bg-primary" />
        </div>

        {/* Cards Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
          style={{ height: "460px" }}
        >
          {rooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>

      </div>
    </section>
  );
}