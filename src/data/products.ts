export type Category = 'All' | 'Viennoiserie' | 'Sourdough' | 'Patisserie' | 'Gift Boxes';

export interface Product {
  id: string;
  name: string;
  frenchSubtitle: string;
  category: Exclude<Category, 'All'>;
  price: number;
  weight: string;
  bakeTime: string;
  badge?: string;
  image: string;
  description: string;
  tastingNotes: string[];
  ingredients: string;
  allergens: string[];
  batchCount: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'croissant-beurre',
    name: 'Isigny Butter Croissant',
    frenchSubtitle: 'Croissant au Beurre AOP',
    category: 'Viennoiserie',
    price: 6.5,
    weight: '95g',
    bakeTime: '06:30 AM & 10:00 AM',
    badge: 'Signature',
    image: '/images/hero-croissant.jpg',
    description:
      'Hand-laminated over three cool mornings using 84% butterfat Normandy butter and stone-milled T65 wheat flour. Shatteringly crisp amber shell giving way to a lacy, honeycombed center.',
    tastingNotes: ['Toasted Hazelnut', 'Cultured Cream', 'Salted Caramel'],
    ingredients: 'Organic T65 flour, AOP Isigny Sainte-Mère butter, farm milk, levain, sea salt.',
    allergens: ['Wheat', 'Dairy'],
    batchCount: 42,
  },
  {
    id: 'sourdough-boule',
    name: 'Heritage Country Boule',
    frenchSubtitle: 'Pain de Campagne',
    category: 'Sourdough',
    price: 12.0,
    weight: '900g',
    bakeTime: '07:00 AM Daily',
    badge: '36h Ferment',
    image: '/images/sourdough-boule.jpg',
    description:
      'Slowly fermented for thirty-six hours with our twelve-year wild rye starter and stone-ground Khorasan wheat. Deck-baked on lava hearth for a deeply blistered mahogany crust.',
    tastingNotes: ['Roasted Grain', 'Mild Tang', 'Smoky Crust'],
    ingredients: 'Stone-ground wheat, organic dark rye, filtered water, wild levain, Guérande salt.',
    allergens: ['Wheat', 'Rye'],
    batchCount: 28,
  },
  {
    id: 'raspberry-gold-tart',
    name: 'Noir & Raspberry Tart',
    frenchSubtitle: 'Tarte Framboise Or 24k',
    category: 'Patisserie',
    price: 11.5,
    weight: '140g',
    bakeTime: 'Limited Afternoon Release',
    badge: 'Chef Edit',
    image: '/images/raspberry-tart.jpg',
    description:
      'Silky 72% single-origin dark chocolate ganache poured into a crisp cocoa pâte sucrée shell, crowned with ruby heritage raspberries and a whisper of edible 24k gold leaf.',
    tastingNotes: ['Dark Cacao', 'Bright Berry', 'Espresso Finish'],
    ingredients: 'Valrhona 72% chocolate, cocoa nib pastry, fresh raspberries, heavy cream, gold leaf.',
    allergens: ['Wheat', 'Dairy', 'Eggs'],
    batchCount: 18,
  },
  {
    id: 'pistachio-paris-brest',
    name: 'Bronte Pistachio Ring',
    frenchSubtitle: 'Paris-Brest à la Pistache',
    category: 'Patisserie',
    price: 13.0,
    weight: '155g',
    bakeTime: '09:30 AM Daily',
    badge: 'Bestseller',
    image: '/images/pistachio-paris-brest.jpg',
    description:
      'Sculpted golden choux ring crowned with toasted slivers and piped generously with velvety Sicilian pistachio mousseline, molten praline core, and dried Damascus rose petals.',
    tastingNotes: ['Roasted Pistachio', 'Brown Butter', 'Floral Hint'],
    ingredients: 'Bronte pistachio paste, choux dough, cultured butter, organic eggs, rose petals.',
    allergens: ['Wheat', 'Dairy', 'Eggs', 'Tree Nuts'],
    batchCount: 22,
  },
  {
    id: 'cardamom-knot-brioche',
    name: 'Smoked Cardamom Knot',
    frenchSubtitle: 'Brioche à la Cardamome',
    category: 'Viennoiserie',
    price: 7.5,
    weight: '115g',
    bakeTime: '07:30 AM & 11:30 AM',
    badge: 'Warm Now',
    image: '/images/cardamom-brioche.jpg',
    description:
      'Feather-light butter brioche braided around freshly mortar-crushed green cardamom pods, dark muscovado sugar, and raw orange blossom glaze finished with pearl sugar.',
    tastingNotes: ['Green Cardamom', 'Wildflower Honey', 'Orange Zest'],
    ingredients: 'Brioche flour, pasture butter, freshly ground cardamom, muscovado, pearl sugar.',
    allergens: ['Wheat', 'Dairy', 'Eggs'],
    batchCount: 36,
  },
  {
    id: 'morning-ritual-box',
    name: 'The Morning Ritual Box',
    frenchSubtitle: 'Coffret Dégustation',
    category: 'Gift Boxes',
    price: 54.0,
    weight: '8 Pieces',
    bakeTime: 'Dawn Courier · 7:00–9:30 AM',
    badge: 'Gift Ready',
    image: '/images/gift-box.jpg',
    description:
      'Presented in our signature matte-obsidian folio box lined with ivory parchment: 2 Isigny Butter Croissants, 2 Pain au Chocolat, 2 Smoked Cardamom Knots, and 2 Pistachio Financiers.',
    tastingNotes: ['Complete Tasting', 'Wax-Sealed', 'Ribbon Finish'],
    ingredients: 'Assorted daily bake crafted before sunrise with single-origin butter and flour.',
    allergens: ['Wheat', 'Dairy', 'Eggs', 'Tree Nuts'],
    batchCount: 15,
  },
];

