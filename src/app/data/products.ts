export interface Product {
  id: string;
  name: string;
  brand: string;
  price: string;
  category: string;
  color: string;
  images: string[];
  sizes: string[];
  description: string;
  details: {
    materials: string;
    care: string;
    fit: string;
  };
  averageRating: number;
  totalReviews: number;
}

export const productsData: Product[] = [
  {
    id: '1',
    name: 'Cashmere Blend Overcoat',
    brand: 'AURA STUDIO',
    price: '$850',
    category: 'Coats & Jackets',
    color: 'Camel',
    images: [
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920&auto=format&fit=crop'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'An exquisitely tailored overcoat crafted from a premium cashmere and wool blend. Designed for a slightly oversized fit, it features structural shoulders, a sharp lapel, and a minimalist silhouette that drapes elegantly over any ensemble. The ultimate cold-weather investment piece.',
    details: {
      materials: '70% Wool, 30% Cashmere. Lining: 100% Cupro.',
      care: 'Dry clean only. Do not tumble dry. Cool iron if needed.',
      fit: 'Oversized fit. We recommend taking your usual size for the intended look, or sizing down for a more tailored silhouette.'
    },
    averageRating: 4.8,
    totalReviews: 24,
  },
  {
    id: '2',
    name: 'Silk Slip Dress',
    brand: 'AURA STUDIO',
    price: '$320',
    category: 'Dresses',
    color: 'Ivory',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1983&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566206091558-f626833f2f81?q=80&w=1974&auto=format&fit=crop'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    description: 'A masterclass in minimal elegance. This fluid slip dress is cut on the bias from pure heavy-weight silk satin, allowing it to drape beautifully over the body. Features a soft square neckline, delicate spaghetti straps, and a sweeping maxi length.',
    details: {
      materials: '100% Mulberry Silk.',
      care: 'Dry clean only. Avoid contact with rough surfaces to prevent snagging.',
      fit: 'True to size. Bias cut allows for natural give across the bust and hips.'
    },
    averageRating: 4.9,
    totalReviews: 42,
  },
  {
    id: '3',
    name: 'Structured Leather Tote',
    brand: 'AURA STUDIO',
    price: '$550',
    category: 'Accessories',
    color: 'Black',
    images: [
      'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=1964&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1906&auto=format&fit=crop'
    ],
    sizes: ['ONE SIZE'],
    description: 'An architectural marvel designed for the modern professional. Crafted by artisans from smooth Italian calf leather, this tote features sharp, geometric lines, subtle silver-tone hardware, and a spacious suede-lined interior perfect for your laptop and daily essentials.',
    details: {
      materials: '100% Calf Leather. Lining: 100% Suede.',
      care: 'Wipe clean with a soft, dry cloth. Store in the provided dust bag away from direct sunlight.',
      fit: 'Dimensions: W: 42cm, H: 30cm, D: 16cm. Handle drop: 22cm.'
    },
    averageRating: 4.7,
    totalReviews: 18,
  },
  {
    id: '4',
    name: 'Merino Wool Turtleneck',
    brand: 'AURA STUDIO',
    price: '$185',
    category: 'Knitwear',
    color: 'Navy',
    images: [
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1972&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=2070&auto=format&fit=crop'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'The foundational piece every winter wardrobe requires. Spun from ultra-fine merino wool, this lightweight yet incredibly warm turtleneck is designed to be worn alone or layered seamlessly beneath blazers and coats.',
    details: {
      materials: '100% Extra-Fine Merino Wool.',
      care: 'Hand wash cold with wool detergent. Dry flat out of direct sunlight. Do not wring.',
      fit: 'Slim, body-skimming fit. Size up if you prefer a looser silhouette.'
    },
    averageRating: 4.6,
    totalReviews: 56,
  },
  {
    id: '5',
    name: 'Wide-Leg Tailored Trousers',
    brand: 'AURA STUDIO',
    price: '$240',
    category: 'Trousers',
    color: 'Charcoal',
    images: [
      'https://images.unsplash.com/photo-1509631179647-0c37cb1100f6?q=80&w=1976&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1582533561751-2491b6bbdb6b?q=80&w=1974&auto=format&fit=crop'
    ],
    sizes: ['34', '36', '38', '40', '42'],
    description: 'Exuding masculine tailoring codes tailored for the female form. These high-waisted trousers are cut from luxurious virgin wool, featuring sharp front pleats and a dramatic wide-leg profile that visually elongates the legs.',
    details: {
      materials: '100% Virgin Wool. Half-lining: 100% Viscose.',
      care: 'Dry clean only. Iron on low heat.',
      fit: 'High-rise, wide leg. True to size at the waist. Extra length added for tailoring or wearing with heels.'
    },
    averageRating: 4.9,
    totalReviews: 31,
  },
  {
    id: '6',
    name: 'Oversized Poplin Shirt',
    brand: 'AURA STUDIO',
    price: '$140',
    category: 'Shirts',
    color: 'White',
    images: [
      'https://images.unsplash.com/photo-1604695573706-53170668f6a6?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=2021&auto=format&fit=crop'
    ],
    sizes: ['XS/S', 'M/L'],
    description: 'A crisp, optic white poplin shirt redefined. We exaggerated the proportions to create a piece that feels both borrowed-from-the-boys and incredibly chic. Features a pointed collar, dropped shoulders, and a beautifully curved high-low hem.',
    details: {
      materials: '100% Organic Cotton.',
      care: 'Machine wash cold with like colors. Line dry. Warm iron while slightly damp for best results.',
      fit: 'Intentionally oversized fit. We recommend your usual size for the desired relaxed look.'
    },
    averageRating: 4.5,
    totalReviews: 89,
  },
  {
    id: '7',
    name: 'Pleated Midi Skirt',
    brand: 'AURA STUDIO',
    price: '$225',
    category: 'Skirts',
    color: 'Beige',
    images: [
      'https://images.unsplash.com/photo-1583496661160-c588c443c982?q=80&w=1976&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?q=80&w=2057&auto=format&fit=crop'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    description: 'Movement captured in fabric. This midi skirt features sharp, sunburst pleats that hold their shape perfectly while swishing dramatically with every step. Sits comfortably at the natural waist with an invisible side zip.',
    details: {
      materials: '100% Recycled Polyester (for pleat retention).',
      care: 'Dry clean only to maintain pleat structure.',
      fit: 'True to size. Sits at the high waist. Midi length.'
    },
    averageRating: 4.8,
    totalReviews: 14,
  },
  {
    id: '8',
    name: 'Leather Block Heel Boots',
    brand: 'AURA STUDIO',
    price: '$420',
    category: 'Shoes',
    color: 'Black',
    images: [
      'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=2000&auto=format&fit=crop'
    ],
    sizes: ['36', '37', '38', '39', '40', '41'],
    description: 'The definitive everyday boot. Crafted in Italy from buttery soft nappa leather, featuring a flattering almond toe, a sleek profile, and a highly wearable architectural block heel that offers comfort from morning to midnight.',
    details: {
      materials: 'Upper: 100% Nappa Leather. Lining: 100% Leather. Sole: Leather with rubber injection.',
      care: 'Protect with leather conditioner. Avoid exposure to heavy rain.',
      fit: 'True to size. Heel height: 65mm. Side zip closure.'
    },
    averageRating: 4.9,
    totalReviews: 27,
  }
];

export const getProductById = (id: string) => {
  return productsData.find(product => product.id === id);
};
