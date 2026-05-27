import Image from "next/image";
import HeroSection from "@/components/template-five/Hero-section";
import BenefitsSection from "@/components/template-five/Benefits-section";
import TeamCarouselSection from "@/components/template-five/Teams-carousel";
import { getTemplateAboutUs } from "@/services/public/template-about.api";

type AboutPageProps = {
  domain?: string;
};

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

const defaultStory =
  "Nestled in the heart of London's Mayfair, The Royal Hotel has been a beacon of sophistication since 1892. Our grand architecture, impeccable service, and attention to every detail create an unforgettable experience.";

const defaultStoryTwo =
  "From our Michelin-starred restaurant to our world-class spa, every moment at The Royal is designed to exceed your expectations. We've hosted royalty, dignitaries, and discerning travelers from around the globe.";

export default async function AboutUS({ domain }: AboutPageProps) {
  const aboutUs = await getTemplateAboutUs(domain);

  const aboutStats = [
    {
      value: aboutUs.team_member_counts?.toString() || "0",
      label: "Team Members",
    },
    {
      value: aboutUs.year_of_establishment?.toString() || "0",
      label: "Years of Establishment",
    },
    {
      value: aboutUs.happy_guests_count?.toString() || "0",
      label: "Happy Guests",
    },
    {
      value: aboutUs.awards_count?.toString() || "0",
      label: "Awards & Recognition",
    },
  ];

  return (
    <>
      <HeroSection title={aboutUs.banner_title || "About Us"} />

      <section className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-20 lg:py-20">
        <div className="flex flex-col items-center text-center mb-10">
          <p className="text-base tracking-[0.25em] uppercase text-gray-400 font-medium mb-3">
            About Us
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-light text-gray-900 tracking-tight"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            {aboutUs.title1 || "Our Story"}
          </h2>
        </div>

        <div className="relative w-full h-85 sm:h-105 lg:h-130 mb-10 overflow-hidden">
          <Image
            src={aboutUs.section_img || "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1800&auto=format&fit=crop&q=80"}
            fill
            alt={aboutUs.banner_title || "Maison Sereno interior"}
            className="object-cover grayscale"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <div className="flex flex-col gap-5">
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed text-center">
            {aboutUs.title1 || defaultStory}
          </p>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed text-center">
            {aboutUs.title2 || defaultStoryTwo}
          </p>
        </div>
      </section>

      <section className="w-full bg-[#f5f5f3] px-8 py-2 md:py-8 md:px-12">
        <div className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-4">
          {aboutStats.map(({ value, label }) => (
            <div key={label} className="flex flex-col gap-3 px-8 py-10">
              <span className="leading-none text-xl tracking-tight text-[#1a1a1a]">
                {value}
              </span>

              <span className="font-inter text-xs font-normal uppercase tracking-[0.14em]">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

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
