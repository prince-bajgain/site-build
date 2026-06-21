export type RoomTypeApiItem = {
  id: number;
  created_at: string;
  updated_at: string;
  room_counts: number;
  name: string;
  slug: string;
  starting_price: number;
  image: string | null;
  is_visible?: boolean;
};

export type RoomFacilityItemApiItem = {
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  category: number;
};

export type RoomImageApiItem = {
  id: number;
  created_at: string;
  updated_at: string;
  image: string;
  room: number;
};

export type CreateRoomTypePayload = {
  name: string;
  startingPrice: string | number;
  image?: File | null;
};

export type UpdateRoomTypePayload = {
  name?: string;
  startingPrice?: string | number;
  isVisible?: boolean;
  image?: File | null;
};

export type CreateRoomFacilityItemPayload = {
  name: string;
  category: number;
};

export type UpdateRoomFacilityItemPayload = {
  name?: string;
  category?: number;
};

export type CreateRoomImagePayload = {
  room: number;
  image: File;
};

export type UpdateRoomImagePayload = {
  room?: number;
  image?: File | null;
};