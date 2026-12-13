export interface SwatchOption {
  id: string;
  name: string;
  subtitle: string;
  gsm: string;
  hex: string;
  duvetHex: string;
  pillowHex: string;
  priceOffset: number;
}

export interface SizeOption {
  id: string;
  label: string;
  dimensions: string;
  price: number;
}

export interface PopularProduct {
  id: string;
  badge: string;
  title: string;
  collection: 'BAAROMAS' | 'MOGAU';
  price: number;
  size: string;
  dimensions: string;
  image: string;
  swatchId: string;
}

export const SWATCHES: SwatchOption[] = [
  {
    id: 'terracotta-earth',
    name: 'Terracotta Earth',
    subtitle: 'Sunlit Rainforest Cotton',
    gsm: '180 GSM',
    hex: '#A85D3B',
    duvetHex: '#844225',
    pillowHex: '#EFE6D8',
    priceOffset: 0,
  },
  {
    id: 'rainforest-sage',
    name: 'Rainforest Sage',
    subtitle: 'Baaromas Botanical Weave',
    gsm: '170 GSM',
    hex: '#6D8269',
    duvetHex: '#123D19',
    pillowHex: '#ECF0EA',
    priceOffset: 0,
  },
  {
    id: 'monsoon-slate',
    name: 'Monsoon Slate',
    subtitle: 'Cool Breathable Percale',
    gsm: '160 GSM',
    hex: '#5D707F',
    duvetHex: '#3D4D59',
    pillowHex: '#EDF1F4',
    priceOffset: 150,
  },
  {
    id: 'lotus-cream',
    name: 'Lotus Cream',
    subtitle: 'Unbleached Pure Cotton',
    gsm: '190 GSM',
    hex: '#EFE5D6',
    duvetHex: '#D8C3A5',
    pillowHex: '#FAF7F2',
    priceOffset: 0,
  },
  {
    id: 'rosewood-mauve',
    name: 'Rosewood Mauve',
    subtitle: 'Mogau Heritage Dyed',
    gsm: '185 GSM',
    hex: '#B86E7F',
    duvetHex: '#8D4D5C',
    pillowHex: '#F7ECEE',
    priceOffset: 200,
  },
];

export const SIZES: SizeOption[] = [
  { id: 'queen', label: 'Queen Size', dimensions: '90" × 100"', price: 2350 },
  { id: 'king', label: 'King Size', dimensions: '108" × 108"', price: 2850 },
  { id: 'super-king', label: 'Super King', dimensions: '108" × 120"', price: 3250 },
];

export const POPULAR_PRODUCTS: PopularProduct[] = [
  {
    id: 'baaromas-rainforest',
    badge: 'Bestseller',
    title: 'Terracotta Canopy Set',
    collection: 'BAAROMAS',
    price: 2350,
    size: 'Queen Size',
    dimensions: '90" × 100"',
    image: '/images/hero-rainforest.jpg',
    swatchId: 'terracotta-earth',
  },
  {
    id: 'baaromas-sage',
    badge: 'Limited Stock',
    title: 'Monsoon Sage Stripe',
    collection: 'BAAROMAS',
    price: 2350,
    size: 'Queen Size',
    dimensions: '90" × 100"',
    image: '/images/baaromas-sage.jpg',
    swatchId: 'rainforest-sage',
  },
  {
    id: 'mogau-sand',
    badge: 'Back in Stock',
    title: 'Desert Lotus Ivory',
    collection: 'MOGAU',
    price: 2350,
    size: 'Queen Size',
    dimensions: '90" × 100"',
    image: '/images/hero-bedroom.jpg',
    swatchId: 'lotus-cream',
  },
];

export const COLLECTIONS = {
  BAAROMAS: {
    name: 'BAAROMAS',
    tagline:
      'Inspired by the beauty of nature, from leafy jungles to birds in flight. For those who love bringing a little of the outdoors in.',
    patterns: [
      {
        id: '01',
        name: 'Pattern 01 — Canopy Mist',
        desc: 'Soft botanical tones woven for calm, sunlit mornings.',
        image: '/images/hero-rainforest.jpg',
      },
      {
        id: '02',
        name: 'Pattern 02 — Forest Stripe',
        desc: 'Crisp sage stripes paired with breathable 170 GSM cotton.',
        image: '/images/baaromas-sage.jpg',
      },
      {
        id: '03',
        name: 'Pattern 03 — Clay & Blossom',
        desc: 'Earthy terracotta hues washed for a lived-in drape.',
        image: '/images/bedroom-terracotta.jpg',
      },
    ],
  },
  MOGAU: {
    name: 'MOGAU',
    tagline:
      'Timeless solids, quiet textures, and heritage earth tones crafted for minimalists who value pure tactile comfort.',
    patterns: [
      {
        id: '04',
        name: 'Pattern 04 — Lotus Ivory',
        desc: 'Unbleached pure cotton with a soft matte finish.',
        image: '/images/folded-set-studio.jpg',
      },
      {
        id: '05',
        name: 'Pattern 05 — Sahara Stone',
        desc: 'Warm sandstone weave engineered for Indian summers.',
        image: '/images/hero-bedroom.jpg',
      },
      {
        id: '06',
        name: 'Pattern 06 — Macro Sateen',
        desc: 'Fine single-ply yarns that soften with every wash.',
        image: '/images/macro-bedsheets.jpg',
      },
    ],
  },
};

export const FAQS = [
  {
    q: 'What are your sheets made of, and how will they feel?',
    a: 'Our sheets are made from 100% cotton. We quote GSM instead of thread count, because thread count can be inflated and tells you little about how a sheet feels. Each product page describes the feel in plain words, and shows a close-up of the weave so you can judge it yourself.',
  },
  {
    q: 'How do I know which size will fit my mattress?',
    a: 'Our Queen Size measures 90" × 100" and King Size measures 108" × 108", generously cut with deep tuck-in margins so your sheet stays crisp on Indian mattresses up to 14 inches thick.',
  },
  {
    q: 'Will the colours match the photos, and will they last?',
    a: 'Yes. We use low-impact, reactive botanical dyes tested for wash-fastness so shades like Terracotta Earth and Rainforest Sage stay rich wash after wash without fading.',
  },
  {
    q: 'How long does delivery take, and do you deliver everywhere?',
    a: 'We dispatch within 24 hours across India. Metro cities receive orders in 2–4 business days, and pan-India delivery takes 4–6 business days with free shipping.',
  },
  {
    q: 'What if I need to return or exchange something?',
    a: 'We offer a hassle-free 14-day return and exchange window for unused, unwashed sheets in their original cotton keepsake pouch.',
  },
];
