export type Benefits = {
    id: string
    title: string
    description: string
    visibleOnSite: boolean
}

export const INITIAL_BENEFITS: Benefits[] = [
    { id: "1", title: "Title", description: "Description", visibleOnSite: true },
    { id: "2", title: "Title", description: "Description", visibleOnSite: false },
    { id: "3", title: "Title", description: "Description", visibleOnSite: true },
    { id: "4", title: "Title", description: "Description", visibleOnSite: true },
    { id: "5", title: "Title", description: "Description", visibleOnSite: true },
    { id: "6", title: "Title", description: "Description", visibleOnSite: false },
]