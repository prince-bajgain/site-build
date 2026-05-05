"use client";

import RoomDetails from "./components/Room-details";
import RoomImageCarousel from "./components/Room-image-carousel";

export default function RoomDetailPage() {
  return (
    <>
      <RoomImageCarousel
        roomName="Room 202"
        images={[
          "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1400&auto=format&fit=crop&q=80",
          "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1400&auto=format&fit=crop&q=80",
          "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1400&auto=format&fit=crop&q=80",
        ]}
      />

      <RoomDetails
        roomNumber="202"
        guests={2}
        roomType="Standard Room"
        price={5000}
        currency="Rs"
        facilities={[
          { icon: "Waves", label: "Infinity Pool" },
          { icon: "Dumbbell", label: "Private Gym" },
          { icon: "ParkingCircle", label: "Underground Parking" },
          { icon: "Wind", label: "Central Cooling" },
          { icon: "ShieldCheck", label: "24/7 Security" },
          { icon: "Wine", label: "Wine Cellar" },
        ]}
        onBook={() => console.log("Book now")}
        onContact={() => console.log("Contact us")}
      />
    </>
  );
}
