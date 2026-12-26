export interface WeddingEvent {
  id: 'engagement' | 'gaye-holud' | 'ceremony' | 'reception';
  chapter: string;
  title: string;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  address: string;
  locationPending?: boolean;
  privateOnly?: boolean;
  completed?: boolean;
  statusLabel?: string;
  description: string;
  mapsQuery: string;
  coordinates: { lat: number; lng: number };
  image?: string;
  imageAlt?: string;
}

export interface PersonProfile {
  role: string;
  fullName: string;
  initial: string;
  fatherName: string;
  motherName: string;
  sibling: string;
  address: {
    village: string;
    postOffice: string;
    upazila: string;
    district: string;
  };
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  aspectClass: string;
}

export interface CoordinatorContact {
  name: string;
  role: string;
  phone: string;
  email: string;
  availability: string;
}

export const WEDDING_CONFIG = {
  couple: {
    brideFirst: 'Sharmi',
    brideFull: 'Sharmi Barua',
    groomFirst: 'Subrata',
    groomFull: 'Subrata Barua',
    displayNames: 'Sharmi & Subrata',
    initials: { first: 'S', second: 'S' },
    tagline: 'Together with our families, we invite you to celebrate our wedding.',
    closingMessage: "A new chapter begins, and we'd love for you to be part of it.",
  },
  date: {
    displayDate: '15 February 2027',
    weekendLabel: '14 — 16 February 2027',
    locationShort: 'Chattogram, Bangladesh',
    // ISO timestamp for live countdown timer (BST +06:00)
    targetIso: '2027-02-15T19:00:00+06:00',
    rsvpDeadline: '31 January 2027',
  },
  profiles: {
    bride: {
      role: 'The Bride',
      fullName: 'Sharmi Barua',
      initial: 'S',
      fatherName: 'Sukul Kanti Barua',
      motherName: 'Aparna Barua',
      sibling: 'Shantu Barua',
      address: {
        village: 'West Shakpura',
        postOffice: 'West Shakpura',
        upazila: 'Boalkhali',
        district: 'Chattogram',
      },
    } as PersonProfile,
    groom: {
      role: 'The Groom',
      fullName: 'Subrata Barua',
      initial: 'S',
      fatherName: 'Shyamol Barua',
      motherName: 'Bijli Barua',
      sibling: 'Suvra Barua',
      address: {
        village: 'Shilghata',
        postOffice: 'Dhopachari',
        upazila: 'Satkania',
        district: 'Chattogram',
      },
    } as PersonProfile,
  },
  families: {
    brideParents: 'Mr. Sukul Kanti Barua & Mrs. Aparna Barua',
    brideFamilyNote: 'West Shakpura, Boalkhali, Chattogram',
    groomParents: 'Mr. Shyamol Barua & Mrs. Bijli Barua',
    groomFamilyNote: 'Shilghata, Dhopachari, Satkania, Chattogram',
    hostAdminEmail: 'santubarua77603@gmail.com',
  },
  media: {
    hero: '/src/assets/images/hero_royal_wedding_1798096514242.jpg',
    couplePortrait: '/src/assets/images/gallery_couple_editorial_1798096516844.jpg',
    gayeHolud: '/src/assets/images/event_gaye_holud_1798096515984.jpg',
    ceremonyMandap: '/src/assets/images/event_ceremony_mandap_1798096515243.jpg',
    receptionTable: '/src/assets/images/gallery_table_reception_1798096516391.jpg',
    kalurghatSketch: '/assets/aistudio/Gemini_Generated_Image_50c3224e.jpeg',
  },
  engagementRecap: {
    kicker: 'Celebration Completed',
    title: 'Engagement Ceremony',
    dateLabel: 'Friday, 11 December 2026',
    timeLabel: '11:00 AM — 5:00 PM',
    venue: 'Silva Palace Community Center',
    address: 'Chattogram',
    mapsQuery: 'Silva Palace Community Center, Chattogram, Bangladesh',
    quote:
      'With heartfelt gratitude to our parents, elders, and dear friends who gathered to bless our engagement and mark the joyful beginning of our journey together.',
    photos: [
      {
        id: 'eng-couple-bouquet',
        src: '/assets/aistudio/photo_2026-12-25_14-43-07_9c81383a.jpg',
        alt: 'Sharmi and Subrata holding a floral bouquet beneath the engagement stage arch',
        caption: 'Sharmi & Subrata beneath the floral arch',
        spanClass: 'sm:col-span-2 lg:col-span-1 lg:row-span-2',
        aspectClass: 'aspect-[3/4] lg:aspect-auto lg:h-full',
        objectPosition: 'object-top',
      },
      {
        id: 'eng-couple-stage-family',
        src: '/assets/aistudio/photo_2026-12-25_14-43-23_8abe2f93.jpg',
        alt: 'Sharmi and Subrata smiling with a bouquet on stage during the engagement ceremony',
        caption: 'Moments on stage with loved ones',
        spanClass: 'sm:col-span-2 lg:col-span-2',
        aspectClass: 'aspect-[4/3]',
        objectPosition: 'object-top',
      },
      {
        id: 'eng-family-group',
        src: '/assets/aistudio/photo_2026-12-25_14-43-37_6ad08557.jpg',
        alt: 'Brothers and sisters portrait with Sharmi and Subrata seated on the engagement stage',
        caption: 'Brothers and Sisters',
        spanClass: 'sm:col-span-1 lg:col-span-1',
        aspectClass: 'aspect-[4/3]',
        objectPosition: 'object-top',
      },
      {
        id: 'eng-brothers-friends',
        src: '/assets/aistudio/photo_2026-12-25_14-43-44_6a5c53f3.jpg',
        alt: 'Sharmi and Subrata seated with brothers on stage',
        caption: 'Brothers',
        spanClass: 'sm:col-span-1 lg:col-span-1',
        aspectClass: 'aspect-[4/3]',
        objectPosition: 'object-top',
      },
      {
        id: 'eng-blessing-speech',
        src: '/assets/aistudio/photo_2026-12-25_14-43-42_1d98fde9.jpg',
        alt: 'Family elder offering blessing remarks during the engagement gathering',
        caption: 'Blessings from our elders',
        spanClass: 'sm:col-span-1 lg:col-span-1',
        aspectClass: 'aspect-[4/3]',
        objectPosition: 'object-center',
      },
      {
        id: 'eng-gathering-wide',
        src: '/assets/aistudio/photo_2026-12-25_14-43-26_0750b455.jpg',
        alt: 'Guests seated together at Silva Palace Community Center facing the engagement stage',
        caption: 'Guests gathered at Silva Palace',
        spanClass: 'sm:col-span-1 lg:col-span-1',
        aspectClass: 'aspect-[4/3]',
        objectPosition: 'object-center',
      },
      {
        id: 'eng-welcome-address',
        src: '/assets/aistudio/photo_2026-12-25_14-43-45_30159c7e.jpg',
        alt: 'Wide hall view during the welcome speech at the engagement ceremony',
        caption: 'The afternoon welcome address',
        spanClass: 'sm:col-span-2 lg:col-span-1',
        aspectClass: 'aspect-[4/3]',
        objectPosition: 'object-center',
      },
      {
        id: 'eng-stage-decor',
        src: '/assets/aistudio/photo_2026-12-25_14-43-29_fd9ce41f.jpg',
        alt: 'Decorated floral engagement stage at Silva Palace Community Center',
        caption: 'Floral stage at Silva Palace Community Center',
        spanClass: 'sm:col-span-2 lg:col-span-3',
        aspectClass: 'aspect-[16/9] lg:aspect-[21/9]',
        objectPosition: 'object-center',
      },
    ],
  },
  events: [
    {
      id: 'engagement',
      chapter: '01',
      title: 'Engagement Ceremony',
      dateLabel: 'Friday, 11 December 2026',
      timeLabel: '11:00 AM — 5:00 PM',
      venue: 'Silva Palace Community Center',
      address: 'Chattogram',
      completed: true,
      statusLabel: 'Completed',
      description:
        'Thank you to everyone who joined us at Silva Palace Community Center to celebrate our engagement. Select this card to view the ceremony highlights and keepsake details.',
      mapsQuery: 'Silva Palace Community Center, Chattogram, Bangladesh',
      coordinates: { lat: 22.3569, lng: 91.8325 },
    },
    {
      id: 'gaye-holud',
      chapter: '02',
      title: 'Gaye Holud',
      dateLabel: 'Sunday, 14 February 2027',
      timeLabel: 'Pending',
      venue: 'Pending',
      address: '',
      locationPending: true,
      privateOnly: true,
      description:
        'A sunlit morning of heirloom turmeric blessings, cascading marigold and jasmine garlands, traditional melodies, and artisanal Bengali delicacies.',
      mapsQuery: 'Chattogram, Bangladesh',
      coordinates: { lat: 22.3569, lng: 91.8325 },
      image: '/src/assets/images/event_gaye_holud_1798096515984.jpg',
      imageAlt: 'Sunlit courtyard pavilion dressed in marigold, jasmine, and brass urlis for Gaye Holud',
    },
    {
      id: 'ceremony',
      chapter: '03',
      title: 'Wedding Ceremony',
      dateLabel: 'Monday, 15 February 2027',
      timeLabel: '7:00 PM — 12:00 AM',
      venue: 'A.K. Convention Hall',
      address: 'Chattogram',
      description:
        'As evening settles across Chattogram, join us at A.K. Convention Hall for the sacred wedding rituals beneath the ivory and white-rose mandap.',
      mapsQuery: 'A.K. Convention Hall, Chattogram, Bangladesh',
      coordinates: { lat: 22.3622, lng: 91.8256 },
      image: '/src/assets/images/event_ceremony_mandap_1798096515243.jpg',
      imageAlt: 'Ivory and champagne silk mandap illuminated with candles at twilight',
    },
    {
      id: 'reception',
      chapter: '04',
      title: 'Reception',
      dateLabel: 'Tuesday, 16 February 2027',
      timeLabel: 'Pending',
      venue: 'Pending',
      address: '',
      locationPending: true,
      privateOnly: true,
      description:
        'A candlelit banquet celebration hosted with joy and warmth, featuring a curated festive menu, music, and cherished memories with loved ones.',
      mapsQuery: 'Chattogram, Bangladesh',
      coordinates: { lat: 22.3569, lng: 91.8325 },
      image: '/src/assets/images/gallery_table_reception_1798096516391.jpg',
      imageAlt: 'Candlelit wedding reception banquet table with emerald velvet chairs and white roses',
    },
  ] as WeddingEvent[],
  gallery: [
    {
      id: 'couple-portrait',
      src: '/src/assets/images/gallery_couple_editorial_1798096516844.jpg',
      alt: 'Sharmi and Subrata beneath a carved sandstone archway at golden hour',
      title: 'Beneath the Heritage Arch',
      caption: 'A quiet moment captured in ivory zardozi and deep emerald velvet.',
      aspectClass: 'aspect-[3/4]',
    },
    {
      id: 'palace-courtyard',
      src: '/src/assets/images/hero_royal_wedding_1798096514242.jpg',
      alt: 'Twilight view of the lantern-lit wedding courtyard and reflective pool',
      title: 'The Courtyard at Dusk',
      caption: 'Sandstone colonnades lit by brass lanterns along the mirror pool.',
      aspectClass: 'aspect-[16/10]',
    },
    {
      id: 'ceremony-mandap',
      src: '/src/assets/images/event_ceremony_mandap_1798096515243.jpg',
      alt: 'Ivory and champagne silk mandap draped with white garden roses',
      title: 'The Sacred Mandap',
      caption: 'Where our families gather beneath white orchids and glowing hurricanes.',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'gaye-holud',
      src: '/src/assets/images/event_gaye_holud_1798096515984.jpg',
      alt: 'Gaye Holud pavilion with brass bowls, floating petals, and sheer organza drapes',
      title: 'Morning of Turmeric & Light',
      caption: 'Hammered brass urlis, jasmine garlands, and warm golden sunlight.',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'reception-table',
      src: '/src/assets/images/gallery_table_reception_1798096516391.jpg',
      alt: 'Reception banquet table with gold flatware, cut crystal, and emerald velvet seating',
      title: 'The Candlelit Banquet',
      caption: 'Crisp ivory linen, antique gold flatware, and garden roses.',
      aspectClass: 'aspect-[3/4]',
    },
  ] as GalleryItem[],
  primaryVenue: {
    name: 'A.K. Convention Hall',
    estate: 'Chattogram, Bangladesh',
    address: 'A.K. Convention Hall, Chattogram, Bangladesh',
    coordinates: { lat: 22.3622, lng: 91.8256 },
    mapsDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=A.K.+Convention+Hall+Chattogram+Bangladesh',
    arrivalNote:
      'Dedicated guest parking and welcoming reception staff will be available at A.K. Convention Hall prior to the wedding ceremony.',
  },
  coordinators: [
    {
      name: 'Shantu Barua',
      role: 'Bride Family Coordinator',
      phone: '+880 1700 000001',
      email: 'santubarua77603@gmail.com',
      availability: 'Daily · 10:00 AM — 8:00 PM BST',
    },
    {
      name: 'Suvra Barua',
      role: 'Groom Family Coordinator',
      phone: '+880 1700 000002',
      email: 'hospitality@sharmiandsubrata.example',
      availability: 'Transfers & reception coordination',
    },
    {
      name: 'Family Hospitality Desk',
      role: 'Guest Assistance',
      phone: '+880 1700 000003',
      email: 'family@sharmiandsubrata.example',
      availability: 'Ceremony timings & seating notes',
    },
  ] as CoordinatorContact[],
};
