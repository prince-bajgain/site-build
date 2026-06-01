export type RoomApiItem = {
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  slug: string;
  price: number;
  main_image?: string | File | null | undefined;
  capacity: number;
  room_number: string;
  floor:number;
  facilities: string[];
  room_type?: string;
  is_visible?: boolean;
};

export type CreateRoomPayload = {
  name: string;
  price: number;
  room_number: string;
  room_type: string;
  main_image: File | null | undefined;
  capacity: string;
  floor:string;
  facilities: string[];
};

export type UpdateRoomPayload = {
  name?: string;
  price?: number;
  room_number?: string;
  room_type?: string;
  main_image?: File | null | undefined;
  capacity?: string;
  floor?:string;
  facilities?: string[];
};