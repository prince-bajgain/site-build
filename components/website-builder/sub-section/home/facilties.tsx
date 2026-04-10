'use client';

import { useState } from 'react';
import FacilityCard from '../../builders/home-builder/facility-card';
import { FACILITY_GROUPS } from '@/lib/website-builder/facilities';


export default function FacilitiesSection() {
    const [selectedFacilities, setSelectedFacilities] = useState<Set<string>>(
        () => new Set()
    );


    const toggleFacility = (facility: string) => {
        setSelectedFacilities((prev) => {
            const next = new Set(prev);

            if (next.has(facility)) {
                next.delete(facility);
            } else {
                next.add(facility);
            }

            return next;
        });
    };

    return (
        <div className="space-y-4 p-5">
            <div className="space-y-2">
                <h3 className="text-md font-semibold text-foreground">
                    Select Facilities Available at Your Hotel
                </h3>
            </div>

            {FACILITY_GROUPS.map((group) => (
                <div key={group.title} className="space-y-3">
                    <h4 className="text-[16px] font-light text-foreground">{group.title}</h4>
                    <div className="flex flex-wrap gap-3">
                        {group.items.map((facility) => (
                            <FacilityCard
                                key={facility}
                                label={facility}
                                selected={selectedFacilities.has(facility)}
                                onClick={() => toggleFacility(facility)}
                            />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}