export const CRAFT_CHAPTERS = [
  {
    index: '01',
    tag: 'FERMENTATION',
    title: 'Thirty-Six Hours in Quiet Cold',
    metric: '36h',
    metricLabel: 'Slow cold-proof',
    copy: 'Time is our primary ingredient. Every loaf begins with a twelve-year wild rye levain, rested at 4°C so complex honeyed aromatics develop before the dough ever meets the stone.',
    image: '/images/sourdough-boule.jpg',
    caption: 'Wild Rye Culture · Batch #0419',
  },
  {
    index: '02',
    tag: 'LAMINATION',
    title: 'Twenty-Seven Shattering Gold Layers',
    metric: '27',
    metricLabel: 'Hand-turned folds',
    copy: 'We roll cultured Normandy butter at exactly 12°C into chilled dough—never rushed, never extruded. Each microscopic sheet expands in the oven into delicate glass-crisp amber lace.',
    image: '/images/hero-croissant.jpg',
    caption: '84% Butterfat · T65 Stone-Milled',
  },
  {
    index: '03',
    tag: 'PATISSERIE',
    title: 'Sculpted Like Fine Horology',
    metric: '24k',
    metricLabel: 'Atelier finish',
    copy: 'Single-origin Valrhona cacao, green Sicilian pistachios roasted in-house, and orchard berries glossy with reduction. Every tart and choux ring is finished just minutes before the doors open.',
    image: '/images/raspberry-tart.jpg',
    caption: 'Afternoon Atelier · Limited Edition',
  },
];

export const LOUPE_SPECIMENS = [
  {
    id: 'croissant',
    label: 'Butter Croissant',
    detail: 'Micro-laminated honeycombed butter strata baked at 210°C.',
    coords: '48.8566° N · LAM-01',
    image: '/images/hero-croissant.jpg',
  },
  {
    id: 'tart',
    label: 'Raspberry Tart',
    detail: 'Mirror-glazed single-origin ganache with 24k gold leaf accent.',
    coords: '48.8566° N · PAT-03',
    image: '/images/raspberry-tart.jpg',
  },
  {
    id: 'sourdough',
    label: 'Country Boule',
    detail: 'Blistered hearth crust revealing caramelized Maillard aromatics.',
    coords: '48.8566° N · LEV-07',
    image: '/images/sourdough-boule.jpg',
  },
  {
    id: 'paris-brest',
    label: 'Pistachio Ring',
    detail: 'Hand-piped Sicilian Bronte praline mousseline with rose crystals.',
    coords: '48.8566° N · CHX-12',
    image: '/images/pistachio-paris-brest.jpg',
  },
];
