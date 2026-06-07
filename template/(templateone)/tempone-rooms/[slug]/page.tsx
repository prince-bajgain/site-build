import Image from "next/image";
import { notFound } from "next/navigation";
import Container from "@/components/ui/container";
import { CheckCircle } from "lucide-react";
import Link from "next/link";
import { getRoomBySlug } from "@/services/public/room.api";

export default async function RoomDetails({ slug }: { slug: string }) {
  const rawRoom = await getRoomBySlug(slug);

  if (!rawRoom?.data) return notFound();

  const r = rawRoom.data;


  const mainImage = r.main_image || "/placeholder.jpg";


  const galleryImages =
    r.room_image?.length > 0
      ? r.room_image.map((img: any) => img.image || img)
      : [mainImage, mainImage, mainImage];


  const category =
    typeof r.room_type === "object"
      ? r.room_type?.name
      : "ROOM";

  const facilities =
    r.facilities?.map((f: any) => f.name) || [];

  const room = {
    name: `Room ${r.room_number}`,
    guests: r.capacity ?? 0,
    category,
    price: r.price ?? 0,
    facilities,
    description: "",
    image: mainImage,
  };

  return (
    <div className="bg-primary/10">
      {/* Gallery Section */}
      <section className="py-14">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-[3fr_1fr] gap-3">

            <div className="relative h-[250px] md:h-[400px] lg:h-[450px]">
              <Image
                src={galleryImages[0]}
                alt={room.name}
                fill
                className="object-cover"
                priority
              />
            </div>

            <div className="hidden md:grid grid-rows-2 gap-3 h-62.5 md:h-100 lg:h-112.5">
              {galleryImages.slice(1, 3).map((img, idx) => (
                <div key={idx} className="relative h-full">
                  <Image
                    src={img}
                    alt=""
                    fill
                    className="object-cover"
                  />

                  {idx === 1 && (
                    <div className="absolute bottom-3 right-3">
                      <span className="bg-background text-primary text-xs font-semibold px-4 py-2 hover:bg-primary hover:text-background transition">
                        SHOW ALL PHOTOS
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>

          </div>
        </Container>
      </section>

      {/* Content */}
      <section className="pb-8">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            <div className="lg:col-span-2">

              <h1 className="text-2xl md:text-3xl font-bold text-primary-12 mb-4"
                style={{ fontFamily: "var(--font-cormorant)" }}>
                {room.name}
              </h1>

              <div className="flex flex-wrap items-center gap-2 text-sm text-primary-12/70">
                <span className="text-primary-12">{room.guests} Guests</span>
                <span className="text-primary-12">•</span>
                <span className="text-primary-12">{room.category}</span>
              </div>

              <div className="mb-8 mt-6">
                <h3 className="text-2xl font-bold mb-4"
                  style={{ fontFamily: "var(--font-cormorant)" }}>
                  Room Description
                </h3>

                <p className="text-pr/80 leading-relaxed">
                  {room.description || "Experience perfection in our elegantly appointed rooms. Each space is meticulously designed to provide comfort and luxury."}
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4"
                  style={{ fontFamily: "var(--font-cormorant)" }}>
                  Room Facilities
                </h3>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-4">
                  {(room.facilities || ["Mini Bar", "Air Conditioning", "Safe Box", "Broadband Wi-Fi", "Daily Cleaning", "Room Service"]).map((facility, index) => (
                    <div key={index} className="flex items-center gap-3 group">
                      <div className="w-10 h-10 flex items-center justify-center">
                        <CheckCircle size={16} className="text-primary" />
                      </div>
                      <span className="text-sm font-medium text-primary/80">{facility}</span>
                    </div>
                  ))}
                </div>

              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-neutral-1 border border-foreground/80 p-8">
                <div className="mb-8">
                  <p className="text-xs font-bold tracking-[0.2em] text-primary-12 uppercase mb-2">Total Price</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-primary italic" style={{ fontFamily: "var(--font-cormorant)" }}>Rs {room.price}/night</span>
                  </div>
                </div>

                <div className="space-y-4 pt-6">
                  <Link
                    href="/booking"
                    className="block w-full text-center bg-primary text-[#FDFDFD] py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-primary/80 transition-all duration-300"
                  >
                    Book Now
                  </Link>
                  <button className="w-full font-bold border border-primary text-primary py-4 text-xs tracking-[0.2em] uppercase hover:bg-primary hover:text-background transition-all duration-300">
                    Contact Us
                  </button>
                </div>

              </div>
            </div>

          </div>
        </Container>
      </section>

    </div>
  );
}