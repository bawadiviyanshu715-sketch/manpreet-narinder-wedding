export type CoverMediaMode =
  | 'uploaded-couple-hands'
  | 'sample-portrait'
  | 'couple-photo'
  | 'arch-monogram';

export type VenueId = 'bawa-family-home' | 'marigold-palace';

export interface Venue {
  id: VenueId;
  name: string;
  shortName: string;
  address: string;
  addressLabel?: string;
  landmark?: string;
  eventsSummary: string;
  mapsUrl: string;
  mapsUrlNote?: string;
}

export interface ScheduleSubDetail {
  label: string;
  time: string;
}

export interface EventImage {
  webpSrc: string;
  fallbackSrc: string;
  alt: string;
  width: number;
  height: number;
}

export interface ScheduleEvent {
  id: string;
  title: string;
  traditionTag: string;
  venueId: VenueId;
  time: string;
  note?: string;
  image: EventImage;
  subDetails?: ScheduleSubDetail[];
  optionalBaraatTime?: string;
  optionalMealTime?: string;
}

export interface ScheduleDayGroup {
  id: string;
  shortTabLabel: string;
  dateLabel: string;
  events: ScheduleEvent[];
}

export interface ScratchSeal {
  id: string;
  foilTitle: string;
  revealLabel: string;
  revealValue: string;
  revealSubtext: string;
}

export interface FamilyRelationGroup {
  role: string;
  names: string;
}

export interface WeddingData {
  meta: {
    pageTitle: string;
    brideName: string;
    groomName: string;
    monogram: string;
    datesSummary: string;
  };
  cover: {
    hostEyebrow: string;
    invitationLine: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    welcomeLine: string;
    mediaMode: CoverMediaMode;
    uploadedCoupleHands: {
      webpSrc: string;
      fallbackSrc: string;
      width: number;
      height: number;
      alt: string;
      caption: string;
    };
    portrait: {
      webpSrcSet: string;
      fallbackSrc: string;
      width: number;
      height: number;
      alt: string;
      sampleCaption: string;
      coupleCaption: string;
    };
  };
  scratchSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    allRevealedMessage: string;
    seals: ScratchSeal[];
  };
  bawaNote: {
    eyebrow: string;
    heading: string;
    lines: string[];
    signature: string;
  };
  schedule: {
    heading: string;
    pendingTimeCopy: string;
    days: ScheduleDayGroup[];
  };
  venuesSection: {
    heading: string;
    directionsCtaLabel: string;
    venues: Record<VenueId, Venue>;
    venueOrder: VenueId[];
  };
  family: {
    heading: string;
    eyebrow: string;
    elderHost: {
      eyebrow: string;
      name: string;
      detail: string;
    };
    brideCard: {
      eyebrow: string;
      name: string;
      relation: string;
      parents: string;
    };
    groomCard: {
      eyebrow: string;
      name: string;
      relation: string;
      parents: string;
      residence: string;
    };
    awaitingHeading: string;
    awaitingGroups: FamilyRelationGroup[];
    littleOnesHeading: string;
    littleOnes: string[];
  };
  /**
   * Optional sections remain hidden in the UI until the family provides
   * confirmed details and sets `enabled: true` (or populates fields).
   */
  optional: {
    contact: {
      enabled: boolean;
      heading: string;
      name: string;
      phoneOrWhatsapp: string;
    };
    rsvp: {
      enabled: boolean;
      heading: string;
      preference: string;
      method: string;
      deadline: string;
      contact: string;
    };
    gallery: {
      enabled: boolean;
      heading: string;
      photos: Array<{
        src: string;
        alt: string;
        caption?: string;
      }>;
    };
  };
  footer: {
    closingLine: string;
  };
}

