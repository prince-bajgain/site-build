import Image from "next/image";
import { Inter } from "next/font/google";
import { getTemplateAboutUs } from "@/services/public/template-about.api";
import CoreValuesHimalaya from "./component/Core_value";
import LeaderShipTeamHimalya from "./component/LeaderShip_Team";

const inter = Inter({ subsets: ["latin"] });

type AboutPageProps = {
  domain?: string;
};

const stats = [
  { value: "20+", label: "Team Members" },
  { value: "2026", label: "Years of Establishment" },
  { value: "400+", label: "Happy Guests" },
  { value: "50+", label: "Awards & Recognition" },
];

const defaultStory =
  "Nestled in the heart of London's Mayfair, The Royal Hotel has been a beacon of sophistication since 1892. Our grand architecture, impeccable service, and attention to every detail create an unforgettable experience.";

const defaultStoryTwo =
  "From our Michelin-starred restaurant to our world-class spa, every moment at The Royal is designed to exceed your expectations. We've hosted royalty, dignitaries, and discerning travelers from around the globe.";

export default async function AboutContent({ domain }: AboutPageProps) {
  const aboutUs = await getTemplateAboutUs(domain);

  const aboutStats = [
    {
      value: aboutUs.team_member_counts?.toString() || stats[0].value,
      label: stats[0].label,
    },
    {
      value: aboutUs.year_of_establishment?.toString() || stats[1].value,
      label: stats[1].label,
    },
    {
      value: aboutUs.happy_guests_count?.toString() || stats[2].value,
      label: stats[2].label,
    },
    {
      value: aboutUs.awards_count?.toString() || stats[3].value,
      label: stats[3].label,
    },
  ];

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative h-95 md:h-107.5 lg:h-122.5 overflow-hidden">
        <Image
          src={aboutUs.banner_img || "/goa_baech.jpg"}
          alt={aboutUs.banner_title || "About Us — Easy Stay Hotel"}
          fill
          priority
          className="object-cover object-center"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/45" />

        {/* Heading */}
        <div className="absolute inset-0 z-20 flex flex-col items-start justify-center px-6 lg:px-16">
          <h1 className="font-gill-sans text-3xl font-bold text-white md:text-4xl lg:text-5xl">
            {aboutUs.banner_title || "About Us"}
          </h1>
        </div>
      </section>

      {/* ─── About Story Section ─── */}
      <section className="bg-[#F6EEE7] py-16 md:py-20 lg:py-24 px-6 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 grid grid-cols-1 gap-10 lg:mb-16 lg:grid-cols-2 lg:gap-24">
            <div className="flex flex-col justify-start">
              <p className="mb-4 text-xs font-semibold font-georgia uppercase tracking-[0.2em] text-[#D4680A] font-georgia">
                About Us
              </p>
              <h2 className="text-[42px] md:text-[52px] font-light leading-[1.1] text-[#1A1A1A] font-gill-sans">
                {aboutUs.title1 || "Our Story"}
              </h2>
            </div>

            {/* Right — Body Text */}
            <div className="flex flex-col justify-center space-y-6 text-[17px] leading-[1.85] text-neutral-9">
              <p className={inter.className}>
                {aboutUs.title1 || defaultStory}
              </p>
              <p className={inter.className}>
                {aboutUs.title2 || defaultStoryTwo}
              </p>
            </div>
          </div>

          {/* Full-width Image */}
          <div className="relative w-full h-65 md:h-90 lg:h-115 overflow-hidden rounded-xl">
            <Image
              src={aboutUs.section_img || "/goa_baech.jpg"}
              alt={aboutUs.banner_title || "Easy Stay Hotel — interior"}
              fill
              priority
              className="object-cover object-center"
            />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 pt-14 lg:grid-cols-4 lg:pt-16">
            {aboutStats.map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center text-center"
              >
                <h3 className="mb-3 text-[36px] font-semibold font-gill-sans text-[#D4680A] md:text-[42px]">
                  {item.value}
                </h3>

                <p className="max-w-42.5 text-[11px] uppercase tracking-[0.15em] text-neutral-600 md:text-xs font-gill-sans">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Sections */}
      <CoreValuesHimalaya />
      <LeaderShipTeamHimalya />
    </div>
  );
}
