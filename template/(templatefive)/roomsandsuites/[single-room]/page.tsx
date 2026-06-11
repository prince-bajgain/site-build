"use client";

import { RoomDetail } from "@/schema/public/room";
import RoomDetails from "./components/Room-details";
import RoomImageCarousel from "./components/Room-image-carousel";

export default function RoomDetailPage({ slug, rooms }: { slug: string, rooms: RoomDetail }) {
  return (
    <>
      <RoomImageCarousel
        slug={slug}
        rooms={rooms}
      />

      <RoomDetails
        slug={slug}
        rooms={rooms}
      />
    </>
  );
}
