
export interface MenuItem {
    name: string;
    price: string;
}

export interface MenuCategory {
    label: string;
    items: MenuItem[];
};

export const menuData: MenuCategory[] = [
    {
        label: "Breakfast",
        items: [
            { name: "Lobster Bisque", price: "Rs. 2000+" },
            { name: "Lobster Bisque", price: "Rs. 2000+" },
            { name: "Lobster Bisque", price: "Rs. 2000+" },
            { name: "Lobster Bisque", price: "Rs. 2000+" },
            { name: "Lobster Bisque", price: "Rs. 2000+" },
        ],
    },
    {
        label: "Lunch",
        items: [
            { name: "Lobster Bisque", price: "Rs. 2000+" },
            { name: "Lobster Bisque", price: "Rs. 2000+" },
            { name: "Lobster Bisque", price: "Rs. 2000+" },
            { name: "Lobster Bisque", price: "Rs. 2000+" },
            { name: "Lobster Bisque", price: "Rs. 2000+" },
            { name: "Lobster Bisque", price: "Rs. 2000+" },
            { name: "Lobster Bisque", price: "Rs. 2000+" },
            { name: "Lobster Bisque", price: "Rs. 2000+" },
            { name: "Lobster Bisque", price: "Rs. 2000+" },
        ],
    },
    {
        label: "Dinner",
        items: [
            { name: "Lobster Bisque", price: "Rs. 2000+" },
            { name: "Lobster Bisque", price: "Rs. 2000+" },
            { name: "Lobster Bisque", price: "Rs. 2000+" },
            { name: "Lobster Bisque", price: "Rs. 2000+" },
            { name: "Lobster Bisque", price: "Rs. 2000+" },
            { name: "Lobster Bisque", price: "Rs. 2000+" },
            { name: "Lobster Bisque", price: "Rs. 2000+" },
            { name: "Lobster Bisque", price: "Rs. 2000+" },
            { name: "Lobster Bisque", price: "Rs. 2000+" },
        ],
    },
    {
        label: "Desserts",
        items: [
            { name: "Lobster Bisque", price: "Rs. 2000+" },
            { name: "Lobster Bisque", price: "Rs. 2000+" },
            { name: "Lobster Bisque", price: "Rs. 2000+" },
            { name: "Lobster Bisque", price: "Rs. 2000+" },
            { name: "Lobster Bisque", price: "Rs. 2000+" },
        ],
    },
];