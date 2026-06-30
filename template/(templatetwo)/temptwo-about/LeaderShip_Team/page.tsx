import Image from "next/image";
import { Inter } from "next/font/google";
import { useTeams } from "@/hooks/public/about";
import ContactSection from "../../temptwo-home/component/ContactSection";

const inter = Inter({ subsets: ["latin"] })



export default function LeadershipTeamSection() {
  const { data: teamsData = [], isLoading } = useTeams();

  return (
    <section className="bg-accent">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 bg-accent py-14 lg:py-16 w-full">

        {/* Header */}
        <div className="mb-10">
          <p className={` ${inter.className}  text-[12px] font-semibold tracking-[0.22em] uppercase text-primary mb-4 `}>
            What We Believe
          </p>
          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-4xl md:text-5xl font-light text-primary leading-tight  "
          >
            Leadership Team
          </h2>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 ">
          {teamsData?.length ? (
            teamsData.map((member) => (
              <div key={member.id} className="flex flex-col group cursor-pointer">
                {/* Photo */}
                <div
                  className="relative w-full overflow-hidden mb-5"
                  style={{ height: "420px" }}
                >
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    unoptimized
                    className="object-cover object-top transition-transform duration-700 ease-in-out group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>

                {/* Info */}
                <div>
                  <h3
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-2xl font-light text-primary mb-1"
                    dangerouslySetInnerHTML={{
                      __html: member?.name || "",
                    }}>
                    {/* {member.name} */}
                  </h3>

                  <p
                    className={`${inter.className} text-[11px] font-semibold tracking-[0.18em] uppercase text-primary/80`}
                    dangerouslySetInnerHTML={{
                      __html: member?.position || "",
                    }}>
                    {/* {member.position} */}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full flex items-center justify-center min-h-56 py-20">
              <p
                className="text-lg font-light text-primary"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                No team members available
              </p>
            </div>
          )}
        </div>
      </div>
      <ContactSection />
    </section>
  );
}
