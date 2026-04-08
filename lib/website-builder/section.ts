export interface Section {
  id: string;
  name: string;
  type: string;
}

export const DEFAULT_SECTIONS: Section[] = [
  { id: '1', name: 'Header', type: 'header' },
  { id: '2', name: 'Hero Section', type: 'hero' },
  { id: '3', name: 'About Us', type: 'about' },
  { id: '4', name: 'Facilities', type: 'facilities' },
  { id: '5', name: 'Room & Suites', type: 'rooms' },
  { id: '6', name: 'Awards and Recognition', type: 'awards' },
  { id: '7', name: 'Guest Testimonials', type: 'testimonials' },
  { id: '8', name: 'Benefits', type: 'benefits' },
  { id: '9', name: 'Contact Us', type: 'contact' },
];