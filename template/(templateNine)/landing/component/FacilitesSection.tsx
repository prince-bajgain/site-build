"use client"

import FacilitiesIconSectionSkeleton from '@/components/template-nine/skeleton/Facility';
import { useAppSelector } from '@/store/hooks';
import { getImageUrl } from '@/utils/getImageUrl';
import Image from 'next/image';


export default function FacilitiesIconSection() {

  const { facilities_home_page, status } = useAppSelector((state) => state.websiteContent);

  if (status === 'loading') {
    return <FacilitiesIconSectionSkeleton />;
  }


  return (
    <section className="bg-background py-20 lg:py-24">
      <div className="container mx-auto">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <p className="text-[12px] font-light tracking-[0.25em] text-secondary uppercase mb-2 flex items-center justify-center"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            World Class
          </p>

          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-5xl md:text-6xl font-light text-accent mb-0 leading-tight flex items-center justify-center"
          >
            Facilities
          </h2>

          {/* Decorative red SVG underline */}
          <div className="mt-2 w-full overflow-hidden flex items-center justify-center">
            <Image src="/Line(2).png" unoptimized alt="line" width={280} height={24} />
          </div>
        </div>

        {/* Facilities Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-10">
          {facilities_home_page && facilities_home_page.length > 0 ? (
            <>
              {facilities_home_page.slice(0, 5).map((facility: any, index: number) => (
                <div
                  key={index}
                  className="flex flex-col items-center justify-center gap-5 py-12 px-6 text-center shadow-xl 
      transition-all duration-300 bg-white cursor-pointer group"
                >
                  <div className="text-accent group-hover:scale-110 transition-transform duration-300">
                    <Image
                      src={getImageUrl(facility.image)}
                      alt={facility.name}
                      width={50}
                      height={50}
                      className="text-primary mb-2"
                    />
                  </div>

                  <p
                    className="text-[16px] text-accent font-light tracking-wide"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    dangerouslySetInnerHTML={{
                      __html: facility.name || "",
                    }} >
                    {/*  */}
                  </p>
                </div>
              ))}
            </>
          ) : (
            <div
              className='col-span-full text-lg text-center text-accent font-light tracking-wide'
              style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              No Facilities Available
            </div>
          )}
        </div>

      </div>
    </section>
  );
}