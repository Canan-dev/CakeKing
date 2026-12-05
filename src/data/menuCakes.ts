export type CakeCategory = 'Birthdays' | 'Weddings' | 'Cupcakes' | 'Custom';

export type MenuFilterCategory = 'All' | CakeCategory;

export const MENU_CATEGORIES: readonly MenuFilterCategory[] = [
  'All',
  'Birthdays',
  'Weddings',
  'Cupcakes',
  'Custom',
] as const;

export interface MenuCakeItem {
  id: string;
  name: string;
  category: CakeCategory;
  flavor: string;
  priceUgx: number;
  servings: string;
  badge?: string;
  image: string;
  description: string;
}

export const MENU_CAKES: MenuCakeItem[] = [
  // Birthdays
  {
    id: 'royal-red-velvet-crown',
    name: 'Royal Red Velvet Crown',
    category: 'Birthdays',
    flavor: 'Cocoa Velvet & Whipped Cream Cheese',
    priceUgx: 145000,
    servings: '12–16 slices',
    badge: 'Bestseller',
    image: '/images/cake-velvet-crown.jpg',
    description:
      'Moist crimson cocoa sponge layered with velvety cream cheese frosting and finished with 24k edible gold leaf.',
  },
  {
    id: 'midnight-belgian-ganache',
    name: 'Midnight Belgian Ganache',
    category: 'Birthdays',
    flavor: '70% Dark Chocolate & Salted Espresso',
    priceUgx: 165000,
    servings: '14–18 slices',
    badge: 'Signature',
    image: '/images/cake-midnight-ganache.jpg',
    description:
      'Decadent triple-layer dark chocolate sponge glazed in silky Belgian ganache with hand-shaved curls and gold dust.',
  },
  {
    id: 'berry-mascarpone-royale',
    name: 'Berry Mascarpone Royale',
    category: 'Birthdays',
    flavor: 'Fresh Strawberry & Mascarpone Chantilly',
    priceUgx: 155000,
    servings: '12–16 slices',
    badge: 'Popular',
    image: '/images/cake-berry-royale.jpg',
    description:
      'Light vanilla sponge layered with whipped mascarpone cream and ripe berries for an airy celebration centerpiece.',
  },
  {
    id: 'honey-lemon-blossom',
    name: 'Honey Lemon Blossom',
    category: 'Birthdays',
    flavor: 'Wildflower Honey, Lemon Curd & White Chocolate',
    priceUgx: 130000,
    servings: '10–14 slices',
    image: '/images/cake-lemon-blossom.svg',
    description:
      'Bright citrus sponge filled with tangy house-made lemon curd and silky white chocolate honey buttercream.',
  },

  // Weddings
  {
    id: 'sovereign-three-tier-ivory',
    name: 'Sovereign Three-Tier Ivory',
    category: 'Weddings',
    flavor: 'Madagascar Vanilla Bean, Champagne & Berry',
    priceUgx: 680000,
    servings: '60–75 slices',
    badge: 'Bridal Choice',
    image: '/images/cake-golden-vanilla.jpg',
    description:
      'Three hand-sculpted tiers wrapped in satin Swiss meringue buttercream, delicate sugar florals, and brushed gold leaf.',
  },
  {
    id: 'imperial-rose-velvet-tier',
    name: 'Imperial Rose & Velvet Tier',
    category: 'Weddings',
    flavor: 'Red Velvet, White Chocolate & Rosewater Cream',
    priceUgx: 820000,
    servings: '85–100 slices',
    badge: 'Luxury Tier',
    image: '/images/cake-velvet-crown.jpg',
    description:
      'Grand multi-tier wedding centerpiece pairing rich velvet tiers with fragrant rosewater mascarpone and fresh blooms.',
  },
  {
    id: 'kensington-dark-chocolate-tier',
    name: 'Kensington Chocolate & Praline Tier',
    category: 'Weddings',
    flavor: 'Belgian Dark Chocolate & Roasted Hazelnut',
    priceUgx: 750000,
    servings: '70–90 slices',
    image: '/images/cake-espresso-truffle.jpg',
    description:
      'Architectural two- and three-tier reception cake layered with dark chocolate ganache and toasted hazelnut praline.',
  },

  // Cupcakes
  {
    id: 'crown-jewel-cupcake-box',
    name: 'Crown Jewel Cupcake Box (12)',
    category: 'Cupcakes',
    flavor: 'Assorted Red Velvet, Vanilla Bean & Chocolate',
    priceUgx: 65000,
    servings: '12 cupcakes',
    badge: 'Party Pack',
    image: '/images/cake-berry-royale.jpg',
    description:
      'A curated dozen of our fluffiest signature cupcakes piped with tall buttercream crowns and edible gold pearls.',
  },
  {
    id: 'espresso-truffle-cupcakes',
    name: 'Espresso Truffle Cupcakes (12)',
    category: 'Cupcakes',
    flavor: 'Mocha Sponge & Whipped Hazelnut Ganache',
    priceUgx: 72000,
    servings: '12 cupcakes',
    image: '/images/cake-espresso-truffle.jpg',
    description:
      'Rich espresso-infused cupcakes cored with liquid chocolate truffle and crowned with toasted hazelnut crumble.',
  },
  {
    id: 'citrus-gold-mini-box',
    name: 'Citrus & Honey Mini Box (24)',
    category: 'Cupcakes',
    flavor: 'Lemon Curd, Honey Buttercream & Vanilla',
    priceUgx: 95000,
    servings: '24 mini cupcakes',
    image: '/images/cake-lemon-blossom.svg',
    description:
      'Bite-sized celebration cupcakes ideal for office gatherings, baby showers, and elegant dessert tables.',
  },

  // Custom
  {
    id: 'bespoke-sculpted-portrait',
    name: 'Bespoke Sculpted Celebration Cake',
    category: 'Custom',
    flavor: 'Choice of 2 Signature Sponges & Fillings',
    priceUgx: 240000,
    servings: '20–25 slices',
    badge: 'Made to Order',
    image: '/images/hero-poster.jpg',
    description:
      'Tailor-made theme cake crafted to your exact colors, monogram, or milestone story with custom fondant or buttercream art.',
  },
  {
    id: 'golden-anniversary-crown',
    name: 'Golden Jubilee Custom Cake',
    category: 'Custom',
    flavor: 'Salted Caramel, Vanilla Bean & Praline',
    priceUgx: 210000,
    servings: '18–22 slices',
    image: '/images/cake-golden-vanilla.jpg',
    description:
      'Personalized milestone cake featuring custom gold-dipped toppers, hand-lettered plaques, and rich caramel layers.',
  },
  {
    id: 'executive-midnight-monogram',
    name: 'Executive Midnight Monogram',
    category: 'Custom',
    flavor: '70% Dark Chocolate, Espresso & Raspberry',
    priceUgx: 195000,
    servings: '16–20 slices',
    image: '/images/cake-midnight-ganache.jpg',
    description:
      'Sleek matte-ganache bespoke cake designed for corporate galas, graduations, and luxury surprise celebrations.',
  },
];
