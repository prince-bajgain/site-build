export interface RoomyRoomData {
    id: string;
    name: string;
    guests: string;
    type: string;
    price: string;
    image: string;
}

export interface FloorData {
    floor: string;
    rooms: RoomyRoomData[];
}

export const FLOORS: FloorData[] = [
    {
        floor: 'Floor 1',
        rooms: [
            {
                id: 'f1-r1',
                name: 'Room 202',
                guests: '2 Guest',
                type: 'Standard Room',
                price: 'Rs 1000',
                image: '/client/room_plan.png',
            },
            {
                id: 'f1-r2',
                name: 'Room 202',
                guests: '2 Guest',
                type: 'Standard Room',
                price: 'Rs 1000',
                image: '/client/room_plan.png',
            },
        ],
    },
    {
        floor: 'Floor 2',
        rooms: [
            {
                id: 'f2-r1',
                name: 'Room 202',
                guests: '2 Guest',
                type: 'Standard Room',
                price: 'Rs 1000',
                image: '/client/room_plan.png',
            },
            {
                id: 'f2-r2',
                name: 'Room 202',
                guests: '2 Guest',
                type: 'Standard Room',
                price: 'Rs 1000',
                image: '/client/room_plan.png',
            },
        ],
    },
];
