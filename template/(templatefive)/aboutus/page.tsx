import AboutStatsSection from "./components/About-stat";
import OurStorySection from "../home/components/Our-story";
import HeroSection from "@/components/template-five/Hero-section";
import BenefitsSection from "@/components/template-five/Benefits-section";
import TeamCarouselSection from "@/components/template-five/Teams-carousel";

const OurCoreValues = [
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
];
const defaultReviews = [
  {
    name: "Eleanor Whitfield",
    saying: "Chief Executive Officer",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "James Harrington",
    saying: "Managing Director",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Sofia Delacroix",
    saying: "Head of Guest Experience",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Marcus Okonkwo",
    saying: "Director of Operations",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Isabelle Fontaine",
    saying: "Executive Chef",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80",
  },
];

export default function AboutUS() {
  return (
    <>
      <HeroSection title="About Us" />
      <OurStorySection />
      <AboutStatsSection />
      <BenefitsSection
        eyebrow="WHAT WE BELIEVE"
        heading="Our Core Values"
        benefits={OurCoreValues}
      />
      <TeamCarouselSection
        eyebrow="OUR PEOPLE"
        heading="Leadership Team"
        reviews={defaultReviews}
      />
    </>
  );
}
