export type Award = {
    id: string
    title: string
    description?: string
    visibleOnSite: boolean
    image?: string | null
}

export const INITIAL_AWARDS: Award[] = [
    { id: "1", title: "Title", description: "Description", visibleOnSite: true },
    { id: "2", title: "Title", description: "Description", visibleOnSite: false },
    { id: "3", title: "Title", description: "Description", visibleOnSite: true },
    { id: "4", title: "Title", description: "Description", visibleOnSite: true },
    { id: "5", title: "Title", description: "Description", visibleOnSite: true },
    { id: "6", title: "Title", description: "Description", visibleOnSite: false },
]