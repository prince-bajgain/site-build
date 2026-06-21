export interface Section {
  id: string;
  name: string;
  type: string;
}

export const PAGE_TYPES = {
  home: 'home',
  about: 'about',
  facilities: 'facilities',
  rooms: 'rooms',
  gallery: 'gallery',
  restaurantMenu: 'restaurant-menu',
  privacyPolicy: 'privacy-policy',
  termsConditions: 'terms-conditions',
  booking: 'bookings',
  contact: 'contact-us',
} as const;

export type PageType = (typeof PAGE_TYPES)[keyof typeof PAGE_TYPES];

export const HOME_SECTIONS: Section[] = [
  { id: '1', name: 'Header', type: 'header' },
  { id: '2', name: 'Hero Section', type: 'hero' },
  { id: '3', name: 'About Us', type: 'about' },
  { id: '4', name: 'Facilities', type: 'facilities' },
  { id: '5', name: 'Rooms & Suites Types', type: 'rooms' },
  { id: '6', name: 'Room Floors', type: 'floors' },
  { id: '7', name: 'Awards and Recognition', type: 'awards' },
  { id: '8', name: 'Guest Testimonials', type: 'testimonials' },
  { id: '9', name: 'Benefits', type: 'benefits' },
  { id: '10', name: 'Contact Us', type: 'contact' },
];

export const ABOUT_SECTIONS: Section[] = [
  { id: '1', name: 'Header', type: 'header' },
  { id: '2', name: 'Our Story', type: 'story' },
  { id: '3', name: 'Our Achievement', type: 'achievement' },
  { id: '4', name: 'Our Values', type: 'values' },
  { id: '5', name: 'Our Leadership Team', type: 'leadership' },
  { id: '6', name: 'Contact Us', type: 'contact' },
];

export const CONTACT_SECTIONS: Section[] = [
  { id: '1', name: 'Header', type: 'header' },
  { id: '6', name: 'Contact Us', type: 'contact' },
];

export const ROOMS_SECTIONS: Section[] = [
  { id: '1', name: 'Header', type: 'header' },
  { id: '2', name: 'Rooms', type: 'room-types' },
  { id: '3', name: 'Contact Us', type: 'contact' },
];


export const RESTAURANT_SECTIONS: Section[] = [
  { id: '1', name: 'Header', type: 'header' },
  { id: '2', name: 'Our Menu', type: 'menu' },
  { id: '5', name: 'Contact Us', type: 'contact' },
];

export const FACILITIES_SECTIONS: Section[] = [
  { id: '1', name: 'Header', type: 'header' },
  { id: '2', name: 'Facilities', type: 'facilities' },
  { id: '5', name: 'Contact Us', type: 'contact' },
];

export const GALLERY_SECTIONS: Section[] = [
  { id: '1', name: 'Header', type: 'header' },
  { id: '2', name: 'Gallery', type: 'gallery' },
  { id: '5', name: 'Contact Us', type: 'contact' },
];

export const PRIVACY_POLICY_SECTIONS: Section[] = [
  { id: '1', name: 'Header', type: 'header' },
  { id: '2', name: 'Privacy Policy', type: 'privacy-policy' },
  { id: '5', name: 'Contact Us', type: 'contact' },
];

export const TERMS_CONDITIONS_SECTIONS: Section[] = [
  { id: '1', name: 'Header', type: 'header' },
  { id: '2', name: 'Terms & Conditions', type: 'terms-conditions' },
  { id: '3', name: 'Contact Us', type: 'contact' },
];

export const BOOKING_SECTIONS: Section[] = [
   { id: '1', name: 'Header', type: 'header' },
]
