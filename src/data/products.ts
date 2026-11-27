import { Product } from '../types';

// Dedicated exclusive 2 pieces for Home's "The Latest Edit"
export const HOME_LATEST_EDIT: Product[] = [
  {
    id: 'home-edit-01',
    name: 'The Rose Splendor Draped Satin Gown',
    sku: 'ZL-HED-001',
    category: 'DRESSES',
    subCategory: 'CLOTHING',
    price: 215000,
    priceFormatted: '₦215,000',
    image: '/images/products/home_edit_rose_gown.jpg',
    description: 'An ethereal off-the-shoulder couture evening gown tailored from luminous dusty-rose duchess satin. Features architectural waist drapery cinched by a sparkling crystal star brooch and a side split designed for royal appearances.',
    fabricDetails: '100% Duchess Silk Satin, Swarovski-Grade Crystal Star Brooch',
    stylingNotes: 'Pair with the crystal stiletto heels and diamond earrings for black-tie galas.',
    sizes: ['UK 8 / S', 'UK 10 / M', 'UK 12 / L', 'UK 14 / XL'],
    colors: [
      { name: 'Dusty Rose', hex: '#D4A5A5' },
      { name: 'Warm Ivory', hex: '#F8EDE6' }
    ],
    isNewArrival: true,
    isBestseller: true,
    inStock: true
  },
  {
    id: 'home-edit-02',
    name: 'The Cerulean Floral Silk Scarf Satchel',
    sku: 'ZL-HED-002',
    category: 'HANDBAGS',
    subCategory: 'HANDBAGS',
    price: 165000,
    priceFormatted: '₦165,000',
    image: '/images/products/home_edit_blue_bag.jpg',
    description: 'A masterpiece in artisanal leathercraft. Sculpted from steel-blue smooth calfskin leather, adorned with a hand-tied floral silk twill foulard bow and an encrusted pearl & crystal vertical clasp.',
    fabricDetails: 'Full-Grain Box Calf Leather, 100% Silk Twill Scarf, Natural Pearl & Crystal Hardware',
    stylingNotes: 'Can be carried by the structured top handle or worn cross-body with the detachable strap.',
    sizes: ['One Size (28cm x 20cm x 11cm)'],
    colors: [
      { name: 'Cerulean Blue', hex: '#5B7C99' },
      { name: 'Champagne Gold', hex: '#C58D50' }
    ],
    isNewArrival: true,
    isBestseller: true,
    inStock: true
  }
];

