import { useCoreValues } from '@/hooks/public/about';
import Image from 'next/image'


export default function CoreValuesSection() {

  const { data: rawCoreValues = [], isLoading } = useCoreValues();

  const coreValues = [...rawCoreValues].sort((a, b) => a.id - b.id);

  return (
    <section className="bg-background py-6 lg:py-10">
      <div className="container mx-auto  ">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <p className="text-[12px] font-light tracking-[0.25em] text-secondary uppercase mb-2"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            What We Believe
          </p>
          <h3
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-[42px] lg:text-[62px] font-light text-accent leading-tight"
          >
            Our Core Values
          </h3>
          <div className="mt-2 w-full overflow-hidden flex items-center justify-center">
            <Image src="/Line(2).png" alt="line" width={324} height={24} />
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 shadow-2xl shadow-black/10">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="relative bg-neutral-1 px-10 py-12 flex flex-col border-r border-neutral-500/10 shadow-lg last:border-r-0"
              >
                {/* Large faded number placeholder */}
                <span className="absolute top-2 left-8 text-[80px] font-light text-neutral-5 leading-none select-none opacity-40">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Content skeleton — sits above the number */}
                <div className="relative z-10 mt-16 space-y-4">
                  <div className="h-6 w-2/3 bg-gray-200 rounded animate-pulse" />
                  <div className="space-y-2">
                    <div className="h-3 w-full bg-gray-200 rounded animate-pulse" />
                    <div className="h-3 w-full bg-gray-200 rounded animate-pulse" />
                    <div className="h-3 w-4/5 bg-gray-200 rounded animate-pulse" />
                  </div>
                </div>
              </div>
            ))
          ) : coreValues.length > 0 ? (
            coreValues.map((value, index) => (
              <div
                key={value.id ?? index}
                className="relative bg-neutral-1 px-10 py-12 flex flex-col border-r border-neutral-500/10 shadow-lg last:border-r-0"
              >
                {/* Large faded number */}
                <span className="absolute top-2 left-8 text-[80px] font-light text-neutral-5 leading-none select-none"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Content — sits above the number */}
                <div className="relative z-10 mt-16">
                  <h3 className="text-xl font-bold text-accent mb-4"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    dangerouslySetInnerHTML={{ __html: value.name || "" }}
                  />
                  <p className="text-sm text-accent/70 leading-[1.85]"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    dangerouslySetInnerHTML={{ __html: value.description || "" }}
                  />
                </div>
              </div>
            ))
          ) : (
            <div
              className='col-span-full text-lg text-center text-accent font-light tracking-wide py-10'
              style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              No Core Values Available
            </div>
          )}
        </div>

      </div>
    </section>
  );
}