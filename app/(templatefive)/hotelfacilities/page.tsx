import HeroSection from "@/components/template-five/Hero-section";
import HotelFacilitiesSection from "./components/Hotel-Facilities-section";

export default function HotelFacilities() {
  return (
    <>
      <HeroSection title="Facilities" />
      <HotelFacilitiesSection
        facilities={[
          {
            number: "01",
            title: "Spa & Wellness",
            description: "Our award-winning spa offers a sanctuary of calm...",
            image:
              "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&auto=format&fit=crop&q=80",
          },
          {
            number: "02",
            title: "Fitness Center",
            description: "State-of-the-art equipment and personal training...",
            image:
              "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&auto=format&fit=crop&q=80",
          },
          {
            number: "03",
            title: "Grand Ballroom",
            description: "Elegant event space for up to 500 guests...",
            image:
              "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&auto=format&fit=crop&q=80",
          },
          {
            number: "04",
            title: "Rooftop Pool",
            description:
              "An infinity pool with panoramic city views, open year-round with heated water and poolside service.",
            image:
              "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&auto=format&fit=crop&q=80",
          },

          {
            number: "04",
            title: "Rooftop Pool",
            description:
              "An infinity pool with panoramic city views, open year-round with heated water and poolside service.",
            image:
              "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&auto=format&fit=crop&q=80",
          },
        ]}
      />
    </>
  );
}
