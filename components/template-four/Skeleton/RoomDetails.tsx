import React from 'react'


const RoomDetailSkeleton = () => {
    return (
        <main className="bg-background animate-pulse">
            {/* Hero */}
            <section className="relative w-full h-64 sm:h-80 md:h-95 lg:h-120 overflow-hidden bg-accent/10" />

            {/* Thumbnail Strip */}
            <section className="mt-4 px-2 sm:px-4 md:px-6 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {Array.from({ length: 3 }).map((_, idx) => (
                        <div
                            key={idx}
                            className="relative w-full h-42 sm:h-52 md:h-62 rounded-md overflow-hidden bg-accent/10"
                        />
                    ))}
                </div>
            </section>

            {/* Navigation Arrows */}
            <section className="container bg-background mt-4 mx-auto">
                <div className="w-full">
                    <div className="flex items-center justify-center gap-4 pb-6 md:pb-8">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-accent/10" />
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-accent/10" />
                    </div>
                </div>
            </section>

            {/* Room Info + Price Section */}
            <section className="bg-background pb-10 md:pb-16">
                <div className="container mx-auto">
                    <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-12">
                        {/* Left — Room Details */}
                        <div className="flex-1 min-w-0">
                            {/* Title */}
                            <div className="h-7 sm:h-8 md:h-9 w-2/3 sm:w-1/2 rounded bg-accent/10 mb-3" />
                            <div className="h-4 w-1/3 rounded bg-accent/10 mb-5 sm:mb-6" />

                            {/* Facilities */}
                            <div>
                                <div className="h-6 sm:h-7 md:h-8 w-32 rounded bg-accent/10 mb-3" />
                                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-x-4 sm:gap-x-8 gap-y-3 sm:gap-y-4">
                                    {Array.from({ length: 6 }).map((_, i) => (
                                        <div key={i} className="flex items-center gap-2 sm:gap-3 min-w-0">
                                            <div className="h-4 w-3/4 rounded bg-accent/10" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right — Price Card */}
                        <div className="w-full lg:w-[320px] shrink-0">
                            <div className="bg-white rounded-lg p-5 sm:p-6 space-y-4 sm:space-y-5">
                                <div>
                                    <div className="h-3 w-24 rounded bg-accent/10 mb-2" />
                                    <div className="h-8 w-32 rounded bg-accent/10" />
                                </div>
                                <div className="h-11 sm:h-12 w-full rounded-md bg-accent/10" />
                                <div className="h-11 sm:h-12 w-full rounded-md bg-accent/10" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}


export default RoomDetailSkeleton