// All Gallery Products (100% unique photos, with midnight black heels and Royale suit removed)
export const PRODUCTS: Product[] = [
  // 1. DRESSES
  {
    id: 'zl-dr-01',
    name: 'The Empress Velvet Couturière Gown',
    sku: 'ZL-DRV-001',
    category: 'DRESSES',
    subCategory: 'CLOTHING',
    price: 195000,
    priceFormatted: '₦195,000',
    image: '/images/products/dress_velvet_burgundy.jpg',
    description: 'An architectural evening gown sculpted from Italian silk velvet in our signature deep burgundy. Features an asymmetric draped neckline, structured corset boning, and an ethereal trailing hemline designed for grand galas and high-profile celebrations.',
    fabricDetails: '100% Italian Silk-Rayon Velvet, Silk Charmeuse Lining',
    stylingNotes: 'Pair with The Duchess Burgundy Patent Pumps and Soleil Hammered Gold Drop Earrings for an arresting monochrome look.',
    sizes: ['UK 8 / S', 'UK 10 / M', 'UK 12 / L', 'UK 14 / XL'],
    colors: [
      { name: 'Deep Burgundy', hex: '#64151D' },
      { name: 'Noir Black', hex: '#171414' }
    ],
    isNewArrival: true,
    isBestseller: true,
    inStock: true
  },
  {
    id: 'zl-dr-02',
    name: 'Aura Pleated Chiffon Empire Gown',
    sku: 'ZL-DRA-002',
    category: 'DRESSES',
    subCategory: 'CLOTHING',
    price: 165000,
    priceFormatted: '₦165,000',
    image: '/images/products/dress_blush_chiffon.jpg',
    description: 'Delicate sunburst accordion pleating crafted in soft blush tone. Features a cinched waistline with champagne gold hardware and cascading fluted sleeve drapery that catches light effortlessly.',
    fabricDetails: '100% Lightweight Silk Georgette Chiffon',
    stylingNotes: 'Accentuate with delicate gold metallic strappy stilettos and a soft champagne clutch.',
    sizes: ['UK 8 / S', 'UK 10 / M', 'UK 12 / L'],
    colors: [
      { name: 'Blush Pink', hex: '#E9C9C9' },
      { name: 'Warm Ivory', hex: '#F8EDE6' }
    ],
    isNewArrival: false,
    isBestseller: true,
    inStock: true
  },
  {
    id: 'zl-dr-03',
    name: 'Noir Silhouette Column Evening Dress',
    sku: 'ZL-DRN-003',
    category: 'DRESSES',
    subCategory: 'CLOTHING',
    price: 180000,
    priceFormatted: '₦180,000',
    image: '/images/products/dress_noir_slit.jpg',
    description: 'A striking statement in modern minimalism. Masterfully tailored black crepe column silhouette with a side slit and subtle gold hardware at the hip.',
    fabricDetails: 'Double-woven Wool Crepe with Satin Interior',
    stylingNotes: 'Wear with slicked-back hair, statement gold cuffs, and stiletto slingbacks.',
    sizes: ['UK 8 / S', 'UK 10 / M', 'UK 12 / L', 'UK 14 / XL', 'UK 16 / XXL'],
    colors: [
      { name: 'Rich Black', hex: '#171414' }
    ],
    isNewArrival: false,
    isBestseller: false,
    inStock: true
  },
  {
    id: 'zl-dr-04',
    name: "L'Or Bias-Cut Satin Slip Gown",
    sku: 'ZL-DRS-004',
    category: 'DRESSES',
    subCategory: 'CLOTHING',
    price: 145000,
    priceFormatted: '₦145,000',
    image: '/images/products/dress_ivory_slip.jpg',
    description: 'Fluid, sensuous, and timeless. Cut on the bias to drape effortlessly over feminine curves in luminous warm ivory satin with cowl-back detailing.',
    fabricDetails: 'Heavyweight Mulberry Silk Satin (22 Momme)',
    stylingNotes: 'Layer under a tailored burgundy blazer or wear solo for an evening soirée.',
    sizes: ['UK 8 / S', 'UK 10 / M', 'UK 12 / L'],
    colors: [
      { name: 'Warm Ivory', hex: '#F8EDE6' },
      { name: 'Champagne Gold', hex: '#B99462' }
    ],
    isNewArrival: false,
    isBestseller: true,
    inStock: true
  },

  // 2. TOPS
  {
    id: 'zl-tp-01',
    name: 'Sovereign Draped Silk Cowl Blouse',
    sku: 'ZL-TP-001',
    category: 'TOPS',
    subCategory: 'CLOTHING',
    price: 78000,
    priceFormatted: '₦78,000',
    image: '/images/products/top_silk_draped.jpg',
    description: 'An epitome of refined feminine ease. Features a gently cascading cowl neckline, sculpted French cuffs with embossed monogram buttons, and seamless rear zip closure.',
    fabricDetails: '100% Silk Crepe de Chine',
    stylingNotes: 'Tuck into high-waisted tailored trousers or a structured pencil skirt for instant executive poise.',
    sizes: ['UK 8 / S', 'UK 10 / M', 'UK 12 / L', 'UK 14 / XL'],
    colors: [
      { name: 'Warm Ivory', hex: '#F8EDE6' },
      { name: 'Deep Burgundy', hex: '#64151D' }
    ],
    isNewArrival: true,
    isBestseller: true,
    inStock: true
  },
  {
    id: 'zl-tp-02',
    name: 'Celeste Sculpted Peplum Corset Top',
    sku: 'ZL-TP-002',
    category: 'TOPS',
    subCategory: 'CLOTHING',
    price: 88000,
    priceFormatted: '₦88,000',
    image: '/images/products/top_corset_gold.jpg',
    description: 'Engineered corset construction that gently enhances the silhouette, finished with a subtle flared peplum and gold metallic threaded accents.',
    fabricDetails: 'Brocade Jacquard with Cotton Twill Structure',
    stylingNotes: 'Pair with slim cigarette trousers and pointed patent pumps.',
    sizes: ['UK 8 / S', 'UK 10 / M', 'UK 12 / L'],
    colors: [
      { name: 'Champagne Gold', hex: '#B99462' },
      { name: 'Noir Black', hex: '#171414' }
    ],
    isNewArrival: false,
    isBestseller: false,
    inStock: true
  },
  {
    id: 'zl-tp-03',
    name: 'Aria Organza Statement Bow Blouse',
    sku: 'ZL-TP-003',
    category: 'TOPS',
    subCategory: 'CLOTHING',
    price: 72000,
    priceFormatted: '₦72,000',
    image: '/images/products/top_organza_bow.jpg',
    description: 'Romantic sheer silk organza blouse featuring an oversized necktie bow that can be tied front or draped over the shoulder for high-fashion drama.',
    fabricDetails: '100% Silk Organza with included Silk Camisole',
    stylingNotes: 'Balance the volume with tailored wide-leg trousers.',
    sizes: ['UK 8 / S', 'UK 10 / M', 'UK 12 / L', 'UK 14 / XL'],
    colors: [
      { name: 'Blush Pink', hex: '#E9C9C9' },
      { name: 'Warm Ivory', hex: '#F8EDE6' }
    ],
    isNewArrival: false,
    isBestseller: true,
    inStock: true
  },

  // 3. TWO-PIECE SETS (The Royale Suit removed per user instructions)
  {
    id: 'zl-tp-set-02',
    name: 'Palais Linen Vest & Wide-Leg Trouser Set',
    sku: 'ZL-SET-002',
    category: 'TWO-PIECE SETS',
    subCategory: 'CLOTHING',
    price: 175000,
    priceFormatted: '₦175,000',
    image: '/images/products/twopiece_ivory_vest.jpg',
    description: 'Effortless continental resort sophistication. Includes a tailored halter vest with tortoiseshell buttons and coordinating pleated high-waisted palazzo trousers.',
    fabricDetails: 'Irish Heavyweight Washed Linen Blend',
    stylingNotes: 'Style with chunky gold bracelets and leather slides for brunch or resort travel.',
    sizes: ['UK 8 / S', 'UK 10 / M', 'UK 12 / L'],
    colors: [
      { name: 'Warm Ivory', hex: '#F8EDE6' },
      { name: 'Camel Tan', hex: '#B99462' }
    ],
    isNewArrival: false,
    isBestseller: false,
    inStock: true
  },
  {
    id: 'zl-tp-set-03',
    name: 'Monochrome Bouclé Tweed Jacket & Skirt Co-ord',
    sku: 'ZL-SET-003',
    category: 'TWO-PIECE SETS',
    subCategory: 'CLOTHING',
    price: 215000,
    priceFormatted: '₦215,000',
    image: '/images/products/twopiece_tweed_coord.jpg',
    description: 'Heritage Parisian tailoring meets contemporary Nigerian chic. Features a cropped collarless bouclé jacket with fringed trims and an A-line mini skirt with gold filigree buttons.',
    fabricDetails: 'Custom Cotton-Wool Bouclé Tweed with Gilded Thread',
    stylingNotes: 'Complete the ensemble with pearl earrings and patent slingbacks.',
    sizes: ['UK 8 / S', 'UK 10 / M', 'UK 12 / L', 'UK 14 / XL'],
    colors: [
      { name: 'Ivory & Black Tweed', hex: '#171414' },
      { name: 'Blush Tweed', hex: '#E9C9C9' }
    ],
    isNewArrival: false,
    isBestseller: true,
    inStock: true
  },

  // 4. CORPORATE WEAR
  {
    id: 'zl-cp-01',
    name: 'Executive Camel Wool Double-Breasted Suit',
    sku: 'ZL-CRP-001',
    category: 'CORPORATE WEAR',
    subCategory: 'CLOTHING',
    price: 220000,
    priceFormatted: '₦220,000',
    image: '/images/products/corp_camel_wool.jpg',
    description: 'Command the boardroom with effortless grace. Sharp peak lapels, horn buttons, and tailored straight-leg trousers designed for modern women leaders.',
    fabricDetails: '100% Super 120s Virgin Wool Twill',
    stylingNotes: 'Layer over a crisp ivory silk shirt and carry our Cream Top Handle bag.',
    sizes: ['UK 8 / S', 'UK 10 / M', 'UK 12 / L', 'UK 14 / XL', 'UK 16 / XXL'],
    colors: [
      { name: 'Warm Camel', hex: '#B99462' },
      { name: 'Charcoal Grey', hex: '#242020' }
    ],
    isNewArrival: false,
    isBestseller: true,
    inStock: true
  },
  {
    id: 'zl-cp-02',
    name: 'Savile Midnight Navy Tailored Power Suit',
    sku: 'ZL-CRP-002',
    category: 'CORPORATE WEAR',
    subCategory: 'CLOTHING',
    price: 230000,
    priceFormatted: '₦230,000',
    image: '/images/products/corp_navy_suit.jpg',
    description: 'Impeccable bespoke craftsmanship with feminine contouring. Deep navy blue with a sharp waist taper and ankle-grazer trousers.',
    fabricDetails: 'Worsted Wool Crepe with Japanese Bemberg Lining',
    stylingNotes: 'Pairs exceptionally with pointed pumps and minimalist gold jewellery.',
    sizes: ['UK 8 / S', 'UK 10 / M', 'UK 12 / L', 'UK 14 / XL'],
    colors: [
      { name: 'Midnight Navy', hex: '#1D2A44' },
      { name: 'Noir Black', hex: '#171414' }
    ],
    isNewArrival: false,
    isBestseller: false,
    inStock: true
  },
  {
    id: 'zl-cp-03',
    name: 'Vanguard Charcoal Relaxed Tailored Ensemble',
    sku: 'ZL-CRP-003',
    category: 'CORPORATE WEAR',
    subCategory: 'CLOTHING',
    price: 210000,
    priceFormatted: '₦210,000',
    image: '/images/products/corp_charcoal_blazer.jpg',
    description: 'Modern relaxed silhouette that bridges corporate poise and contemporary styling. Features soft shoulders and fluid pleated wide trousers.',
    fabricDetails: 'Wool-Silk Lightweight Blend',
    stylingNotes: 'Style open with a high-neck ribbed knit or tucked silk camisole.',
    sizes: ['UK 8 / S', 'UK 10 / M', 'UK 12 / L', 'UK 14 / XL'],
    colors: [
      { name: 'Charcoal', hex: '#242020' }
    ],
    isNewArrival: false,
    isBestseller: false,
    inStock: true
  },

  // 5. HANDBAGS
  {
    id: 'zl-bg-01',
    name: 'The Vendôme Quilted Leather Flap Bag',
    sku: 'ZL-BAG-001',
    category: 'HANDBAGS',
    subCategory: 'HANDBAGS',
    price: 155000,
    priceFormatted: '₦155,000',
    image: '/images/products/bag_burgundy_quilted.jpg',
    description: 'Handcrafted from full-grain lambskin in deep burgundy with diamond quilt stitching and heavy 24k gold-plated brass chain strap.',
    fabricDetails: 'Genuine Lambskin Leather, Microfiber Suede Lining, Solid Brass Hardware',
    stylingNotes: 'Can be worn crossbody during the day or doubled on the shoulder for evening elegance.',
    sizes: ['One Size (26cm x 16cm x 8cm)'],
    colors: [
      { name: 'Deep Burgundy', hex: '#64151D' },
      { name: 'Rich Black', hex: '#171414' }
    ],
    isNewArrival: true,
    isBestseller: true,
    inStock: true
  },
  {
    id: 'zl-bg-02',
    name: 'Le Petit Structured Top Handle Satchel',
    sku: 'ZL-BAG-002',
    category: 'HANDBAGS',
    subCategory: 'HANDBAGS',
    price: 140000,
    priceFormatted: '₦140,000',
    image: '/images/products/bag_cream_top_handle.jpg',
    description: 'A timeless trapezoid silhouette in warm ivory calfskin. Features a sculpted top handle, discreet turn-lock clasp, and detachable shoulder strap.',
    fabricDetails: 'Smooth Box Calf Leather with Champagne Gold Clasp',
    stylingNotes: 'The ultimate lady-like companion for corporate presentations and upscale high tea.',
    sizes: ['One Size (28cm x 20cm x 10cm)'],
    colors: [
      { name: 'Warm Ivory', hex: '#F8EDE6' },
      { name: 'Cognac Tan', hex: '#B99462' }
    ],
    isNewArrival: false,
    isBestseller: true,
    inStock: true
  },
  {
    id: 'zl-bg-03',
    name: 'Sienna Saddle Shoulder Bag in Cognac',
    sku: 'ZL-BAG-003',
    category: 'HANDBAGS',
    subCategory: 'HANDBAGS',
    price: 125000,
    priceFormatted: '₦125,000',
    image: '/images/products/bag_cognac_leather.jpg',
    description: 'Equestrian-inspired curved flap silhouette in rich vegetable-tanned Italian leather with hand-burnished edges and brushed gold stirrup buckle.',
    fabricDetails: 'Vegetable-Tanned Italian Vachetta Leather',
    stylingNotes: 'Complements neutral linen two-piece sets and tailored blazer looks.',
    sizes: ['One Size (24cm x 18cm x 7cm)'],
    colors: [
      { name: 'Cognac', hex: '#8F6E40' },
      { name: 'Noir Black', hex: '#171414' }
    ],
    isNewArrival: false,
    isBestseller: false,
    inStock: true
  },
  {
    id: 'zl-bg-04',
    name: "L'Étoile Gilded Minaudière Evening Clutch",
    sku: 'ZL-BAG-004',
    category: 'HANDBAGS',
    subCategory: 'HANDBAGS',
    price: 110000,
    priceFormatted: '₦110,000',
    image: '/images/products/bag_gold_clutch.jpg',
    description: 'A jewel for the hand. Hardcase champagne gold metal box clutch featuring an architectural clasp and optional delicate drop-in serpentine chain.',
    fabricDetails: 'Electroplated Brushed Brass, Velvet Interior Lining',
    stylingNotes: 'Designed exclusively for gala gowns and bridal occasions.',
    sizes: ['One Size (19cm x 11cm x 5cm)'],
    colors: [
      { name: 'Champagne Gold', hex: '#B99462' }
    ],
    isNewArrival: false,
    isBestseller: false,
    inStock: true
  },

  // 6. SHOES (Midnight Satin Black Heels removed per user instructions)
  {
    id: 'zl-sh-01',
    name: 'The Duchess Burgundy Patent 100mm Pumps',
    sku: 'ZL-SH-001',
    category: 'SHOES',
    subCategory: 'SHOES',
    price: 95000,
    priceFormatted: '₦95,000',
    image: '/images/products/shoe_burgundy_pumps.jpg',
    description: 'Impeccable proportions and alluring arch design. Crafted in mirror-shine deep burgundy patent calfskin with a leg-lengthening pointed toe and 100mm stiletto heel.',
    fabricDetails: 'Patent Leather Upper, Cushioned Italian Kidskin Insole & Leather Sole',
    stylingNotes: 'The quintessential power heel. Elevated for red carpets, galas, and executive boardroom meetings.',
    sizes: ['EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    colors: [
      { name: 'Deep Burgundy', hex: '#64151D' },
      { name: 'Noir Black', hex: '#171414' }
    ],
    isNewArrival: false,
    isBestseller: true,
    inStock: true
  },
  {
    id: 'zl-sh-02',
    name: 'Aura Crystal Embellished Strappy Stilettos',
    sku: 'ZL-SH-002',
    category: 'SHOES',
    subCategory: 'SHOES',
    price: 115000,
    priceFormatted: '₦115,000',
    image: '/images/products/shoe_crystal_stilettos.jpg',
    description: 'Sensational champagne metallic leather sandal adorned with delicate hand-set faceted crystal rope straps that wrap sensuously around the ankle.',
    fabricDetails: 'Metallic Specchio Leather with Swarovski-grade Crystal Accents',
    stylingNotes: 'The show-stopping choice for evening gowns and cocktail dresses.',
    sizes: ['EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    colors: [
      { name: 'Champagne Gold', hex: '#B99462' }
    ],
    isNewArrival: false,
    isBestseller: true,
    inStock: true
  },
  {
    id: 'zl-sh-04',
    name: 'Blush Suede Pointed Mule Slides',
    sku: 'ZL-SH-004',
    category: 'SHOES',
    subCategory: 'SHOES',
    price: 82000,
    priceFormatted: '₦82,000',
    image: '/images/products/shoe_blush_mules.jpg',
    description: 'Velvety Italian suede mule with a modern sculpted 70mm flared heel. Easy slip-on design with deep padded insoles for all-day luxury comfort.',
    fabricDetails: 'Cashmere Goat Suede with Gold Heel Inlay',
    stylingNotes: 'Elevates relaxed luxury sets and pleated linen dresses effortlessly.',
    sizes: ['EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    colors: [
      { name: 'Blush Pink', hex: '#E9C9C9' },
      { name: 'Warm Ivory', hex: '#F8EDE6' }
    ],
    isNewArrival: false,
    isBestseller: false,
    inStock: true
  },

  // 7. ACCESSORIES
  {
    id: 'zl-ac-01',
    name: 'Imperial Silk Twill 90cm Square Scarf',
    sku: 'ZL-ACC-001',
    category: 'ACCESSORIES',
    subCategory: 'ACCESSORIES',
    price: 45000,
    priceFormatted: '₦45,000',
    image: '/images/products/acc_silk_scarf.jpg',
    description: 'Hand-rolled silk twill scarf showcasing an original Zinat Luxe heraldic motif in burgundy, champagne gold, and ivory tones.',
    fabricDetails: '100% Heavy Silk Twill (18 Momme), Hand-Rolled Edges',
    stylingNotes: 'Tie around the neck, wrap around your handbag handle, or style as an elegant hair foulard.',
    sizes: ['One Size (90cm x 90cm)'],
    colors: [
      { name: 'Burgundy & Gold', hex: '#64151D' }
    ],
    isNewArrival: false,
    isBestseller: true,
    inStock: true
  },
  {
    id: 'zl-ac-02',
    name: 'Soleil Sculpted Hammered Gold Statement Earrings',
    sku: 'ZL-ACC-002',
    category: 'ACCESSORIES',
    subCategory: 'ACCESSORIES',
    price: 38000,
    priceFormatted: '₦38,000',
    image: '/images/products/acc_gold_earrings.jpg',
    description: 'Organic molten metal design with hand-hammered texture that catches ambient candlelight. Lightweight hollow-core construction with hypoallergenic titanium posts.',
    fabricDetails: '24k Champagne Gold Plated Brass, Titanium Earring Posts',
    stylingNotes: 'Wear with an updo hairstyle and bare collarbones to maximize visual impact.',
    sizes: ['One Size (6.5cm length)'],
    colors: [
      { name: 'Champagne Gold', hex: '#B99462' }
    ],
    isNewArrival: false,
    isBestseller: true,
    inStock: true
  },
  {
    id: 'zl-ac-03',
    name: 'The Riviera Beveled Cat-Eye Sunglasses',
    sku: 'ZL-ACC-003',
    category: 'ACCESSORIES',
    subCategory: 'ACCESSORIES',
    price: 52000,
    priceFormatted: '₦52,000',
    image: '/images/products/acc_cateye_sunglasses.jpg',
    description: 'Chic oversized cat-eye silhouette sculpted from Italian Mazzucchelli acetate with subtle gold logo plaque at the temples and 100% UV400 gradient lenses.',
    fabricDetails: 'Handcrafted Bio-Acetate with 5-Barrel Gold Hinges',
    stylingNotes: 'The indispensable finishing touch for glamorous resort travels and sunny city afternoons.',
    sizes: ['One Size'],
    colors: [
      { name: 'Tortoiseshell / Gold', hex: '#8F6E40' },
      { name: 'Noir Black', hex: '#171414' }
    ],
    isNewArrival: false,
    isBestseller: false,
    inStock: true
  },
  {
    id: 'zl-ac-04',
    name: 'Aethelgard Baroque Pearl & Hammered Choker',
    sku: 'ZL-ACC-004',
    category: 'ACCESSORIES',
    subCategory: 'ACCESSORIES',
    price: 58000,
    priceFormatted: '₦58,000',
    image: '/images/products/acc_pearl_choker.jpg',
    description: 'Individually selected freshwater baroque pearls alternating with organic textured 24k gold-plated beads, completed with a branded toggle clasp.',
    fabricDetails: 'Natural Cultured Baroque Pearls, 24k Gold Electroplate',
    stylingNotes: 'Lends instant editorial grace to an open-collar shirt or sweetheart gown.',
    sizes: ['Adjustable (38cm - 43cm)'],
    colors: [
      { name: 'Lustrous Pearl & Gold', hex: '#F8EDE6' }
    ],
    isNewArrival: false,
    isBestseller: true,
    inStock: true
  }
];
