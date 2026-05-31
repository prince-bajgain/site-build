import { z } from "zod";

//hero 
export const HeaderHeroSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  logo: z.string().nullable(),
  title: z.string(),
  sub_title: z.string(),
  background_image: z.string().nullable(),
});

//About
export const AboutUsSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  banner_title: z.string(),
  title1: z.string(),
  title2: z.string().nullable(),
  section_img: z.string().nullable(),
  team_member_counts: z.number(),
  year_of_establishment: z.number(),
  happy_guests_count: z.number(),
  awards_count: z.number(),
});

//Room
export const RoomTypeSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  slug: z.string(),
  starting_price: z.number(),
  image: z.string().nullable(),
});

//Contact
export const ContactInfoSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  phone_number1: z.string(),
  phone_number2: z.string().nullable(),
  email1: z.string(),
  email2: z.string().nullable(),
  address1: z.string().nullable(),
  address2: z.string().nullable(),
  facebook_link: z.string().nullable(),
  insta_link: z.string().nullable(),
  tiktok_link: z.string().nullable(),
  whatsapp_link: z.string().nullable(),
  imap: z.string().nullable(),
  short_info: z.string().nullable(),
});

//Main Schema(response schema)
export const HomePageDataSchema = z.object({
  header_and_hero: HeaderHeroSchema,
  awards_and_recognition: z.array(z.any()),
  benefits: z.array(z.any()),
  testemonials: z.array(z.any()),
  facilities_home_page: z.array(z.any()),
  about_us: AboutUsSchema,
  room_types: z.array(RoomTypeSchema),
  contact_info: ContactInfoSchema,
});

//Final Response Schema
export const HomePageResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: HomePageDataSchema,
});