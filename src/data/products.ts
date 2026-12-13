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

export interface CatalogProduct {
  id: string;
  title: string;
  collection: 'BAAROMAS' | 'MOGAU';
  weave: 'Sateen' | 'Percale';
  gsm: string;
  badge: string;
  price: number;
  description: string;
  image: string;
  gallery: string[];
  swatchId: string;
  feel: string;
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

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: 'terracotta-canopy-set',
    title: 'Terracotta Canopy Set',
    collection: 'BAAROMAS',
    weave: 'Sateen',
    gsm: '180 GSM',
    badge: 'Bestseller',
    price: 2350,
    description:
      'Sun-baked terracotta hues woven in single-ply 180 GSM organic cotton. Enzyme-washed for an effortless, draped finish that softens with every wash.',
    image: '/images/hero-rainforest.jpg',
    gallery: [
      '/images/hero-rainforest.jpg',
      '/images/dark-hero-packshot.jpg',
      '/images/bedroom-terracotta.jpg',
    ],
    swatchId: 'terracotta-earth',
    feel: 'Silky, warm & fluidly draped',
  },
  {
    id: 'monsoon-sage-stripe',
    title: 'Monsoon Sage Stripe',
    collection: 'BAAROMAS',
    weave: 'Percale',
    gsm: '170 GSM',
    badge: 'Limited Stock',
    price: 2350,
    description:
      'Crisp, cool percale inspired by misty rainforest canopies. Tailored for warm Indian nights with high airflow and a subtle matte finish.',
    image: '/images/baaromas-sage.jpg',
    gallery: [
      '/images/baaromas-sage.jpg',
      '/images/dark-editorial-bed.jpg',
      '/images/cotton-weave.jpg',
    ],
    swatchId: 'rainforest-sage',
    feel: 'Crisp, airy & hotel-fresh',
  },
  {
    id: 'desert-lotus-ivory',
    title: 'Desert Lotus Ivory',
    collection: 'MOGAU',
    weave: 'Sateen',
    gsm: '190 GSM',
    badge: 'Back in Stock',
    price: 2350,
    description:
      'Unbleached pure cotton in serene lotus ivory. Our heaviest 190 GSM weave offers substantial luxury with zero synthetic optical brighteners.',
    image: '/images/hero-bedroom.jpg',
    gallery: [
      '/images/hero-bedroom.jpg',
      '/images/folded-set-studio.jpg',
      '/images/macro-bedsheets.jpg',
    ],
    swatchId: 'lotus-cream',
    feel: 'Plush, substantial & luminous',
  },
  {
    id: 'sahara-clay-duvet-bundle',
    title: 'Sahara Clay Complete Bundle',
    collection: 'MOGAU',
    weave: 'Sateen',
    gsm: '180 GSM',
    badge: 'Atelier Pick',
    price: 2550,
    description:
      'A tactile pairing of desert clay and warm sand tones, finished with deep-pocket tailoring and envelope pillow shams.',
    image: '/images/bedroom-terracotta.jpg',
    gallery: [
      '/images/bedroom-terracotta.jpg',
      '/images/dark-fabric-wave.jpg',
      '/images/dark-hero-packshot.jpg',
    ],
    swatchId: 'terracotta-earth',
    feel: 'Supple, grounded & cozy',
  },
  {
    id: 'slate-mist-percale',
    title: 'Monsoon Slate Percale',
    collection: 'BAAROMAS',
    weave: 'Percale',
    gsm: '160 GSM',
    badge: 'Cooling Weave',
    price: 2500,
    description:
      'Our lightest 160 GSM matte percale engineered for peak summer breathability. Naturally thermoregulating 100% long-staple cotton.',
    image: '/images/dark-editorial-bed.jpg',
    gallery: [
      '/images/dark-editorial-bed.jpg',
      '/images/cotton-weave.jpg',
      '/images/folded-set-studio.jpg',
    ],
    swatchId: 'monsoon-slate',
    feel: 'Featherlight, cool & breathable',
  },
  {
    id: 'rosewood-heritage-set',
    title: 'Rosewood Heritage Set',
    collection: 'MOGAU',
    weave: 'Sateen',
    gsm: '185 GSM',
    badge: 'Small Batch',
    price: 2550,
    description:
      'Small-batch botanical rosewood dye meets our signature 185 GSM sateen drape. Arrives in a reusable cotton keepsake pouch.',
    image: '/images/macro-bedsheets.jpg',
    gallery: [
      '/images/macro-bedsheets.jpg',
      '/images/folded-set-studio.jpg',
      '/images/dark-fabric-wave.jpg',
    ],
    swatchId: 'rosewood-mauve',
    feel: 'Velvety smooth & richly dyed',
  },
];

export const COLLECTIONS = {
  BAAROMAS: {
    name: 'BAAROMAS',
    tagline:
      'Inspired by the beauty of nature, from leafy jungles to monsoon canopies. For those who love bringing a little of the outdoors in.',
    patterns: [
      {
        id: '01',
        name: 'Pattern 01 — Canopy Mist',
        desc: 'Soft botanical tones woven for calm, sunlit mornings.',
        image: '/images/hero-rainforest.jpg',
        productId: 'terracotta-canopy-set',
      },
      {
        id: '02',
        name: 'Pattern 02 — Forest Stripe',
        desc: 'Crisp sage stripes paired with breathable 170 GSM cotton.',
        image: '/images/baaromas-sage.jpg',
        productId: 'monsoon-sage-stripe',
      },
      {
        id: '03',
        name: 'Pattern 03 — Clay & Blossom',
        desc: 'Earthy terracotta hues washed for a lived-in drape.',
        image: '/images/bedroom-terracotta.jpg',
        productId: 'sahara-clay-duvet-bundle',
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
        productId: 'desert-lotus-ivory',
      },
      {
        id: '05',
        name: 'Pattern 05 — Sahara Stone',
        desc: 'Warm sandstone weave engineered for Indian summers.',
        image: '/images/hero-bedroom.jpg',
        productId: 'slate-mist-percale',
      },
      {
        id: '06',
        name: 'Pattern 06 — Macro Sateen',
        desc: 'Fine single-ply yarns that soften with every wash.',
        image: '/images/macro-bedsheets.jpg',
        productId: 'rosewood-heritage-set',
      },
    ],
  },
};

export const FAQS = [
  {
    q: 'What are your sheets made of, and how will they feel?',
    a: 'Our sheets are made from 100% long-staple Indian cotton. We quote GSM instead of thread count, because thread count can be artificially inflated with multi-ply yarns and tells you little about breathability or feel.',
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
    a: 'We dispatch within 24 hours across India. Metro cities receive orders in 2–4 business days, and pan-India delivery takes 4–6 business days with complimentary shipping.',
  },
  {
    q: 'What if I need to return or exchange something?',
    a: 'We offer a hassle-free 14-day return and exchange window for unused, unwashed sheets in their original cotton keepsake pouch.',
  },
];
