import { Product, LookbookItem } from '../types';

export const PRODUCTS: Product[] = [
  // --- WOMEN (Sequences 1 - 11) ---
  {
    id: 'women-emerald-embroidered-suit',
    sequence: 1,
    name: "DHR Emerald Geometric Embroidered Suit",
    category: 'women',
    price: 480,
    description: 'An exquisite emerald green luxury pret suit featuring intricate geometric and block-print motifs on pure lawn silk, paired with tailored cigarette trousers and a sweeping matching dupatta with silver embroidered borders.',
    details: [
      'Pure Emerald Lawn Silk Kameez with artisanal embroidery',
      'Tailored straight cigarette trousers in deep green',
      'Matching long dupatta with geometric diagonal stripes & silver borders',
      'Intricate neckline and sleeve motif finish',
      'Dry clean only'
    ],
    fabric: '100% Pure Lawn Silk & Organza Dupatta',
    fit: 'Tailored Traditional Pret Fit',
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Emerald Green', hex: '#004B23' },
      { name: 'Pine Forest', hex: '#1B4332' }
    ],
    isNew: true,
    isBestSeller: true,
    rating: 5.0,
    has3DModel: true
  },
  {
    id: 'women-cream-mocha-floral-suit',
    sequence: 2,
    name: "DHR Cream & Mocha Chevron Silk Suit",
    category: 'women',
    price: 520,
    description: 'A sophisticated ivory cream pret ensemble adorned with dark floral botanical prints, intricate embroidered neckline placket, beige straight trousers, and a luxury silk dupatta featuring bold mocha and gold chevron patterns.',
    details: [
      'Fine Cream Cotton-Lawn Tunic with dark floral motifs',
      'Detailed embroidered neck placket and cuff trims',
      'Straight beige cotton trousers',
      'Pure Silk Dupatta with mocha brown and gold chevron print',
      'Dry clean only'
    ],
    fabric: '100% Fine Cotton Lawn & Pure Silk Dupatta',
    fit: 'Classic Straight Fit',
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Ivory Mocha', hex: '#EBE3D5' },
      { name: 'Sand Cream', hex: '#F3EEEA' }
    ],
    isNew: true,
    isBestSeller: true,
    rating: 4.9,
    has3DModel: false
  },
  {
    id: 'women-sage-dusty-rose-suit',
    sequence: 3,
    name: "DHR Muted Sage & Dusty Rose Suit",
    category: 'women',
    price: 550,
    description: 'A graceful three-piece luxury ensemble in muted pale sage green, embroidered with delicate dusty rose floral threadwork across the tunic. Paired with tailored pale sage trousers and a sheer chiffon dupatta with embroidered borders.',
    details: [
      'Muted Sage Green Tunic with subtle rose floral embroidery',
      'Tailored straight trousers in matching pale sage',
      'Lightweight sheer chiffon/organza dupatta with dusty rose embroidered border',
      'Soft silk-lined inner finish',
      'Dry clean only'
    ],
    fabric: '100% Fine Lawn Silk & Sheer Organza',
    fit: 'Relaxed Elegant Fit',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=85'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Muted Sage', hex: '#9CAF88' },
      { name: 'Dusty Rose Accent', hex: '#D8A7B1' }
    ],
    isNew: true,
    isBestSeller: true,
    rating: 4.9,
    has3DModel: false
  },
  {
    id: 'women-pearl-grey-lace-suit',
    sequence: 4,
    name: "DHR Pearl Grey Lace-Trimmed Lawn Suit",
    category: 'women',
    price: 460,
    description: 'A refined pearl grey pret suit with delicate floral print and scalloped lace trim detailing along the sleeves and kameez hem. Accompanied by ivory cotton trousers and a light grey printed dupatta.',
    details: [
      'Pearl grey fine lawn tunic with floral motifs and scalloped lace hem',
      'Ivory straight cotton-lawn trousers',
      'Matching grey printed dupatta with ornate border prints',
      'Breathable, ultra-soft luxury fabric',
      'Dry clean only'
    ],
    fabric: '100% Soft Lawn Cotton & Chiffon Dupatta',
    fit: 'Tailored Feminine Fit',
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Pearl Grey', hex: '#D8D8D8' },
      { name: 'Ivory Accent', hex: '#F9F6F0' }
    ],
    isNew: true,
    isBestSeller: false,
    rating: 4.8,
    has3DModel: false
  },
  {
    id: 'women-lavender-floral-coord',
    sequence: 5,
    name: "DHR Lavender Periwinkle Co-Ord Set",
    category: 'women',
    price: 390,
    description: 'An effortless contemporary two-piece co-ord set in periwinkle lavender purple, featuring a relaxed floral printed tunic with wide sleeves and matching printed wide-leg trousers.',
    details: [
      'Periwinkle lavender printed tunic top with subtle neckline brooch accent',
      'Wide-leg fluid trousers with matching floral print',
      'Lightweight, crease-resistant lawn cotton blend',
      'Ideal for casual luxury daylight styling',
      'Machine wash gentle / Dry clean'
    ],
    fabric: '100% Lawn Cotton Co-Ord',
    fit: 'Relaxed Co-Ord Fit',
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Periwinkle Lavender', hex: '#B8C0E0' },
      { name: 'Soft Purple', hex: '#A3A8D7' }
    ],
    isNew: true,
    isBestSeller: true,
    rating: 4.9,
    has3DModel: false
  },
  {
    id: 'women-blue-chintz-pret-suit',
    sequence: 6,
    name: "DHR Royal Porcelain Blue Chintz Suit",
    category: 'women',
    price: 490,
    description: 'Inspired by porcelain artistry, this stunning cobalt and royal blue chintz printed tunic features intricate botanical vines on a clean ivory canvas, tailored with tailored trousers.',
    details: [
      'Royal blue & cobalt floral chintz print on ivory lawn base',
      'Band collar neckline with delicate button placket',
      'Tailored ivory or matching blue trousers',
      'Crisp, breathable fabric for summer formal wear',
      'Dry clean only'
    ],
    fabric: '100% Luxury Lawn Silk',
    fit: 'Classic Tailored Fit',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=85'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Royal Cobalt', hex: '#1E40AF' },
      { name: 'Porcelain White', hex: '#F8FAFC' }
    ],
    isNew: false,
    isBestSeller: true,
    rating: 5.0,
    has3DModel: false
  },
  {
    id: 'women-blush-pink-embroidered-suit',
    sequence: 7,
    name: "DHR Dusty Blush Pink Embroidered Suit",
    category: 'women',
    price: 510,
    description: 'An elegant soft blush pink ensemble detailed with tone-on-tone embroidery across the mandarin collar and cuffs, paired with a matching embroidered organza dupatta and straight pink trousers.',
    details: [
      'Dusty blush pink lawn kameez with tone-on-tone embroidery',
      'Mandarin collar neckline with delicate front placket',
      'Sheer organza dupatta with golden-tan embroidered borders',
      'Matching straight pink trousers',
      'Dry clean only'
    ],
    fabric: '100% Premium Lawn & Organza Dupatta',
    fit: 'Tailored Feminine Fit',
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Dusty Blush', hex: '#F3C5C5' },
      { name: 'Rose Quartz', hex: '#E8B4B8' }
    ],
    isNew: true,
    isBestSeller: false,
    rating: 4.8,
    has3DModel: false
  },
  {
    id: 'women-coral-batik-pret-suit',
    sequence: 8,
    name: "DHR Coral Peach Batik Floral Pret",
    category: 'women',
    price: 430,
    description: 'Vibrant and joyful, this coral peach 2-piece set displays an all-over white batik floral print on a long straight tunic, finished with matching printed trousers.',
    details: [
      'Coral peach 2-piece set with white batik floral motifs',
      'V-notch neckline with lace border accents',
      'Straight coral printed trousers',
      'Breathable lawn cotton for all-day comfort',
      'Gentle machine wash or dry clean'
    ],
    fabric: '100% Lawn Cotton',
    fit: 'Straight Comfort Fit',
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Coral Peach', hex: '#FF7F50' },
      { name: 'Warm Apricot', hex: '#FB923C' }
    ],
    isNew: false,
    isBestSeller: true,
    rating: 4.7,
    has3DModel: false
  },
  {
    id: 'women-royal-blue-floral-suit',
    sequence: 9,
    name: "DHR Electric Blue Bouquet Pret Suit",
    category: 'women',
    price: 440,
    description: 'A striking vibrant royal blue tunic set patterned with yellow and marigold bouquet florals, complete with matching blue printed trousers and a notched V-neckline.',
    details: [
      'Electric royal blue lawn kameez with yellow floral bouquet print',
      'V-neckline placket finish',
      'Matching printed straight blue trousers',
      'High-color fastness and ultra-smooth texture',
      'Dry clean recommended'
    ],
    fabric: '100% Luxury Lawn Cotton',
    fit: 'Relaxed Tailored Fit',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=85'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Electric Blue', hex: '#2563EB' },
      { name: 'Marigold Yellow Accent', hex: '#F59E0B' }
    ],
    isNew: true,
    isBestSeller: false,
    rating: 4.8,
    has3DModel: false
  },
  {
    id: 'women-taupe-digital-printed-suit',
    sequence: 10,
    name: "DHR Taupe & Sand Digital Lawn 3-Piece",
    category: 'women',
    price: 530,
    description: 'A signature 3-piece unstitched & pret ensemble in sand taupe and grey, boasting rich digital floral prints, an embroidered neck panel, cream trousers, and a printed lawn dupatta.',
    details: [
      'Digital printed lawn tunic kameez with detailed neck placket',
      'Plain ivory/cream lawn straight trousers',
      'Full digital printed lawn dupatta with floral border framing',
      'Soft-touch, breathable luxury weave',
      'Dry clean only'
    ],
    fabric: '100% Digital Printed Lawn & Cotton Trousers',
    fit: 'Classic 3-Piece Fit',
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Sand Taupe', hex: '#C2B280' },
      { name: 'Mocha Grey', hex: '#9E9D9A' }
    ],
    isNew: true,
    isBestSeller: true,
    rating: 5.0,
    has3DModel: false
  },
  {
    id: 'women-orchid-magenta-tunic-set',
    sequence: 11,
    name: "DHR Orchid Magenta Floral Tunic Set",
    category: 'women',
    price: 410,
    description: 'A vibrant orchid magenta purple tunic printed with dense white floral blooms, paired contrastingly with tailored solid white straight cotton trousers.',
    details: [
      'Orchid magenta purple tunic top with white floral print',
      'V-notch neckline and cuff slits',
      'Solid crisp white tailored cotton trousers',
      'Lightweight and perfect for vibrant summer looks',
      'Machine wash cold / Gentle cycle'
    ],
    fabric: '100% Lawn Cotton',
    fit: 'Contemporary Tunic Fit',
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Orchid Magenta', hex: '#C026D3' },
      { name: 'Optic White Accent', hex: '#FFFFFF' }
    ],
    isNew: false,
    isBestSeller: true,
    rating: 4.9,
    has3DModel: false
  },

  // --- MEN & OTHER CATEGORIES (Sequences 12+) ---
  {
    id: 'signature-charcoal-qamees',
    sequence: 12,
    name: 'DHR Signature Charcoal Qamees Set',
    category: 'men',
    price: 345,
    description: 'An architectural expression of traditional attire. Cut from a breathable wool-linen blend with clean concealed placket detailing and a structured mandarin collar.',
    details: [
      'Architectural high-collar cut',
      'Concealed horn button front placket',
      'Deep side seam slit pockets',
      'Paired with matching relaxed-fit tailored shalwar',
      'Made in Italy'
    ],
    fabric: '60% Merino Wool, 40% Belgian Linen',
    fit: 'Relaxed Tailored',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAtd7pmBvyGl5rXsFGyx2i50RAx0oL_EwXHxHMOpKlkosdNr6zZ22S4NCO9F4CgRARXJfRhZxG_dVB4Sw1UI_mUIWlZhsxu18APywkkZRquDD3a17VRHyPXkwzZa9oTI1aLCLLKYJOy7eiD1_WmJYKGblgfemkzECNEitOglKN5rtyC3CBpvn1-x1KAvCInU6OK30aRfhIhu74UyKsXNAKvVqfq14_SVKU-x2iRzm3dnw5fcbQKKmBVOz4nPcS1UZWzLbY4mDsXUOA',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDe5YE9-7KvLCzlCxtBhQbqs_-QFM-eyfo0j_EqLjrE6n46Px_u5_VAh1C-CdSvr7CLFLFroNs7sTfpaXRCl22jdMZOuEd_NkgDFvtpzlpZEsxOw8sB0OeLZRhUapwIlZ0Eozr0j1-w6LMXEnUs204Uua3-sy6SYenvDGasuS3XFmf2Zr1JrgyeN5AzHLX2v4mW8MIdxWbK3b0o9zuyslwH6R5lBIk04LyYdag35aQP3qplp5lNjKHYsFxM9AIzYZxAXzMpB706iB8'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Charcoal', hex: '#333336' },
      { name: 'Sand', hex: '#D2B48C' }
    ],
    isNew: true,
    isBestSeller: true,
    rating: 5.0,
    has3DModel: true
  },
  {
    id: 'classic-white-shirt',
    sequence: 13,
    name: 'Classic Egyptian Cotton Poplin Shirt',
    category: 'men',
    price: 185,
    description: 'The definitive formal shirt. Tailored from 120s two-ply Egyptian Giza cotton poplin, featuring a crisp semi-spread collar, mother-of-pearl buttons, and rounded single cuffs.',
    details: [
      '100% Egyptian Giza Cotton 120s 2-ply',
      'Hand-stitched armholes and genuine mother-of-pearl buttons',
      'Fused semi-spread collar that retains shape without tie',
      'Back darts for a clean tapered waist',
      'Machine wash gentle / Warm iron'
    ],
    fabric: '100% Egyptian Cotton Poplin',
    fit: 'Contemporary Fit',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBp6yK7NVKcNgaWZG1nekHQidOtPidL0ot9p3Dtg4Dgs7cauUla1orRy1uMXTT1hOjGqsndSQaKnvYOg92eD-ZWDePwM7796817lnDkrznNWyQXYRHPjKXCixRyqjPoQDm4pDZCnOxnt7wcdhBhwaQjje0e1K25DxBqx50igKOuPnoZr7FT7femB0qWW5N5TmVPLpih8ni8cDlQ-BRsWVSZ1duMTh9ztioDoBiGCaNHFXP4TeOFvHA_BdRSNKvN5k2x2_S2cgNyySQ',
      'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&w=1200&q=85'
    ],
    sizes: ['38', '40', '42', '44', '46'],
    colors: [
      { name: 'Optic White', hex: '#FFFFFF' },
      { name: 'Light Blue', hex: '#E0E7FF' }
    ],
    isBestSeller: true,
    rating: 4.8,
    has3DModel: true
  },
  {
    id: 'pleated-wool-trousers',
    sequence: 14,
    name: 'Pleated Tropical Wool Trousers',
    category: 'men',
    price: 260,
    description: 'Cut with double forward pleats and an extended waistband for an immaculate high-rise drape. Crafted from fluid tropical wool woven in Biella, Italy.',
    details: [
      '100% Tropical Lightweight Wool',
      'Double forward pleats and side adjuster buckles',
      'Unhemmed length for custom tailoring',
      'Horn button closure and zip fly',
      'Dry clean only'
    ],
    fabric: '100% Italian Tropical Wool',
    fit: 'Relaxed High-Rise Fit',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCn5Fho2AdOfn-CUd8cOlO7I1xkD8__lnJc2OwvBrIcdN4Iqdnzxa4i_PAkpYpeqES_DtuvPvsLKySs2gsTPyZLUjn05NNGf3oXTnxTvjuKPE8cTotpJMGTmHwElKkxJQN87bcrJRYxRHAE4zWKu5ow9AzbNpO17x-Bio6ri7o5V3z-8E8lD6puI3A-LHOGaYuHxSK9zzPRnzoz4TfHyBckzZYmK_mDEtiJqvcTJu5xb1owEZ_6x4fdr4yHAe1Xzb3i8zUm-IRmcSo',
      'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=1200&q=85'
    ],
    sizes: ['30', '32', '34', '36', '38'],
    colors: [
      { name: 'Charcoal', hex: '#333336' },
      { name: 'Sand Camel', hex: '#C5A059' }
    ],
    isNew: true,
    isBestSeller: false,
    rating: 4.7,
    has3DModel: false
  },

  // --- ACCESSORIES ---
  {
    id: 'luxury-watch',
    sequence: 15,
    name: 'DHR Monolith Minimalist Watch',
    category: 'accessories',
    price: 680,
    description: 'An architectural timepiece rendered in brushed grade 5 titanium with an ultra-thin automatic Swiss movement. Domed sapphire crystal and integrated matte leather strap.',
    details: [
      '39mm Grade 5 Brushed Titanium Case (7.8mm thickness)',
      'Swiss Made Automatic Calibre movement with 42h power reserve',
      'Scratch-resistant anti-reflective Sapphire Crystal',
      '50m Water Resistance',
      'Integrated quick-release vegetable-tanned leather strap'
    ],
    fabric: 'Titanium & Sapphire Crystal',
    fit: '39mm Case Diameter',
    images: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1200&q=85'
    ],
    sizes: ['One Size'],
    colors: [
      { name: 'Titanium Grey', hex: '#888888' },
      { name: 'Matte Obsidian', hex: '#1A1A1A' }
    ],
    isNew: true,
    isBestSeller: true,
    rating: 5.0,
    has3DModel: true
  },
  {
    id: 'premium-leather-shoes',
    sequence: 16,
    name: 'Goodyear-Welted Oxford Leather Shoes',
    category: 'accessories',
    price: 450,
    description: 'Handcrafted using Goodyear-welted construction and hand-burnished full-grain French calfskin. Designed for supreme comfort, lifespan, and timeless poise.',
    details: [
      'Full-grain French calfskin leather upper',
      'Goodyear-welted leather sole with stacked heel',
      'Hand-painted patina finish',
      'Fully leather-lined with cushioned arch support',
      'Includes wood shoe trees & dust bags'
    ],
    fabric: '100% Full-Grain Calfskin Leather',
    fit: 'Standard D Width',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB0CBNEr5NvLiARKv32rv8I_cDP7jlo9XqHWfTcwM2hq4Yx6DTH4Ny4i178fZv6s_4F6qneCW2kos3VaEEUhovEVwW5amU4oipqdVV3yO3yfkelqqgVuudlIg9Pz_8vNoUjTVQuYB6kJee5xvs9G6VhsYQTQukOxbmAurUP6SF-5-nPeUohvB4Sj6PaSgexIhJ13O7AUjb0hx12kpoxYkDFV9Wb6t0n0c8RxzgBJ0qgld9IE06RwlEs4FM9wcu2FRwQU9dviFnKXp8',
      'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=1200&q=85'
    ],
    sizes: ['40 EU', '41 EU', '42 EU', '43 EU', '44 EU', '45 EU'],
    colors: [
      { name: 'Black Calf', hex: '#111111' },
      { name: 'Dark Cognac', hex: '#4A2C11' }
    ],
    isNew: false,
    isBestSeller: true,
    rating: 4.9,
    has3DModel: true
  },
  {
    id: 'leather-wallet',
    sequence: 17,
    name: 'Minimalist Leather Cardholder & Wallet',
    category: 'accessories',
    price: 110,
    description: 'Precision-cut from single-piece veg-tanned Tuscan leather. Designed to hold 8 cards plus cash comfortably with zero bulk in suit pockets.',
    details: [
      'Full-grain Tuscan vegetable-tanned leather',
      'Hand-burnished and waxed edges',
      '4 quick-access card slots + central notes compartment',
      'Embossed discreet DHR insignia',
      'Ages gracefully with a rich patina over time'
    ],
    fabric: 'Full Grain Tuscan Calfskin',
    fit: 'Ultra Slim Profile',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA5e3IEnDoiHiG4jAseo8VygU6sfYmLue9WQa4oA-LvEYc23yT2Zfy8EmpwRUcbIRzzs8ChG19EblPycFSaT79ZfpLxKn9j3VXKVoWPnKw00rAx6YwLypmIlh9TrCvZ6111NcvOyPRByk4SgIUS64qMfNPFDxond7Y0xZDxw1_JqUoVqhMmEVCoQMG0DRB6I9PMDIH7h3CfrLwPW38pF0GxZAGfTFGgReDLuWxoImzBAhuCm5OW6mx08FiKfiV1oRK78r8o6FLRMF4',
      'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1200&q=85'
    ],
    sizes: ['One Size'],
    colors: [
      { name: 'Tan Calf', hex: '#966F33' },
      { name: 'Black Calf', hex: '#111111' }
    ],
    isNew: false,
    isBestSeller: true,
    rating: 4.8,
    has3DModel: false
  },
  {
    id: 'brushed-silver-cuff',
    sequence: 18,
    name: 'DHR Sterling Silver Bangle Cuff',
    category: 'accessories',
    price: 160,
    description: 'Hand-hammered 925 sterling silver cuff with a satin brushed finish and minimalist bevelled edges. Subtle interior engraving.',
    details: [
      '925 Solid Sterling Silver',
      'Hand-brushed matte satin finish',
      'Adjustable fit fits wrists 16cm - 20cm',
      'Hypoallergenic, nickel-free',
      'Comes in velvet pouch and presentation box'
    ],
    fabric: '925 Solid Sterling Silver',
    fit: 'Adjustable Cuff',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCDvKKINCEywFCl0Wmi3EbZJPG-Pdv_hhaMB2VMnymm0oi3HaVWwe6_QiWG3xKx7nzPxA-H5JIQHlOrMVjAZ2rhog7BkVbQ59lnEfARAsvdawblgIlfTYKtB1vKXViVC_2D8MXLrPZqIutGo1XA6Ru2K9552C8jd_53nLN9W0iybFFx9sdJmBKAMmH8-Jutpp-UoJRo67wqehdm7WkXKkBM-BVW7D08RMKucSO2HFimAHRANX3yzyqRhb2CDJTEuWqP4ubeXjWVqn8',
      'https://images.unsplash.com/photo-1611591475143-be23256ea5e4?auto=format&fit=crop&w=1200&q=85'
    ],
    sizes: ['S/M', 'L/XL'],
    colors: [
      { name: 'Silver', hex: '#D1D5DB' }
    ],
    isNew: true,
    isBestSeller: false,
    rating: 4.9,
    has3DModel: false
  },

  // --- FRAGRANCES ---
  {
    id: 'dhr-noir-parfum',
    sequence: 19,
    name: 'DHR Noir Eau de Parfum (100ml)',
    category: 'fragrances',
    price: 210,
    description: 'A dark, hypnotic fragrance that radiates confidence and mystery. Opens with smoky smoked agarwood, rare saffron, and refined black amber over a velvet leather base.',
    details: [
      'Extrait de Parfum concentration (25% fragrance oil)',
      'Hand-poured in Grasse, France',
      'Heavy smoked glass flacon with magnetic cap',
      'Notes: Smoked Agarwood, Saffron, Black Amber, Tuscan Leather',
      '100ml / 3.4 fl. oz.'
    ],
    fabric: 'French Perfumery / Smoked Glass Flacon',
    fit: '100ml / 3.4 fl. oz.',
    images: [
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=1200&q=85'
    ],
    sizes: ['100ml'],
    colors: [
      { name: 'Noir Glass', hex: '#111111' }
    ],
    isNew: true,
    isBestSeller: true,
    rating: 5.0,
    has3DModel: true
  },
  {
    id: 'dhr-velvet-oud-parfum',
    sequence: 20,
    name: 'DHR Velvet Oud Eau de Parfum (100ml)',
    category: 'fragrances',
    price: 240,
    description: 'A warm, majestic composition combining aged Cambodian oud, damask rose petal, cardamon, and golden frankincense. Smooth, intoxicating, and lingering.',
    details: [
      'Pure essential oil distillation from sustainable French & Middle Eastern distilleries',
      'Notes: Cambodian Oud, Damask Rose, Cardamom, Frankincense',
      'Heavy frosted crystal flacon',
      '100ml / 3.4 fl. oz.'
    ],
    fabric: 'Extrait Parfum Oil',
    fit: '100ml / 3.4 fl. oz.',
    images: [
      'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1200&q=85'
    ],
    sizes: ['100ml'],
    colors: [
      { name: 'Amber Gold', hex: '#C5A059' }
    ],
    isNew: true,
    isBestSeller: true,
    rating: 4.9,
    has3DModel: false
  },
  {
    id: 'dhr-citrus-vetiver-parfum',
    sequence: 21,
    name: 'DHR Citrus Vetiver Extrait (50ml)',
    category: 'fragrances',
    price: 175,
    description: 'A crisp, exhilarating scent blending sun-drenched Calabrian bergamot, Haitian vetiver root, cedarwood, and pink pepper. Fresh, magnetic, and clean.',
    details: [
      'Crisp daylight fragrance profile',
      'Notes: Calabrian Bergamot, Haitian Vetiver, Cedarwood, Pink Pepper',
      'Travel-ready heavy glass spray bottle',
      '50ml / 1.7 fl. oz.'
    ],
    fabric: 'French Artisanal Perfumery',
    fit: '50ml / 1.7 fl. oz.',
    images: [
      'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1200&q=85'
    ],
    sizes: ['50ml'],
    colors: [
      { name: 'Crystal Glass', hex: '#E2E8F0' }
    ],
    isNew: false,
    isBestSeller: false,
    rating: 4.8,
    has3DModel: false
  }
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'lookbook-1',
    title: 'Wear Confidence',
    subtitle: 'Luxury Women Pret & Fine Fabrics by DHR',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1600&q=85',
    taggedProductIds: ['women-emerald-embroidered-suit', 'women-cream-mocha-floral-suit', 'dhr-noir-parfum']
  },
  {
    id: 'lookbook-2',
    title: 'Modern Luxury & Fragrance',
    subtitle: 'Architectural Silhouettes in Earthy Tones & Signature Scents',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAtd7pmBvyGl5rXsFGyx2i50RAx0oL_EwXHxHMOpKlkosdNr6zZ22S4NCO9F4CgRARXJfRhZxG_dVB4Sw1UI_mUIWlZhsxu18APywkkZRquDD3a17VRHyPXkwzZa9oTI1aLCLLKYJOy7eiD1_WmJYKGblgfemkzECNEitOglKN5rtyC3CBpvn1-x1KAvCInU6OK30aRfhIhu74UyKsXNAKvVqfq14_SVKU-x2iRzm3dnw5fcbQKKmBVOz4nPcS1UZWzLbY4mDsXUOA',
    taggedProductIds: ['signature-charcoal-qamees', 'dhr-velvet-oud-parfum', 'luxury-watch']
  }
];
