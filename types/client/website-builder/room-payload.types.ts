export type RoomApiItem = {
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  slug: string;
  price: number;
  main_image?: string | null;
  room_image: any;
  capacity: number;
  room_number: string;
  floor: number | string;
  facilities: Array<number | string>;
  room_type?: number | string;
  is_visible?: boolean;
  menu_items?: Array<number | string>;
};

export type UploadOtherImageAPIResponse = {
  id: number,
  created_at: string,
  updated_at: string,
  image: string,
  room: number,
}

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

export type UploadOtherImagePayload = {
  room: number,
  image: File,
}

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