export const weddingData: WeddingData = {
  meta: {
    pageTitle: 'Manpreet Kaur & Narinder Dass | Wedding Invitation',
    brideName: 'Manpreet Kaur',
    groomName: 'Narinder Dass',
    monogram: 'M & N',
    datesSummary: '24–26 January 2027',
  },
  cover: {
    hostEyebrow: 'Hosted by the Bawa Family',
    invitationLine:
      'With joy, Manpreet Kaur’s family invites you to celebrate her wedding to Narinder Dass.',
    primaryCtaLabel: 'View Wedding Events',
    secondaryCtaLabel: 'Scratch & Reveal',
    welcomeLine:
      'Please join us for three days of prayer, celebration, and time together.',
    mediaMode: 'uploaded-couple-hands',
    uploadedCoupleHands: {
      webpSrc: '/images/couple-hands.webp',
      fallbackSrc: '/images/couple-hands.jpg',
      width: 400,
      height: 552,
      alt: 'Close-up detail of the bride and groom holding hands beside the sacred ceremonial flame in traditional wedding attire with mehendi and bangles.',
      caption: '',
    },
    portrait: {
      webpSrcSet:
        '/images/couple-portrait-750.webp 600w, /images/couple-portrait-1200.webp 960w',
      fallbackSrc: '/images/couple-portrait.jpg',
      width: 960,
      height: 1200,
      alt: 'Sample portrait of a couple in traditional Indian wedding attire.',
      sampleCaption: 'Sample wedding portrait',
      coupleCaption: '',
    },
  },
  scratchSection: {
    eyebrow: 'Interactive Keepsake',
    heading: 'Scratch to Reveal the Celebration',
    subtitle:
      'Gently scratch each antique-gold seal with your finger or cursor—or tap to reveal—to uncover the wedding highlights.',
    allRevealedMessage:
      'All four seals revealed — Manpreet Kaur’s family looks forward to welcoming you with warmth.',
    seals: [
      {
        id: 'seal-dates',
        foilTitle: 'Auspicious Dates',
        revealLabel: 'Save the Dates',
        revealValue: '24–26 January 2027',
        revealSubtext: 'Sunday, Monday & Tuesday',
      },
      {
        id: 'seal-events',
        foilTitle: 'Four Gatherings',
        revealLabel: 'Three-Day Schedule',
        revealValue: 'Paath · Haldi · Jaago · Wedding',
        revealSubtext: 'Prayer, colour, song & ceremony',
      },
      {
        id: 'seal-venues',
        foilTitle: 'Two Venues',
        revealLabel: 'Pind Palasaur & Sangrur',
        revealValue: 'Bawa Home & Marigold Palace',
        revealSubtext: 'Home rituals & wedding celebration',
      },
      {
        id: 'seal-bawa',
        foilTitle: 'Bawa Family Note',
        revealLabel: 'From Our Family to Yours',
        revealValue: '“Your presence is our true joy.”',
        revealSubtext: 'Hosted by Manpreet Kaur’s family',
      },
    ],
  },
  bawaNote: {
    eyebrow: 'From the Bawa Family',
    heading: 'With Folded Hands & Grateful Hearts',
    lines: [
      'With immense joy and gratitude, the Bawa family welcomes you to celebrate Manpreet Kaur’s wedding to Narinder Dass.',
      'Across three days of sacred prayer, turmeric blessings, evening song, and shared meals, our home in Pind Palasaur and Marigold Palace will be filled with the warmth of family and lifelong friends.',
      'More than any formality, it is your blessings, your presence, and the time we spend together that will make this occasion unforgettable for our family.',
    ],
    signature: '— With warmth and blessings, The Bawa Family',
  },
  schedule: {
    heading: 'Wedding Events',
    pendingTimeCopy: 'Time to be confirmed',
    days: [
      {
        id: 'day-1',
        shortTabLabel: '24 Jan · Sun',
        dateLabel: 'Sunday, 24 January 2027',
        events: [
          {
            id: 'sukhmani-sahib-paath',
            title: 'Sukhmani Sahib Paath',
            traditionTag: 'Morning Prayer & Blessings',
            venueId: 'bawa-family-home',
            time: '10:00 AM',
            image: {
              webpSrc: '/images/event-paath.webp',
              fallbackSrc: '/images/event-paath.jpg',
              alt: 'Warm silk rumala cloth, glowing brass diya lamp, and fresh white jasmine petals prepared for Sukhmani Sahib Paath.',
              width: 800,
              height: 597,
            },
          },
        ],
      },
      {
        id: 'day-2',
        shortTabLabel: '25 Jan · Mon',
        dateLabel: 'Monday, 25 January 2027',
        events: [
          {
            id: 'haldi',
            title: 'Preeti Bhojan & Haldi',
            traditionTag: 'Afternoon Lunch & Turmeric Blessings',
            venueId: 'bawa-family-home',
            time: '5:00 PM',
            subDetails: [
              {
                label: 'Preeti Bhojan (Lunch)',
                time: '12:00 PM',
              },
              {
                label: 'Haldi',
                time: '5:00 PM',
              },
            ],
            image: {
              webpSrc: '/images/event-haldi.webp',
              fallbackSrc: '/images/event-haldi.jpg',
              alt: 'Brass urli bowl filled with golden turmeric haldi paste, fresh marigold garlands, and Punjabi chooda-adorned hands.',
              width: 800,
              height: 597,
            },
          },
          {
            id: 'jaago',
            title: 'Jaago',
            traditionTag: 'Ladies Celebration, Lights & Folk Song',
            venueId: 'bawa-family-home',
            time: '7:00 PM',
            image: {
              webpSrc: '/images/event-jaago.webp',
              fallbackSrc: '/images/event-jaago.jpg',
              alt: 'Decorated brass Jaago vessel illuminated with warm earthen diyas, gota ribbons, and marigold petals at dusk.',
              width: 800,
              height: 597,
            },
          },
        ],
      },
      {
        id: 'day-3',
        shortTabLabel: '26 Jan · Tue',
        dateLabel: 'Tuesday, 26 January 2027',
        events: [
          {
            id: 'wedding-day',
            title: 'Wedding Day',
            traditionTag: 'Celebration & Sacred Union',
            venueId: 'marigold-palace',
            time: '',
            note: 'The wedding ceremony takes place at Marigold Palace.',
            image: {
              webpSrc: '/images/event-wedding.webp',
              fallbackSrc: '/images/event-wedding.jpg',
              alt: 'Embroidered ivory and deep-wine wedding chunni, kaleere bells, and fresh rose garlands arranged for the wedding ceremony.',
              width: 400,
              height: 300,
            },
            subDetails: [
              {
                label: 'Baraat Welcome',
                time: '10:00 AM',
              },
              {
                label: 'Wedding Ceremony (Pheras)',
                time: '11:00 AM',
              },
              {
                label: 'Doli',
                time: '4:00 PM',
              },
            ],
            optionalBaraatTime: '',
            optionalMealTime: '',
          },
        ],
      },
    ],
  },
  venuesSection: {
    heading: 'Venues & Directions',
    directionsCtaLabel: 'Get Directions',
    venueOrder: ['bawa-family-home', 'marigold-palace'],
    venues: {
      'bawa-family-home': {
        id: 'bawa-family-home',
        name: 'Bawa Family Home',
        shortName: 'Bawa Family Home, Pind Palasaur',
        address: 'Dhuri–Bhalwan Road, Pind Palasaur',
        landmark: '',
        eventsSummary: 'Sukhmani Sahib Paath, Haldi, and Jaago',
        mapsUrl: 'https://maps.app.goo.gl/Sf7dXigS1VkXCDDVA?g_st=atm',
      },
      'marigold-palace': {
        id: 'marigold-palace',
        name: 'Marigold Palace',
        shortName: 'Marigold Palace',
        address:
          'Near Bhai Gurdas College, Ghawanda village, Sangrur–Patiala Highway',
        addressLabel: 'Address supplied by the family',
        landmark: '',
        eventsSummary: 'Wedding Day and wedding ceremony',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=7W5Q%2B79C%2C+Sangrur%2C+Punjab+148001',
        mapsUrlNote: '',
      },
    },
  },
  family: {
    heading: 'With Love, from the Bride’s Family',
    eyebrow: 'Blessings & Hospitality',
    elderHost: {
      eyebrow: 'Humbly Invited By',
      name: 'Smt. Chand Kaur',
      detail: 'Wife of Late Sardar Hari Chand · & the Bawa Family',
    },
    brideCard: {
      eyebrow: 'The Bride',
      name: 'Manpreet Kaur',
      relation: 'Daughter of',
      parents: 'Smt. Balvir Kaur & Shri Bant Singh (Retd. Subedar)',
    },
    groomCard: {
      eyebrow: 'The Groom',
      name: 'Narinder Dass',
      relation: 'Son of',
      parents: 'Smt. Bhinder Kaur & Shri Sukhpal Dass',
      residence: 'Residents of Namol',
    },
    awaitingHeading: 'Awaiting Your Arrival',
    awaitingGroups: [
      {
        role: 'Uncle',
        names: 'Mewa Dass',
      },
      {
        role: 'Brothers-in-law',
        names: 'Sukhvir Singh · Lakhvir Singh',
      },
      {
        role: 'Brothers',
        names:
          'Kulwinder Dass · Tulsi Dass · Bhupinder Singh · Lakhwinder Singh · Gurpreet Singh',
      },
      {
        role: 'With Warmth From',
        names: 'Maternal & Paternal Families, All Relatives & Friends',
      },
    ],
    littleOnesHeading: 'Little Ones of the Family',
    littleOnes: ['Iknoir Bawa', 'Ibadat Bawa', 'Taqdeer Bawa'],
  },
  optional: {
    contact: {
      enabled: true,
      heading: 'Family Contact',
      name: 'Pind Palasaur, Dist. Sangrur',
      phoneOrWhatsapp: '99140-21775, 98763-10265',
    },
    rsvp: {
      enabled: false,
      heading: 'RSVP',
      preference: '',
      method: '',
      deadline: '',
      contact: '',
    },
    gallery: {
      enabled: false,
      heading: 'Photographs',
      photos: [],
    },
  },
  footer: {
    closingLine:
      'Your presence will make these days even more special to our family.',
  },
};
