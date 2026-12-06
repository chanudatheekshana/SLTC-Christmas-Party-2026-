export const EVENT_INFO = {
  name: 'SLTC Christmas Party 2026',
  tagline: 'Christmas After Dark',
  subtitle: 'A Christmas Concert & Dance Celebration',
  description:
    'A festive year-end celebration bringing together SLTC students, staff, and special guests for an evening of live music, entertainment, and togetherness to unwind after a busy academic year and welcome the New Year.',
  charityTitle: 'Charity Initiative — Why We’re Here',
  charityDescription:
    'More than a party—100% of the event’s profits will be dedicated to purchasing essential medicines for the cancer treatment of the mother of a fellow 13th Batch female student at our university.',
  date: 'December 16th, 2026',
  time: '6:00 PM – 11:30 PM',
  venue: 'SLTC Outdoor Amphitheater, Meepe',
  organizersLine:
    'Student Interactive Society (SIS) × SLTC Media Unit × SLTC Cultural Society × Leo Club',
  collaborators: [
    'Student Interactive Society (SIS)',
    'SLTC Media Unit',
    'SLTC Cultural Society',
    'Leo Club of SLTC',
  ],
  presentedBy: 'Student Association of SLTC',
  eventManagement: 'Major Events (Pvt) Ltd',
  contact: {
    name: 'Chanuda N Weerawarna',
    phoneDisplay: '+94 72 221 1195',
    phoneHref: 'tel:+94722211195',
    whatsappGroupUrl: 'https://chat.whatsapp.com/Go5HwhYKYjy8dfmywgHKkf',
  },
  audio: {
    title: 'Mandhakini — Romesh Sugathapala (Piano Instrumental)',
    src: '/audio/background-music.mp3',
  },
};

export const COLLABORATOR_LOGOS = [
  { id: 1, name: 'SLTC', width: 214, height: 72 },
  { id: 2, name: 'Major Events', width: 241, height: 72 },
  { id: 3, name: 'Student Interactive Society (SIS)', width: 157, height: 72 },
  { id: 4, name: 'Department of Music', width: 261, height: 72 },
  { id: 5, name: 'SLTC Media Unit', width: 252, height: 72 },
  { id: 6, name: 'SLTC Cultural Society', width: 300, height: 72 },
  { id: 7, name: 'Leo Club of SLTC', width: 77, height: 72 },
  { id: 8, name: 'Performing Arts Club', width: 73, height: 72 },
].map((logo) => ({
  ...logo,
  avif: `/images/collaborators/logo-${logo.id}.avif`,
  webp: `/images/collaborators/logo-${logo.id}.webp`,
}));

export const HIGHLIGHTS = [
  'Live Music',
  'Guest Artists',
  'Christmas Carols',
  'Dance',
  'Welcome Dance & Cultural Performances',
  'Neon Concert Vibes',
];

export const BAND_INFO = {
  name: 'Gravity',
  tagline: '7-Piece Live Band',
  description:
    'Featuring Gravity, our 7-piece live band bringing both an intimate acoustic set and a high-energy Christmas dance set to the SLTC Outdoor Amphitheater.',
  membersCount: '7',
  showsCount: '200+',
  yearsCount: '12 years',
  bandPhoto: {
    avifSrcSet: '/images/band/gravity-band-520.avif 520w, /images/band/gravity-band-820.avif 820w',
    webpSrcSet: '/images/band/gravity-band-520.webp 520w, /images/band/gravity-band-820.webp 820w',
    fallback: '/images/band/gravity-band-820.webp',
    width: 820,
    height: 820,
    alt: 'Gravity 7-piece live band members',
  },
  logo: {
    avifSrcSet: '/images/band/gravity-logo-360.avif 360w, /images/band/gravity-logo-640.avif 640w',
    webpSrcSet: '/images/band/gravity-logo-360.webp 360w, /images/band/gravity-logo-640.webp 640w',
    fallback: '/images/band/gravity-logo-640.webp',
    width: 640,
    height: 204,
  },
};

