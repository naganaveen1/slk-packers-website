export const BUSINESS_INFO = {
  name: 'SLK Packers and Movers',
  shortName: 'SLK',
  tagline: 'Moving With Trust',
  contactPerson: 'M. KonaReddy',
  phoneDisplay: '9347227499',
  phoneHref: 'tel:+919347227499',
  whatsappNumber: '919347227499',
  whatsappDisplay: '9347227499',
  whatsappBaseUrl: 'https://wa.me/919347227499',
  email: 'slkpackersandmovers@gmail.com',
  emailHref: 'mailto:slkpackersandmovers@gmail.com',
  addressLines: [
    '41-29/4-46, Masjid Street,',
    'Ranigarithota, Krishna Lanka,',
    'Vijayawada - 520013,',
    'Andhra Pradesh, India.',
  ],
  addressShort: '41-29/4-46, Masjid Street, Ranigarithota, Krishna Lanka, Vijayawada - 520013',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=41-29%2F4-46%2C+Masjid+Street%2C+Ranigarithota%2C+Krishna+Lanka%2C+Vijayawada+520013%2C+Andhra+Pradesh%2C+India',
};

export function buildWhatsAppUrl(message) {
  const defaultMessage =
    'Hello SLK Packers and Movers, I would like to enquire about your packing and moving services.';
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message || defaultMessage)}`;
}

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export const SERVICES_LIST = [
  {
    id: 'packing',
    title: 'Packing',
    description: 'Careful packing of household and office belongings.',
    image: '/images/service-packing.jpg',
    alt: 'Cardboard moving boxes, bubble wrap, and packing tape arranged for household packing',
  },
  {
    id: 'loading',
    title: 'Loading',
    description: 'Organized handling and loading of packed items.',
    image: '/images/service-loading.jpg',
    alt: 'Moving team carefully loading packed cardboard boxes into a transport truck',
  },
  {
    id: 'transportation',
    title: 'Transportation',
    description: 'Transportation support for your relocation.',
    image: '/images/hero-truck.jpg',
    alt: 'SLK Packers and Movers white box truck on the highway for relocation transportation',
  },
  {
    id: 'unloading',
    title: 'Unloading',
    description: 'Assistance with unloading at your destination.',
    image: '/images/about-boxes-room.jpg',
    alt: 'Neatly arranged cardboard moving boxes and wrapped sofa placed in a modern living room',
  },
];

export const ABOUT_FEATURES = [
  { id: 'safe-handling', title: 'Safe Handling' },
  { id: 'careful-packing', title: 'Careful Packing' },
  { id: 'reliable-transportation', title: 'Reliable Transportation' },
  { id: 'customer-support', title: 'Customer Support' },
];

export const WHY_CHOOSE_BENEFITS = [
  {
    id: 'careful-handling',
    title: 'Careful Handling',
    description: 'Your belongings are in safe hands.',
  },
  {
    id: 'organized-packing',
    title: 'Organized Packing',
    description: 'Neat and secure packing for a worry-free move.',
  },
  {
    id: 'reliable-transportation',
    title: 'Reliable Transportation',
    description: 'On-time and safe delivery at your destination.',
  },
  {
    id: 'customer-support',
    title: 'Customer-focused Support',
    description: "We're here to help, always.",
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Contact Us',
    description: 'Reach out via phone, WhatsApp or enquiry form.',
  },
  {
    step: '02',
    title: 'Discuss Requirements',
    description: 'Tell us about your moving needs.',
  },
  {
    step: '03',
    title: 'Packing & Preparation',
    description: 'We carefully pack your belongings.',
  },
  {
    step: '04',
    title: 'Transportation',
    description: 'Your items are transported to the destination.',
  },
  {
    step: '05',
    title: 'Delivery',
    description: 'Your belongings reach the destination.',
  },
];

export const GALLERY_CATEGORIES = ['All', 'Packing', 'Transportation', 'Moving'];

export const GALLERY_ITEMS = [
  {
    id: 'sofa-protection',
    title: 'Furniture Wrap & Protection',
    category: 'Packing',
    description: 'Protective stretch film wrapping for sofas and upholstered furniture alongside labeled boxes.',
    image: '/images/about-boxes-room.jpg',
    alt: 'Living room with stretch-wrapped sofa and stacked cardboard moving boxes',
  },
  {
    id: 'box-stretch-wrap',
    title: 'Secure Carton Sealing',
    category: 'Packing',
    description: 'Multi-layer stretch wrapping for cartons to protect against dust and transit movement.',
    image: '/images/gallery-stretch-wrap.jpg',
    alt: 'Hands applying protective stretch film around a cardboard moving box',
  },
  {
    id: 'slk-transport-truck',
    title: 'SLK Closed-Body Truck',
    category: 'Transportation',
    description: 'Dedicated enclosed box truck ready for household and office relocation.',
    image: '/images/hero-truck.jpg',
    alt: 'SLK Packers and Movers enclosed white moving truck on the road',
  },
  {
    id: 'doorstep-moving',
    title: 'Organized Box Handling',
    category: 'Moving',
    description: 'Careful lifting and carrying of packed household boxes through doorways.',
    image: '/images/service-loading.jpg',
    alt: 'Mover carrying stacked moving boxes safely through a home doorway',
  },
  {
    id: 'relocation-staging',
    title: 'Packing Materials & Cartons',
    category: 'Moving',
    description: 'Sturdy cardboard cartons, bubble wrap rolls, and heavy-duty sealing tape for safe moves.',
    image: '/images/service-packing.jpg',
    alt: 'Stacked cardboard moving boxes with bubble wrap roll and red tape dispenser',
  },
  {
    id: 'heavy-furniture-wrap',
    title: 'Team Sofa Stretch Wrapping',
    category: 'Packing',
    description: 'Two-person stretch film wrapping to shield sofas and upholstered furniture during transit.',
    image: '/images/team-wrapping-sofa.jpg',
    alt: 'Two movers wrapping a beige sofa in protective clear stretch plastic film',
  },
];
