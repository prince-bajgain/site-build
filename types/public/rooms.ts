interface Room {
    id: number;
    name: string;
    guests: number;
    type: string;
    price: string;
    image: string;
    category: string;
}

export const rooms: Room[] = [
    {
        id: 1,
        name: "Room 202",
        guests: 2,
        type: "Standard Room",
        price: "$1,200",
        image: "/public/about-banner.png",
        category: "STANDARD ROOM",
    },
    {
        id: 2,
        name: "Room 202",
        guests: 2,
        type: "Standard Room",
        price: "$1,200",
        image: "/public/about-banner.png",
        category: "STANDARD ROOM",
    },
    {
        id: 3,
        name: "Room 202",
        guests: 2,
        type: "Standard Room",
        price: "$1,200",
        image: "/public/about-banner.png",
        category: "DELUXE ROOM",
    },
    {
        id: 4,
        name: "Room 202",
        guests: 2,
        type: "Standard Room",
        price: "$1,200",
        image: "/public/about-banner.png",
        category: "DELUXE ROOM",
    },
    {
        id: 5,
        name: "Room 202",
        guests: 2,
        type: "Standard Room",
        price: "$1,200",
        image: "/public/about-banner.png",
        category: "ROYAL SUITES",
    },
    {
        id: 6,
        name: "Room 202",
        guests: 2,
        type: "Standard Room",
        price: "$1,200",
        image: "/public/about-banner.png",
        category: "ROYAL SUITES",
    },
];