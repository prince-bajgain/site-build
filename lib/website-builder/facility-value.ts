export type Facility = {
    id: string
    dish_name: string
    price: string
    types: string[]
    categories: string[]
    available: boolean
}

export const INITIAL_VALUES: Facility[] = [
    { id: "1", dish_name: "Title", price: "Description", types: ["Type 1"], categories: ["Category 1"], available: true },
    { id: "2", dish_name: "Title", price: "Description", types: ["Type 2"], categories: ["Category 2"], available: false },
    { id: "3", dish_name: "Title", price: "Description", types: ["Type 1"], categories: ["Category 1"], available: true },
    { id: "4", dish_name: "Title", price: "Description", types: ["Type 3"], categories: ["Category 3"], available: true },
    { id: "5", dish_name: "Title", price: "Description", types: ["Type 2"], categories: ["Category 2"], available: true },
    { id: "6", dish_name: "Title", price: "Description", types: ["Type 1"], categories: ["Category 1"], available: false },
]