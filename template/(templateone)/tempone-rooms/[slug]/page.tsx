"use client";

import Image from "next/image";
import Container from "@/components/ui/container";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

import { Room, RoomDetailSchema, RoomFacilityItem } from "@/schema/public/room";
import z from "zod";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getRoomBySlug } from "@/services/public/room.api";
import { BACKEND_URL } from "@/apiConfig/backendURL";

const getImageUrl = (path?: string | null) => {
  if (!path) return "/placeholder.jpg";

  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  if (path.startsWith("/media/")) {
    return `${BACKEND_URL}${path}`;
  }

  return `${BACKEND_URL}/media/${path}`;
};

type RoomDetail = z.infer<typeof RoomDetailSchema>;

interface RoomCardProps {
  slug: string;
}


export default function RoomDetails({
  slug
}: RoomCardProps) {

  const router = useRouter();

  const [room, setRoom] = useState<RoomDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        setLoading(true);

        const res = await getRoomBySlug(slug);
        setRoom(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchRoom();
    }
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="min-h-screen pt-20">
        <p className="text-2xl text-neutral-500">
          Room not found.
        </p>
      </div>
    );
  }



  const images = room.room_image && room.room_image.length > 0
    ? room.room_image.map((img: any) => getImageUrl(img?.image || img))
    : [getImageUrl(room.main_image)];

  const mainImage = getImageUrl(room.main_image) || room.room_image?.[0].image;

  const galleryImages =
    images.length >= 3
      ? images
      : [
        images[0] || mainImage,
        images[1] || images[0] || mainImage,
        images[2] || images[0] || mainImage,
      ];


  const category =
    typeof room.room_type === "object"
      ? room.room_type?.name
      : "ROOM";

  const facilities =
    room.facilities?.map((f: any) => f.name) || [];

  const data = {
    name: `Room ${room.room_number}`,
    guests: room.capacity ?? 0,
    category,
    price: room.price ?? 0,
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

            <div className="relative h-62.5 md:h-100 lg:h-112.5">
              <Image
                src={galleryImages[0]}
                alt={data.name}
                unoptimized
                fill
                className="object-cover object-center transition-transform duration-700 cursor-pointer ease-in-out group-hover:scale-105"
                priority
              />
            </div>

            <div className="hidden md:grid grid-rows-2 gap-3 h-62.5 md:h-100 lg:h-112.5">
              {galleryImages.slice(1, 3).map((img, idx) => (
                <div key={idx} className="relative h-full">
                  <Image
                    src={img}
                    alt=""
                    unoptimized
                    fill
                    className="object-cover object-center transition-transform duration-700 cursor-pointer ease-in-out group-hover:scale-105"
                  />

                  {/* {idx === 1 && (
                    <div className="absolute bottom-3 right-3">
                      <span className="bg-background text-primary text-xs font-semibold px-3 py-2 hover:bg-primary hover:text-background transition">
                        SHOW ALL PHOTOS
                      </span>
                    </div>
                  )} */}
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

            {/* LEFT CONTENT */}
            <div className="lg:col-span-2">

              <h1
                className="text-2xl md:text-3xl font-bold text-[#0D243A] mb-4"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {room.name}
              </h1>

              <div className="flex flex-wrap items-center gap-2 text-[15px] font-light text-[#0D243A]">
                <span className="pr-1">{room.capacity} Guests</span>
                <span>•</span>
                <span>{room.room_type?.name}</span>
              </div>

              {/* FACILITIES */}
              <div className="mt-6">
                <h3
                  className="text-2xl font-bold mb-3"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  Facilities
                </h3>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-y-2 gap-x-4">
                  {room.facilities?.map((facility, index) => (
                    <div key={index} className="flex items-center gap-2 group">
                      <div className="w-10 h-10 flex items-center justify-center">
                        <CheckCircle size={16} className="text-[#D3A938]" />
                      </div>
                      <span className="text-[15px] font-medium text-[#0D243A]">
                        {facility.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT SIDEBAR */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-neutral-1 border border-[#E9EAEB] p-8">
                <div className="mb-8">
                  <p className="text-xs font-bold tracking-[0.2em] text-primary-12 uppercase mb-2">
                    Total Price
                  </p>

                  <span
                    className="text-3xl font-bold text-primary italic"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    Rs {room.price}/night
                  </span>
                </div>

                <div className="space-y-4 pt-6">
                  <Link
                    href={`/hotelrooms/${slug}/booking`}
                    className="block w-full text-center bg-primary text-[#FDFDFD] py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-primary/90 transition-all duration-300 cursor-pointer"
                  >
                    Book Now
                  </Link>

                  <button className="w-full font-bold border border-primary text-primary py-4 text-xs tracking-[0.2em] uppercase hover:bg-primary hover:text-background transition-all duration-300 cursor-pointer"
                    onClick={() => router.push(`/contact`)}>
                    Contact Us
                  </button>
                </div>
              </div>
            </div>

          </div>
        </Container>
      </section>

    </div >
  );
}