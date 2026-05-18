import HeroSection from "./components/Hero-section";
import OurStorySection from "./components/Our-story";
import AwardsSection from "./components/Awards-section";
import RoomsCarouselSection from "./components/Rooms-carousel";
import FacilitiesSection from "./components/Facilities-section";
import BenefitsSection from "../../../components/template-five/Benefits-section";
import TeamCarouselSection from "../../../components/template-five/Teams-carousel";

const myBenefits = [
  {
    number: "01",
    title: "Best Rate Guarantee",
    description:
      "Book directly with us and enjoy the lowest rates available, guaranteed. If you find a lower price, we'll match it.",
  },
  {
    number: "02",
    title: "24/7 Concierge Service",
    description:
      "Our dedicated concierge team is available around the clock to arrange theatre tickets, restaurant reservations, and bespoke experiences.",
  },
  {
    number: "03",
    title: "Personalised Experience",
    description:
      "From pillow preferences to dietary requirements, we remember every detail to tailor your stay perfectly.",
  },
  {
    number: "04",
    title: "Wellness & Wellbeing",
    description:
      "Enjoy complimentary access to our spa facilities, morning yoga sessions, and a curated wellness minibar in every room.",
  },
  {
    number: "05",
    title: "Complimentary Upgrades",
    description:
      "Loyalty members enjoy complimentary room upgrades, late checkout, and exclusive access to our private lounge.",
  },
  {
    number: "06",
    title: "Prime Location",
    description:
      "Situated in the heart of Mayfair, steps away from Hyde Park, Bond Street, and London's finest cultural landmarks.",
  },
];

const defaultReviews = [
  {
    name: "Eleanor Whitfield",
    saying:
      "An absolutely transcendent experience. Every detail was perfection — from the silk linens to the impeccable service.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "James Harrington",
    saying:
      "Maison Sereno redefined luxury for me. The staff anticipated our every need before we even knew we had one.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Sofia Delacroix",
    saying:
      "I have stayed in the finest hotels across Europe, but nothing compares to the warmth and elegance found here.",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Marcus Okonkwo",
    saying:
      "A sanctuary unlike any other. The cuisine, the ambiance, the rooms — each a masterpiece in its own right.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Isabelle Fontaine",
    saying:
      "From arrival to departure, every moment felt curated just for us. Truly the pinnacle of hospitality.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80",
  },
];

export default function TempFiveHomePage() {
  return (
    <main>
      <HeroSection />
      <OurStorySection />
      <FacilitiesSection />
      <RoomsCarouselSection />
      <AwardsSection />
      <TeamCarouselSection
        eyebrow="Guests Review"
        heading="What Our Guests Say"
        reviews={defaultReviews}
      />
      <BenefitsSection
        eyebrow="Benefits"
        heading="What makes us different"
        benefits={myBenefits}
      />
    </main>
  );
}
