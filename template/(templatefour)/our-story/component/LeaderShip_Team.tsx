import Container from '@/components/ui/container'
import { useTeams } from '@/hooks/public/about';
import Image from "next/image"
import ContactSection from '../../landing/component/ContactSection';


function TeamCardSkeleton() {
  return (
    <div className="border border-foreground/30 bg-background rounded-2xl overflow-hidden animate-pulse">
      <div className="relative h-64 bg-background" />
      <div className="p-6 text-center">
        <div className="h-5 bg-background rounded-sm w-2/5 mx-auto mb-3" />
        <div className="h-3.5 bg-background rounded-sm w-3/5 mx-auto" />
      </div>
    </div>
  );
}

function TeamLoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {Array.from({ length: 3 }).map((_, i) => (
        <TeamCardSkeleton key={i} />
      ))}
    </div>
  );
}

function TeamNoContent() {
  return (
    <div className="col-span-full flex items-center justify-center min-h-32">
      <p
        className="text-lg font-light text-black"
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
      >
        No Leadership Team available
      </p>
    </div>
  );
}

const LeaderShipTeam = () => {
  const { data: teams = [], isLoading } = useTeams();

  return (
    <div>
      <section className="bg-background ">
        <div className="max-w-7xl mx-auto py-20 lg:py-24">
          <Container>
            {/* Section Heading */}
            <div className="text-center mb-10">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-primary uppercase mb-2 font-gill-sans">
                Our People
              </p>
              <h3
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-[42px] lg:text-[54px] font-light text-foreground leading-tight"
              >
                Leadership Team
              </h3>
            </div>

            {/* Team Cards — loading / empty / populated */}
            {isLoading ? (
              <TeamLoadingSkeleton />
            ) : teams.length === 0 ? (
              <TeamNoContent />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {teams.map((member, index) => (
                  <div
                    key={index}
                    className="border border-foreground/30 bg-background rounded-2xl overflow-hidden"
                  >
                    <div className="relative h-64">
                      <Image
                        src={member.image}
                        alt={member.name}
                        unoptimized
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6 text-center">
                      <h4 className="text-xl font-bold text-neutral-11 mb-2 font-gill-sans"
                        dangerouslySetInnerHTML={{
                          __html: member.name || "",
                        }}>
                        {/* {member.name} */}
                      </h4>
                      <p className="text-neutral-11 text-sm tracking-wide font-gill-sans"
                        dangerouslySetInnerHTML={{
                          __html: member.position || "",
                        }}>
                        {/* {member.position} */}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Container>
        </div>
      </section>
      <ContactSection />
    </div>
  );
}

export default LeaderShipTeam