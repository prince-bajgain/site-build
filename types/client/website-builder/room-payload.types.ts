export type RoomApiItem = {
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  slug: string;
  price: number;
  main_image?: string | null;
  capacity: number;
  room_number: string;
  floor: number | string;
  facilities: Array<number | string>;
  room_type?: number | string;
  is_visible?: boolean;
  menu_items?: Array<number | string>;
};

export type CreateRoomPayload = {
  name: string;
  price: number;
  room_number: string;
  room_type: string | number;
  main_image: File | null | undefined;
  capacity: string | number;
  floor: string | number;
  facilities: Array<string | number>;
  menu_items?: Array<string | number>;
};

export type UpdateRoomPayload = {
  name?: string;
  price?: number;
  room_number?: string;
  room_type?: string | number;
  main_image?: File | null | undefined;
  capacity?: string | number;
  floor?: string | number;
  facilities?: Array<string | number>;
  menu_items?: Array<string | number>;
};