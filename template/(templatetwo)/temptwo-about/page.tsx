"use client";

import { useMemo } from "react";
import Image from "next/image";
import Container from "@/components/ui/container";
import PageBanner from "@/components/(public)/PageBanner";
import HeadingStyle from "@/components/(public)/Layout/headingStyle";
import { useTemplateAbout } from "@/hooks/public/use-template-about";

const AboutContent = () => {
  const { aboutUs } = useTemplateAbout();

  const aboutStats = useMemo(() => {
    return [
      {
        number: aboutUs?.team_member_counts ?? 0,
        label: "Team Members",
        suffix: "+",
      },
      {
        number: aboutUs?.year_of_establishment ?? 0,
        label: "Years of Establishment",
        suffix: "",
      },
      {
        number: aboutUs?.happy_guests_count ?? 0,
        label: "Happy Guests",
        suffix: "+",
      },
      {
        number: aboutUs?.awards_count ?? 0,
        label: "Awards & Recognition",
        suffix: "+",
      },
    ];
  }, [aboutUs]);

  const bannerImage = aboutUs?.banner_img || "/public/about-banner.png";
  const sectionImage = aboutUs?.section_img || bannerImage;
  const sectionTitle = aboutUs?.banner_title || "";
  const storyText =
    aboutUs?.title1 ||
    "";
  const storyTextTwo =
    aboutUs?.title2 || "";
  const storyHtml = `${storyText}${storyTextTwo ? `<br /><br />${storyTextTwo}` : ""}`;

  return (
    <div>
      {/* Hero Banner */}
      <PageBanner image={bannerImage} title={sectionTitle} name={sectionTitle} />

      <section className="bg-white mb-6">
        <Container>
          {/* Heading */}
          <div className="text-start mt-10">
            <HeadingStyle
              title={sectionTitle}
              style="text-lg text-red-700 text-start mb-3"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-20">
            {/* Text Section */}
            <div className="flex-1">
              <h3
                className="text-2xl md:text-3xl font-bold text-primary-12 mb-3 after:content-[''] after:block after:w-14 after:h-0.5 after:bg-red-300 after:mt-2"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {sectionTitle}
              </h3>

              <div
                className="text-red-800 leading-relaxed mt-3 [&_h2]:text-2xl [&_h2]:md:text-3xl [&_h2]:font-bold [&_h2]:text-primary-12 [&_h2]:mb-3 [&_h2_i]:italic [&_h2_i]:text-red-700"
                dangerouslySetInnerHTML={{ __html: storyHtml }}
              />
            </div>
            {/* Image Section */}
            <div className="shrink-0">
              <Image
                src={sectionImage}
                alt="about-image"
                width={520}
                height={420}
                className="h-44 md:h-64 lg:h-72 w-44 md:w-96 lg:w-130 object-cover"
                priority
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Statistics Section */}
      <section className="bg-secondary-8 py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {aboutStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center items-baseline gap-1">
                  <h4
                    className="text-4xl md:text-5xl font-bold text-red-700"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {stat.number}
                  </h4>
                  {stat.suffix && (
                    <span className="text-2xl md:text-3xl text-red-700 font-bold">
                      {stat.suffix}
                    </span>
                  )}
                </div>
                <p className="text-neutral-5 text-sm md:text-base mt-2">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
};

export default AboutContent;
