export interface Room {
  id: string
  roomNo: string
  floor: number
  status: "occupied" | "available" | "maintenance" | "cleaning"
  type: string
  price: number
  image: string
  capacity: number
  beds: string
}

export interface RoomFilters {
  status: string[]
  floors: number[]
  searchTerm: string
}

export const mockRooms: Room[] = [
  {
    id: "1",
    roomNo: "202",
    floor: 1,
    status: "occupied",
    type: "Standard Room",
    price: 1000,
    image: "/twin.webp",
    capacity: 2,
    beds: "1 Double Bed",
  },
  {
    id: "2",
    roomNo: "203",
    floor: 1,
    status: "available",
    type: "Standard Room",
    price: 1000,
    image: "/twin.webp",
    capacity: 2,
    beds: "1 Double Bed",
  },
  {
    id: "3",
    roomNo: "204",
    floor: 1,
    status: "occupied",
    type: "Deluxe Room",
    price: 1500,
    image: "/twin.webp",
    capacity: 2,
    beds: "1 King Bed",
  },
  {
    id: "5",
    roomNo: "301",
    floor: 2,
    status: "available",
    type: "Deluxe Room",
    price: 1500,
    image: "/public/about-banner.png",
    capacity: 2,
    beds: "1 King Bed",
  },
  {
    id: "6",
    roomNo: "302",
    floor: 2,
    status: "occupied",
    type: "Suite",
    price: 2500,
    image: "/public/about-banner.png",
    capacity: 4,
    beds: "2 King Beds",
  },
  {
    id: "7",
    roomNo: "303",
    floor: 2,
    status: "available",
    type: "Standard Room",
    price: 1000,
    image: "/public/about-banner.png",
    capacity: 2,
    beds: "1 Double Bed",
  },
]