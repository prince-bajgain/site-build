// /template/(templatefive)/roomsandsuites/[slug]/page.tsx
"use client";

import { RoomDetail } from "@/schema/public/room";
import RoomDetails from "./components/Room-details";
import RoomImageCarousel from "./components/Room-image-carousel";

export default function RoomDetailPage({ slug }: { slug: string }) {
  return (
    <>
      <RoomImageCarousel slug={slug} />
      <RoomDetails slug={slug} />
    </>
  );
}