export const GUEST_ARTISTS = [
  {
    id: 'samitha-mudunkotuwa',
    name: 'Samitha Mudunkotuwa',
    role: 'Guest Artist',
    note: 'Special Guest Performance',
    image: {
      avif: '/images/artists/samitha.avif',
      webp: '/images/artists/samitha.webp',
      width: 600,
      height: 769,
    },
  },
  {
    id: 'romesh-sugathapala',
    name: 'Romesh Sugathapala',
    role: 'Guest Artist',
    note: 'Special Guest Performance',
    image: {
      avif: '/images/artists/romesh.avif',
      webp: '/images/artists/romesh.webp',
      width: 600,
      height: 750,
    },
  },
  {
    id: 'lakshitha-mihiran',
    name: 'Lakshitha Mihiran',
    role: 'Guest Artist',
    note: 'Special Guest Performance',
    image: {
      avif: '/images/artists/lakshitha.avif',
      webp: '/images/artists/lakshitha.webp',
      width: 600,
      height: 600,
    },
  },
];

export const RUN_OF_SHOW = [
  { time: '6:00 PM', title: 'Opening carols', category: 'Festive Kickoff' },
  { time: '6:40 PM', title: 'Welcome', category: 'Opening Address & Dance' },
  { time: '6:50 PM', title: 'Gravity acoustic set', category: 'Live Band' },
  { time: '7:50 PM', title: 'Changeover', category: 'Stage Transition' },
  { time: '8:05 PM', title: 'Guest artists', category: 'Featured Lineup' },
  { time: '9:35 PM', title: 'Interlude', category: 'Break & Highlights' },
  { time: '9:50 PM', title: 'Gravity dance set', category: 'Live Party Set' },
  { time: '11:20 PM', title: 'Finale', category: 'Closing Celebration' },
  { time: '11:30 PM', title: 'Event ends', category: 'Wrap Up' },
];

export const GALLERY_PHOTOS = [
  { id: 1, width: 640, height: 394 },
  { id: 2, width: 640, height: 391 },
  { id: 3, width: 640, height: 388 },
  { id: 4, width: 640, height: 391 },
  { id: 5, width: 640, height: 387 },
  { id: 6, width: 640, height: 387 },
  { id: 7, width: 640, height: 391 },
  { id: 8, width: 640, height: 386 },
  { id: 9, width: 640, height: 391 },
  { id: 10, width: 640, height: 392 },
  { id: 11, width: 640, height: 383 },
  { id: 12, width: 640, height: 387 },
  { id: 13, width: 640, height: 384 },
  { id: 14, width: 640, height: 389 },
].map((item) => ({
  id: `gallery-${item.id}`,
  index: item.id,
  avif: `/images/gallery/g${item.id}-640.avif`,
  webp: `/images/gallery/g${item.id}-640.webp`,
  full: `/images/gallery/g${item.id}-full.webp`,
  width: item.width,
  height: item.height,
  alt: `SLTC Campus Concert & Celebration Moment ${item.id}`,
}));

export const TICKET_TIERS = [
  {
    id: 'general-phase-1',
    name: 'Phase 1 — General Entry',
    price: 800,
    currency: 'LKR',
    badge: 'Selling Out Fast',
    audience: 'Open to Students & Guests',
    perks: [
      'Full access to SLTC Outdoor Amphitheater concert & dance floor',
      '100% of event profits support the 13th Batch charity medicine fund',
      '[CLOSING DATE PLACEHOLDER]',
    ],
    artwork: {
      avif: '/images/tickets/general.avif',
      webp: '/images/tickets/general.webp',
      width: 900,
      height: 395,
      alt: 'SLTC Christmas After Dark General Entry Ticket Artwork',
    },
    featured: true,
  },
  {
    id: 'vip-staff',
    name: 'VIP Entry',
    price: 1500,
    currency: 'LKR',
    badge: 'Specially Reserved for Staff',
    audience: 'SLTC Staff Priority Seating',
    perks: [
      'Priority VIP seating & viewing area at SLTC Outdoor Amphitheater',
      '100% of event profits support the 13th Batch charity medicine fund',
      '[CLOSING DATE PLACEHOLDER]',
    ],
    artwork: {
      avif: '/images/tickets/vip.avif',
      webp: '/images/tickets/vip.webp',
      width: 900,
      height: 394,
      alt: 'SLTC Christmas After Dark VIP Entry Ticket Artwork',
    },
    featured: false,
  },
];

export const BANK_DETAILS = {
  bank: 'Commercial Bank of Ceylon PLC',
  accountName: 'W N R C THEEKSHANA PATHUM NILAWEERA',
  accountNumber: '801 52 68 67 5',
  branch: 'Anuradhapura New Town',
  referenceHint: 'Use your full name as the bank transfer reference.',
};
