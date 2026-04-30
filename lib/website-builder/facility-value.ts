export type Facility = {
    id: string
    Name: string
    description:string
    Photo?: string
    visibleOnSite: boolean
}

const FACILITY_NAMES = [
    "Ava Thompson",
    "Benjamin Clarke",
    "Chloe Bennett",
    "Daniel Brooks",
    "Ella Morgan",
    "Farhan Ali",
    "Grace Patel",
    "Hannah Lee",
    "Isaac Turner",
    "Julia Ross",
]

const FACILITY_DESCRIPTIONS = [
    "Description",
    "Description",
    "Description",
    "Description",
    "Description",
    "Description",
    "Description",
    "Description",
    "Description",
    "Description",
    "Description",
    "Description",
]

export const FACILITY_MEMBERS: Facility[] = Array.from({ length: 60 }, (_, index) => {
    const nameIndex = index % FACILITY_NAMES.length
    const descriptionIndex = index % FACILITY_DESCRIPTIONS.length

    return {
        id: String(index + 1),
        Name: FACILITY_NAMES[nameIndex],
        description: FACILITY_DESCRIPTIONS[descriptionIndex],
        visibleOnSite: index % 4 !== 2,
    }
})