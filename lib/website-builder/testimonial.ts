export type Testimonial = {
    id: string
    guestName: string
    testimonial: string
    guestPhoto?: string
    visibleOnSite: boolean
}

const TESTIMONIAL_NAMES = [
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

const TESTIMONIAL_TEXTS = [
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

export const INITIAL_TESTIMONIALS: Testimonial[] = Array.from({ length: 60 }, (_, index) => {
    const nameIndex = index % TESTIMONIAL_NAMES.length
    const textIndex = index % TESTIMONIAL_TEXTS.length

    return {
        id: String(index + 1),
        guestName: TESTIMONIAL_NAMES[nameIndex],
        testimonial: TESTIMONIAL_TEXTS[textIndex],
        visibleOnSite: index % 4 !== 2,
    }
})