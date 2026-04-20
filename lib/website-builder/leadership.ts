export type Members = {
    id: string
    guestName: string
    position:string
    guestPhoto?: string
    visibleOnSite: boolean
}

const MEMBER_NAMES = [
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

const MEMBER_POSITION = [
    "Position",
    "Position",
    "Position",
    "Position",
    "Position",
    "Position",
    "Position",
    "Position",
    "Position",
    "Position",
]

export const INITIAL_MEMBERS: Members[] = Array.from({ length: 60 }, (_, index) => {
    const nameIndex = index % MEMBER_NAMES.length
    const positionIndex = index % MEMBER_POSITION.length

    return {
        id: String(index + 1),
        guestName: MEMBER_NAMES[nameIndex],
        position: MEMBER_POSITION[positionIndex],
        visibleOnSite: index % 4 !== 2,
    }
})