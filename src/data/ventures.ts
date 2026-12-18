// One entry per venture. Add a new idea by copying an entry:
// it appears on the home page grid and gets its own page at /ventures/<slug>.
//
// `points` is optional: leave it empty to show only the summary.
// Set `url` when a venture has its own site: its card and page then link out to it.

export type Status = 'live' | 'beta' | 'building' | 'idea';

export interface Venture {
  slug: string;
  name: string;
  nameBn?: string;
  status: Status;
  area: string; // one of the areas in `areas` below
  accent: string; // brand colour for this venture's card and page
  icon: string; // lucide icon name, see src/components/Icon.astro
  tagline: string;
  taglineBn: string;
  summary: string;
  points: string[];
  url?: string; // the venture's own site, if it has one
}

export const statusLabel: Record<Status, { en: string; bn: string }> = {
  live: { en: 'Live', bn: 'চালু' },
  beta: { en: 'Beta', bn: 'বেটা' },
  building: { en: 'In development', bn: 'তৈরি হচ্ছে' },
  idea: { en: 'In the lab', bn: 'ভাবনায়' },
};

export const ventures: Venture[] = [
  {
    slug: 'aponcare',
    name: 'AponCare',
    nameBn: 'আপনকেয়ার',
    status: 'live',
    area: 'care',
    accent: '#0f9d8a',
    icon: 'HeartHandshake',
    tagline: 'Care Beyond Distance.',
    taglineBn: 'দূরত্ব ছাড়িয়ে যত্ন।',
    summary: 'AponCare is our care venture: Care Beyond Distance. Visit apon.care to see what it offers.',
    points: [],
    url: 'https://www.apon.care',
  },
  {
    slug: 'keujaben',
    name: 'KeuJaben',
    nameBn: 'কেউ যাবেন',
    status: 'live',
    area: 'mobility',
    accent: '#e0832b',
    icon: 'Route',
    // TODO: replace with KeuJaben's own tagline (the one below is a placeholder).
    tagline: 'Going the same way? Go together.',
    taglineBn: 'একই পথে? একসাথে চলুন।',
    summary: 'KeuJaben is our mobility and community venture. Visit keujaben.com to see what it offers.',
    points: [],
    url: 'https://www.keujaben.com',
  },
  {
    slug: 'trade',
    name: 'Rahma Trade',
    status: 'live',
    area: 'commerce',
    accent: '#2f6fd6',
    icon: 'Globe',
    tagline: 'Everyday tech, sold across borders.',
    taglineBn: 'দৈনন্দিন প্রযুক্তি পণ্য, দেশের সীমা ছাড়িয়ে।',
    summary:
      'Our cross-border commerce arm sources quality consumer electronics and tech accessories from verified manufacturers and sells them on international marketplaces, including Amazon Saudi Arabia and the UAE.',
    points: [
      'Verified manufacturer sourcing and sample checks',
      'Freight, customs and marketplace fulfilment',
      'Ergonomic stands, cable management, device protection and desktop peripherals',
    ],
  },
];

export const areas: { id: string; icon: string; en: string; bn: string; textEn: string; textBn: string }[] = [
  {
    id: 'care',
    icon: 'HeartPulse',
    en: 'Health & care',
    bn: 'স্বাস্থ্য ও যত্ন',
    textEn: 'Tools that make looking after each other easier.',
    textBn: 'একে অপরের যত্ন নেওয়াকে সহজ করার প্রযুক্তি।',
  },
  {
    id: 'mobility',
    icon: 'Bus',
    en: 'Mobility & community',
    bn: 'যাতায়াত ও কমিউনিটি',
    textEn: 'Getting around, together and for less.',
    textBn: 'একসাথে, কম খরচে পথ চলা।',
  },
  {
    id: 'commerce',
    icon: 'Package',
    en: 'Commerce & trade',
    bn: 'বাণিজ্য',
    textEn: 'Quality products, sourced carefully and sold globally.',
    textBn: 'যত্নে বাছাই করা পণ্য, বিশ্ববাজারে।',
  },
  {
    id: 'it',
    icon: 'Code',
    en: 'IT services',
    bn: 'আইটি সেবা',
    textEn: 'Software and hardware help for businesses.',
    textBn: 'ব্যবসার জন্য সফটওয়্যার ও হার্ডওয়্যার সহায়তা।',
  },
];
