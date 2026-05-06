export type Room = {
  id: string;
  name: string;
  number: string;
  type: string;
  pricePerNight: number;
  maxGuests: number;
};

export type BookingState = {
  // Step 1
  checkinDate: string;
  checkoutDate: string;
  room: Room | null;
  guests: number;
  // Step 2
  firstName: string;
  lastName: string;
  phone: string;
  specialRequests: string;
  // Step 3
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
};

export type BookingConfirmation = {
  confirmationId: string;
  bookingState: BookingState;
  nights: number;
  totalPrice: number;
};

export const ROOMS: Room[] = [
  {
    id: "202",
    name: "Standard Room",
    number: "202",
    type: "Standard",
    pricePerNight: 8500,
    maxGuests: 2,
  },
  {
    id: "305",
    name: "Deluxe Suite",
    number: "305",
    type: "Deluxe",
    pricePerNight: 15000,
    maxGuests: 3,
  },
  {
    id: "501",
    name: "Presidential Suite",
    number: "501",
    type: "Presidential",
    pricePerNight: 28000,
    maxGuests: 4,
  },
  {
    id: "108",
    name: "Garden Villa",
    number: "108",
    type: "Villa",
    pricePerNight: 12000,
    maxGuests: 3,
  },
];

export const INITIAL_BOOKING_STATE: BookingState = {
  checkinDate: "",
  checkoutDate: "",
  room: ROOMS[0],
  guests: 2,
  firstName: "",
  lastName: "",
  phone: "",
  specialRequests: "",
  cardholderName: "",
  cardNumber: "",
  expiry: "",
  cvv: "",
};
