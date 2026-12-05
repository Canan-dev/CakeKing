export interface CakeItem {
  id: string;
  name: string;
  flavor: string;
  priceUgx: number;
  servings: string;
  badge?: string;
  image: string;
  description: string;
}

export const FEATURED_CAKES: CakeItem[] = [
  {
    id: 'royal-velvet-crown',
    name: 'Royal Red Velvet Crown',
    flavor: 'Cocoa Velvet & Whipped Cream Cheese',
    priceUgx: 145000,
    servings: '12–16 slices',
    badge: 'Bestseller',
    image: '/images/cake-velvet-crown.jpg',
    description:
      'Moist crimson cocoa sponge layered with velvety cream cheese frosting and finished with 24k edible gold leaf.',
  },
  {
    id: 'midnight-ganache',
    name: 'Midnight Belgian Ganache',
    flavor: '70% Dark Chocolate & Salted Espresso',
    priceUgx: 165000,
    servings: '14–18 slices',
    badge: 'Signature',
    image: '/images/cake-midnight-ganache.jpg',
    description:
      'Decadent triple-layer dark chocolate sponge glazed in silky Belgian ganache with hand-shaved curls and gold dust.',
  },
  {
    id: 'golden-caramel-vanilla',
    name: 'Golden Vanilla & Caramel',
    flavor: 'Madagascar Vanilla Bean & Salted Caramel',
    priceUgx: 135000,
    servings: '10–14 slices',
    image: '/images/cake-golden-vanilla.jpg',
    description:
      'Fragrant vanilla bean sponge soaked in warm caramel reduction and crowned with spun sugar and gold flakes.',
  },
  {
    id: 'berry-mascarpone-royale',
    name: 'Berry Mascarpone Royale',
    flavor: 'Fresh Strawberry & Mascarpone Chantilly',
    priceUgx: 155000,
    servings: '12–16 slices',
    badge: 'Seasonal',
    image: '/images/cake-berry-royale.jpg',
    description:
      'Light sponge layered with whipped mascarpone cream and ripe berries for an airy, celebration-ready finish.',
  },
  {
    id: 'espresso-hazelnut-truffle',
    name: 'Espresso Hazelnut Truffle',
    flavor: 'Roasted Hazelnut Praline & Mocha',
    priceUgx: 170000,
    servings: '14–18 slices',
    image: '/images/cake-espresso-truffle.jpg',
    description:
      'Rich mocha sponge paired with crunchy hazelnut praline buttercream and roasted whole hazelnuts.',
  },
  {
    id: 'honey-lemon-blossom',
    name: 'Honey Lemon Blossom',
    flavor: 'Wildflower Honey, Lemon Curd & White Chocolate',
    priceUgx: 130000,
    servings: '10–14 slices',
    image: '/images/cake-lemon-blossom.svg',
    description:
      'Bright citrus sponge filled with tangy house-made lemon curd and silky white chocolate honey buttercream.',
  },
];
