import { useCoreValues } from '@/hooks/public/about';
import Image from 'next/image'


export default function CoreValuesSection() {

  const { data: coreValues = [], isLoading } = useCoreValues();

  return (
    <section className="bg-neutral-2 py-6 lg:py-10">
      <div className="container mx-auto  ">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <p className="text-[12px] font-light tracking-[0.25em] text-light-4 uppercase mb-2"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            What We Believe
          </p>
          <h3
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-[42px] lg:text-[62px] font-light text-neutral-11 leading-tight"
          >
            Our Core Values
          </h3>
          {/* Decorative red SVG underline */}
          <div className="mt-2 w-full overflow-hidden flex items-center justify-center">
            <Image src="/Line(2).png" alt="line" width={324} height={24} />
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 shadow-2xl shadow-black/10">
        {coreValues.length > 0 ? ( 
          coreValues.map((value) => (
            <div
              key={value.id}
              className="relative bg-neutral-1 px-10 py-12 flex flex-col border-r border-neutral-500/10 shadow-lg last:border-r-0"
            >
              {/* Large faded number */}
              <span className="absolute top-2 left-8 text-[80px] font-light text-neutral-5 leading-none select-none"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {value.id}
              </span>

              {/* Content — sits above the number */}
              <div className="relative z-10 mt-16">
                <h3 className="text-xl font-bold text-neutral-11 mb-4"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  dangerouslySetInnerHTML={{
                    __html: value.name || "",
                  }}>
                  {/* {value.name} */}
                </h3>
                <p className="text-sm text-neutral-9 leading-[1.85]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  dangerouslySetInnerHTML={{
                    __html: value.description || "",
                  }}>
                  {/* {value.description} */}
                </p>
              </div>
            </div>
          )) 
           ) : (
            <div
              className='col-span-full text-lg text-center text-neutral-11 font-light tracking-wide py-10'
              style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              No Benefits Available
            </div>
          )}
        </div>

      </div>
    </section>
  );
}