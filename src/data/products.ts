import { Product, Testimonial, OrderRecord, PolicyKey } from '../types/store';

export const PRODUCTS: Product[] = [
  {
    id: 'oil-mustard',
    slug: 'kachi-ghani-mustard-oil',
    name: 'Mustard Oil',
    botanicalName: 'Brassica juncea',
    category: 'Traditional Robust',
    visualType: 'mustard',
    origin: 'Alwar, Rajasthan',
    extractionMethod: 'Single-Press Wooden Kolhu (< 38°C)',
    smokePoint: '250°C (480°F)',
    aromaNotes: 'Bold, pungent warmth with toasted spice finish',
    shortDescription:
      'Cold-pressed from heritage black and yellow mustard seeds for rich aroma and natural antioxidants.',
    fullDescription:
      'Pressed slowly in traditional teakwood ghani mills from sun-cured Alwar mustard seeds, our Kachi Ghani Mustard Oil retains its signature pungency, natural allyl isothiocyanate, and vibrant golden-amber clarity without bleaching or solvent extraction.',
    highlights: [
      'Unrefined first cold-press under 38°C',
      'Rich in Omega-3 & natural Vitamin E',
      'Zero hexane, argemone, or synthetic preservatives',
    ],
    sizes: {
      '500ml': { price: 240, compareAt: 275, sku: 'SGF-MUS-500', weightLabel: '500 ml Glass Bottle' },
      '1L': { price: 450, compareAt: 510, sku: 'SGF-MUS-1000', weightLabel: '1 Litre Glass Bottle' },
      '5L': { price: 2050, compareAt: 2350, sku: 'SGF-MUS-5000', weightLabel: '5 Litre Food-Grade Tin' },
    },
    rating: 4.9,
    reviewCount: 184,
    availabilityNote: 'Fresh Harvest Batch',
    colors: {
      liquidTop: '#E4AE3A',
      liquidBottom: '#B87B1E',
      labelTint: '#F8F3E8',
      accent: '#183D2B',
    },
  },
  {
    id: 'oil-groundnut',
    slug: 'wood-pressed-groundnut-oil',
    name: 'Groundnut Oil',
    botanicalName: 'Arachis hypogaea',
    category: 'Everyday Culinary',
    visualType: 'groundnut',
    origin: 'Saurashtra, Gujarat',
    extractionMethod: 'Slow Wood-Press Extraction',
    smokePoint: '232°C (450°F)',
    aromaNotes: 'Velvety roasted peanut warmth, clean palate',
    shortDescription:
      'Pure, unrefined peanut oil with a delicate nutty sweetness and high smoke point for daily cooking.',
    fullDescription:
      'Crafted from hand-sorted bold Saurashtra groundnuts dried naturally under open sun, this wood-pressed oil delivers balanced monounsaturated fats and a crisp, lingering nuttiness ideal for sautéing, roasting, and traditional tempering.',
    highlights: [
      'Heart-healthy monounsaturated fatty acids',
      'Naturally sediment-filtered through muslin cloth',
      'High thermal stability for everyday cooking',
    ],
    sizes: {
      '500ml': { price: 260, compareAt: 295, sku: 'SGF-GNT-500', weightLabel: '500 ml Glass Bottle' },
      '1L': { price: 490, compareAt: 550, sku: 'SGF-GNT-1000', weightLabel: '1 Litre Glass Bottle' },
      '5L': { price: 2250, compareAt: 2550, sku: 'SGF-GNT-5000', weightLabel: '5 Litre Food-Grade Tin' },
    },
    rating: 4.9,
    reviewCount: 152,
    availabilityNote: 'In Stock',
    colors: {
      liquidTop: '#ECC559',
      liquidBottom: '#C9922B',
      labelTint: '#F8F3E8',
      accent: '#795438',
    },
  },
  {
    id: 'oil-sesame',
    slug: 'heritage-sesame-oil',
    name: 'Sesame Oil',
    botanicalName: 'Sesamum indicum',
    category: 'Traditional Robust',
    visualType: 'sesame',
    origin: 'Erode, Tamil Nadu',
    extractionMethod: 'Cold Stone & Wood Press',
    smokePoint: '210°C (410°F)',
    aromaNotes: 'Warm earthy sesame with delicate nutty depth',
    shortDescription:
      'Golden cold-pressed sesame oil prized for culinary richness and restorative Ayurvedic wellness.',
    fullDescription:
      'Extracted from unhulled heritage sesame seeds blended with a touch of traditional palm jaggery during slow pressing, our Sesame Oil preserves sesamol and sesamin antioxidants—equally suited for aromatic dressings, slow cooking, and daily Abhyanga care.',
    highlights: [
      'Unhulled whole-seed pressing preserves lignans',
      'Dual-grade purity for kitchen & wellness rituals',
      'Naturally resistant to oxidation',
    ],
    sizes: {
      '500ml': { price: 320, compareAt: 365, sku: 'SGF-SES-500', weightLabel: '500 ml Glass Bottle' },
      '1L': { price: 590, compareAt: 660, sku: 'SGF-SES-1000', weightLabel: '1 Litre Glass Bottle' },
      '5L': { price: 2750, compareAt: 3100, sku: 'SGF-SES-5000', weightLabel: '5 Litre Food-Grade Tin' },
    },
    rating: 4.8,
    reviewCount: 129,
    availabilityNote: 'Small Batch Reserve',
    colors: {
      liquidTop: '#DFA13E',
      liquidBottom: '#A66A24',
      labelTint: '#F8F3E8',
      accent: '#795438',
    },
  },
  {
    id: 'oil-coconut',
    slug: 'virgin-coconut-oil',
    name: 'Coconut Oil',
    botanicalName: 'Cocos nucifera',
    category: 'Wellness & Care',
    visualType: 'coconut',
    origin: 'Pollachi & Malabar Coast',
    extractionMethod: 'Centrifugal Cold Extraction',
    smokePoint: '177°C (350°F)',
    aromaNotes: 'Crisp fresh-cracked coconut, whisper-light finish',
    shortDescription:
      'Crystal-clear virgin coconut oil pressed from fresh coastal coconut meat within hours of harvest.',
    fullDescription:
      'Made from fresh, raw coconut kernel rather than dried copra, our Virgin Coconut Oil retains rich lauric acid and a clean, sweet tropical aroma. Ideal for wholesome baking, raw nutrition, oil pulling, and natural skin & hair nourishment.',
    highlights: [
      'Extracted from fresh raw coconut milk—never copra',
      'High natural lauric acid & MCT content',
      'Solidifies naturally below 24°C as proof of purity',
    ],
    sizes: {
      '500ml': { price: 360, compareAt: 410, sku: 'SGF-COC-500', weightLabel: '500 ml Apothecary Jar' },
      '1L': { price: 680, compareAt: 760, sku: 'SGF-COC-1000', weightLabel: '1 Litre Glass Bottle' },
      '5L': { price: 3150, compareAt: 3550, sku: 'SGF-COC-5000', weightLabel: '5 Litre Food-Grade Tin' },
    },
    rating: 5.0,
    reviewCount: 214,
    availabilityNote: 'Best Seller',
    colors: {
      liquidTop: '#FAF8F0',
      liquidBottom: '#E9E2CE',
      labelTint: '#F8F3E8',
      accent: '#183D2B',
    },
  },
  {
    id: 'oil-sunflower',
    slug: 'pure-sunflower-oil',
    name: 'Sunflower Oil',
    botanicalName: 'Helianthus annuus',
    category: 'Everyday Culinary',
    visualType: 'sunflower',
    origin: 'Latur, Maharashtra',
    extractionMethod: 'Unrefined First Cold-Press',
    smokePoint: '225°C (437°F)',
    aromaNotes: 'Clean, feather-light floral seed note',
    shortDescription:
      'Luminous pale-gold cold-pressed sunflower oil naturally abundant in Vitamin E for light everyday meals.',
    fullDescription:
      'Gently cold-pressed from striped heirloom sunflower seeds without chemical deodorization or winterization, our Sunflower Oil offers a clean, unobtrusive flavour profile that lets delicate seasonal produce and baked goods shine.',
    highlights: [
      'High natural Vitamin E (alpha-tocopherol)',
      'Zero trans fats & chemical-free filtration',
      'Feather-light mouthfeel for salads, bakes & stir-fries',
    ],
    sizes: {
      '500ml': { price: 220, compareAt: 250, sku: 'SGF-SUN-500', weightLabel: '500 ml Glass Bottle' },
      '1L': { price: 410, compareAt: 465, sku: 'SGF-SUN-1000', weightLabel: '1 Litre Glass Bottle' },
      '5L': { price: 1890, compareAt: 2150, sku: 'SGF-SUN-5000', weightLabel: '5 Litre Food-Grade Tin' },
    },
    rating: 4.8,
    reviewCount: 97,
    availabilityNote: 'In Stock',
    colors: {
      liquidTop: '#F3DC80',
      liquidBottom: '#D8AF3F',
      labelTint: '#F8F3E8',
      accent: '#183D2B',
    },
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    name: 'Ananya Deshmukh',
    role: 'Culinary Educator',
    location: 'Pune',
    oilPurchased: 'Mustard Oil · 1L',
    rating: 5,
    quote:
      'Opening the Sagrahlay Mustard Oil bottle immediately took me back to my grandmother’s kitchen—warm, vibrant, and completely free of the harsh chemical sting found in commercial brands.',
  },
  {
    id: 'rev-2',
    name: 'Rohan Kulkarni',
    role: 'Head Chef, Earth & Grain',
    location: 'Bengaluru',
    oilPurchased: 'Groundnut Oil · 5L',
    rating: 5,
    quote:
      'After switching our restaurant prep to Sagrahlay’s wood-pressed Groundnut and Sunflower oils, our roasted vegetables have cleaner caramelization and noticeably lighter finish.',
  },
  {
    id: 'rev-3',
    name: 'Dr. Meera Iyer',
    role: 'Ayurvedic Physician',
    location: 'Kochi',
    oilPurchased: 'Sesame & Coconut Oil',
    rating: 5,
    quote:
      'Purity you can verify by aroma and texture alone. Both the unhulled Sesame Oil and fresh-pressed Virgin Coconut Oil meet clinical wellness standards for daily internal and topical use.',
  },
  {
    id: 'rev-4',
    name: 'Siddharth & Kavya Nair',
    role: 'Home Bakers & Parents',
    location: 'Mumbai',
    oilPurchased: 'Virgin Coconut Oil · 1L',
    rating: 5,
    quote:
      'The transparent glass packaging, harvest batch codes, and crisp natural coconut fragrance make Sagrahlay the only pantry oil brand we trust for our children’s meals.',
  },
];

