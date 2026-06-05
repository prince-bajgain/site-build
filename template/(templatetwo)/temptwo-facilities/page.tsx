import Image from "next/image";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

const facilities = [
  {
    id: 1,
    title: "Spa & Wellness",
    description:
      "Our award-winning spa offers a sanctuary of calm with a 20m heated pool, vitality pool, sauna, steam room, and experience showers. Choose from over 50 treatments using products from La Prairie and Aromatherapy Associates.",
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&q=80",
  },
  {
    id: 2,
    title: "Grand Ballroom",
    description:
      "Our award-winning spa offers a sanctuary of calm with a 20m heated pool, vitality pool, sauna, steam room, and experience showers. Choose from over 50 treatments using products from La Prairie and Aromatherapy Associates.",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=900&q=80",
  },
  {
    id: 3,
    title: "Fitness Center",
    description:
      "State-of-the-art equipment with personal trainers available around the clock. Our gym features the latest Technogym machines, free weights, and dedicated stretching zones.",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900&q=80",
  },
  {
    id: 4,
    title: "Rooftop Pool",
    description:
      "Infinity pool with panoramic city views, heated and open year-round for hotel guests. Experience the city skyline from our iconic rooftop terrace.",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900&q=80",
  },
  {
    id: 5,
    title: "Fine Dining",
    description:
      "Michelin-starred restaurant serving contemporary European cuisine crafted from the finest seasonal ingredients sourced from local producers and global markets.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80",
  },
  {
    id: 6,
    title: "Garden Courtyard",
    description:
      "A tranquil open-air retreat surrounded by lush botanical gardens — the perfect place to unwind, read, or enjoy an al-fresco breakfast in serene surroundings.",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80",
  },
];

function FacilityCard({
  facility,
}: {
  facility: (typeof facilities)[number];
}) {
  return (
    <div className="bg-foreground flex flex-col group cursor-pointer overflow-hidden">

      {/* Image */}
      <div className="relative overflow-hidden aspect-video lg:aspect-auto h-100 lg:h-125">
        <Image
          src={facility.image}
          alt={facility.title}
          fill
          className="object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-105"
    sizes="(max-width: 768px) 100vw, 50vw"
  />
</div>

      <div className="px-6 py-6">
        <h3
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-2xl md:text-4xl font-light text-background mb-3 leading-snug"
        >
          {facility.title}
        </h3>

        <p className={` ${inter.className}text-[12px] md:text-[16px] text-background/80 leading-[1.85]`}>
          {facility.description}
        </p>
      </div>
    </div>
  );
}

const Facility = () => {
  return (
    <div className="bg-himalyan-2 min-h-screen ">

      {/* ─── Hero Banner ─── */}
      <section className="relative w-full h-80 md:h-125 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1600&q=80"
          alt="Facilities"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />

        <div className="absolute inset-0 bg-foreground/45" />

        <div className="absolute inset-0 flex items-center px-8 lg:px-16 pt-40">
          <h1
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-background/80 text-4xl md:text-7xl font-semibold tracking-wide"
          >
            Facilities
          </h1>
        </div>
      </section>

      {/* ─── Facilities Section ─── */}
      <main className="bg-background min-h-screen ">
        <div className="max-w-7xl mx-auto py-16">


          <div className="border border-background p-4 lg:p-5 bg-background">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
              {facilities.map((facility) => (
                <FacilityCard
                  key={facility.id}
                  facility={facility}
                />
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Facility;