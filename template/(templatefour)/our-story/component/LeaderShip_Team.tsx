import Container from '@/components/ui/container'
import { useTeams } from '@/hooks/public/about';
import Image from "next/image"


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
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="flex items-center gap-4 mb-10">
        <span className="block w-12 h-px bg-foreground/30" />
        <span className="block w-1.5 h-1.5 rounded-full bg-foreground/40" />
        <span className="block w-12 h-px bg-foreground/30" />
      </div>
      <h4
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
        className="text-[30px] font-light text-foreground/40 leading-snug mb-4"
      >
        No Team Found
      </h4>
      <div className="flex items-center gap-4 mt-10">
        <span className="block w-12 h-px bg-foreground/30" />
        <span className="block w-1.5 h-1.5 rounded-full bg-foreground/40" />
        <span className="block w-12 h-px bg-foreground/30" />
      </div>
    </div>
  );
}

const LeaderShipTeam = () => {
  const { data: teams = [], isLoading } = useTeams();

  return (
    <div>
      <section className="bg-background min-h-screen py-16 md:py-24">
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
      </section>
    </div>
  );
}

export default LeaderShipTeam