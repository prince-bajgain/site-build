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
  floor: {
    name: string,
  };
  facilities: Array<{name: string,id: number}>;
  room_type?: {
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