export const SAMPLE_ORDERS: OrderRecord[] = [
  {
    id: 'SGF-2026-1042',
    customerEmail: 'guest@sagrahlay.org',
    items: [
      {
        productId: 'oil-mustard',
        name: 'Mustard Oil',
        visualType: 'mustard',
        size: '1L',
        quantity: 1,
        unitPrice: 450,
      },
      {
        productId: 'oil-coconut',
        name: 'Coconut Oil',
        visualType: 'coconut',
        size: '500ml',
        quantity: 1,
        unitPrice: 360,
      },
    ],
    subtotal: 810,
    shippingFee: 79,
    total: 889,
    paymentMethod: 'card',
    paymentSummary: 'Visa ending in 4242',
    shippingAddress: {
      fullName: 'Aarav Sharma',
      email: 'guest@sagrahlay.org',
      phone: '+91 98290 44120',
      street: '14 Heritage Banyan Lane, C-Scheme',
      city: 'Jaipur',
      postalCode: '302001',
      country: 'India',
    },
    stage: 'Out for Delivery',
    createdAt: '2026-12-06T09:30:00Z',
    estimatedDelivery: 'December 9, 2026',
    batchCode: 'BATCH-RJ-2612',
  },
];

export const POLICIES: Record<PolicyKey, { title: string; updated: string; sections: { heading: string; body: string }[] }> = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'December 2026',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'Sagrahlay Foundation collects only the personal details required to fulfill your oil orders, maintain your wishlist and order history, and send botanical harvest updates when you explicitly opt in to our newsletter.',
      },
      {
        heading: 'Data Stewardship & Security',
        body: 'We never sell or lease customer records to third-party brokers. Payment details entered during checkout are encrypted and processed strictly for order authorization.',
      },
      {
        heading: 'Your Rights',
        body: 'You may update your delivery preferences, unsubscribe from harvest dispatches, or request removal of your stored profile data at any time by writing to care@sagrahlay.org.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'December 2026',
    sections: [
      {
        heading: 'Natural Product Characteristics',
        body: 'Because Sagrahlay oils are cold-pressed without chemical bleaching or winterization, natural variations in hue, sediment, and solidification temperature (especially Coconut Oil below 24°C) are authentic hallmarks of unrefined purity.',
      },
      {
        heading: 'Orders & Pricing',
        body: 'All prices are listed transparently in Indian Rupees (₹) per bottle volume (500ml, 1L, 5L). Orders over ₹999 qualify automatically for complimentary insulated glass-safe shipping.',
      },
      {
        heading: 'Intellectual Property',
        body: 'All Sagrahlay Foundation botanical illustrations, batch certification formats, and editorial content remain the property of Sagrahlay Foundation.',
      },
    ],
  },
  refund: {
    title: 'Return & Refund Policy',
    updated: 'December 2026',
    sections: [
      {
        heading: 'Transit Breakage Guarantee',
        body: 'Every glass bottle is shipped in custom molded pulp cushioning. If any bottle arrives damaged or leaking, share a photograph within 48 hours of delivery for an immediate complimentary replacement or full refund.',
      },
      {
        heading: 'Unopened Returns',
        body: 'Sealed, unopened bottles may be returned within 14 days of delivery in their original protective packaging. Refunds are processed back to your original payment method within 5 business days.',
      },
      {
        heading: 'Purity Assurance',
        body: 'Each bottle carries a traceable harvest batch code. If you ever have a concern regarding aroma or freshness, our quality team will replace the batch immediately.',
      },
    ],
  },
};
