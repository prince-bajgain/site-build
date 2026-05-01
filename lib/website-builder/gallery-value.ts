export type Gallery = {
    id: string
    gallery_name: string
    categories: string[]
    image?:string
}

export const INITIAL_VALUES: Gallery[] = [
    { id: "1", gallery_name: "Gallery", categories: ["Category 1"]},
    { id: "2", gallery_name: "Gallery", categories: ["Category 2"]},
    { id: "3", gallery_name: "Gallery", categories: ["Category 3"]},
    { id: "4", gallery_name: "Gallery", categories: ["Category 4"]},
    { id: "5", gallery_name: "Gallery", categories: ["Category 1"]},
    { id: "6", gallery_name: "Gallery", categories: ["Category 2"]},
]