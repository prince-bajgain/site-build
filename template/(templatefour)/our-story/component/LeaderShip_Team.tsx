import Container from '@/components/ui/container'
import { useTeams } from '@/hooks/public/about';
import Image from "next/image"


function TeamCardSkeleton() {
  return (
    <div className="border border-[#C9960C]/30 bg-white rounded-2xl overflow-hidden animate-pulse">
      <div className="relative h-64 bg-neutral-100" />
      <div className="p-6 text-center">
        <div className="h-5 bg-neutral-100 rounded-sm w-2/5 mx-auto mb-3" />
        <div className="h-3.5 bg-neutral-100 rounded-sm w-3/5 mx-auto" />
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
        <span className="block w-12 h-px bg-[#C9960C]/30" />
        <span className="block w-1.5 h-1.5 rounded-full bg-[#C9960C]/40" />
        <span className="block w-12 h-px bg-[#C9960C]/30" />
      </div>
      <h4
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
        className="text-[30px] font-light text-[#1A1A1A]/40 leading-snug mb-4"
      >
        Team Profiles Coming Soon
      </h4>
      <p className="text-[13px] tracking-wide text-neutral-400 max-w-xs leading-relaxed font-gill-sans">
        We're putting together the faces behind our work. Check back shortly.
      </p>
      <div className="flex items-center gap-4 mt-10">
        <span className="block w-12 h-px bg-[#C9960C]/30" />
        <span className="block w-1.5 h-1.5 rounded-full bg-[#C9960C]/40" />
        <span className="block w-12 h-px bg-[#C9960C]/30" />
      </div>
    </div>
  );
}

const LeaderShipTeam = () => {
  const { data: teams = [], isLoading } = useTeams();

  return (
    <div>
      <section className="bg-white min-h-screen py-16 md:py-24">
        <Container>
          {/* Section Heading */}
          <div className="text-center mb-10">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D4680A] uppercase mb-2 font-gill-sans">
              Our People
            </p>
            <h3
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-[42px] lg:text-[54px] font-light text-[#1A1A1A] leading-tight"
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
                  className="border border-[#C9960C]/30 bg-white rounded-2xl overflow-hidden"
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
                    <h4 className="text-xl font-bold text-neutral-11 mb-2 font-gill-sans">
                      {member.name}
                    </h4>
                    <p className="text-neutral-11 text-sm tracking-wide font-gill-sans">
                      {member.position}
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