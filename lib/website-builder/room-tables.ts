export type Rooms = {
    id: string
    roomName: string
    roomPhoto: string[]|undefined
    facilities: string[]
    price: string
    roomLink: string
    visibleOnSite: boolean
}

const ROOM_NAMES = [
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

const ROOM_TEXTS = [
    "Testimonial",
    "Testimonial",
    "Testimonial",
    "Testimonial",
    "Testimonial",
    "Testimonial",
    "Testimonial",
    "Testimonial",
    "Testimonial",
    "Testimonial",
]

export const INITIAL_ROOMS: Rooms[] = Array.from({ length: 60 }, (_, index) => {
    const nameIndex = index % ROOM_NAMES.length
    const textIndex = index % ROOM_TEXTS.length

    return {
        id: String(index + 1),
        roomName: ROOM_NAMES[nameIndex],
        roomPhoto: [],
        facilities: [],
        price: "",
        roomLink: "",
        visibleOnSite: index % 4 !== 2,
    }
})