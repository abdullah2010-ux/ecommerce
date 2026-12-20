import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Eye, ShoppingBag, Check, Layers, ArrowRight, ShieldCheck, ZoomIn } from 'lucide-react';
import { PRODUCTS as FALLBACK_PRODUCTS } from '../../data/products';
import { getProducts } from '../../services/productService';
import { Product } from '../../types';
import { Button } from '../ui/Button';

interface StyleStudioSectionProps {
  onNavigate: (path: string) => void;
  onQuickView: (product: Product) => void;
}


interface LookEnsemble {
  id: string;
  category: 'women' | 'men' | 'accessories' | 'fragrances';
  tabName: string;
  title: string;
  subtitle: string;
  description: string;
  mainImage: string;
  fabricImage: string;
  fabricName: string;
  fabricOrigin: string;
  productIds: string[];
  pins: { id: string; x: number; y: number; label: string; productId: string }[];
}

const LOOKS: LookEnsemble[] = [
  {
    id: 'women-evening',
    category: 'women',
    tabName: "Women's Evening Silk",
    title: 'The Modern Silk Silhouette',
    subtitle: 'High-rise Mulberry silk crepe crafted with architectural precision.',
    description: 'A striking study in fluid elegance. Pair the double-crepe silk jacket with the handcrafted solid sterling bangle cuff and finish with a spritz of DHR Noir Parfum.',
    mainImage: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=85',
    fabricImage: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=85',
    fabricName: '100% Italian Mulberry Silk Double-Crepe',
    fabricOrigin: 'Woven in Como, Italy',
    productIds: ['women-emerald-embroidered-suit', 'brushed-silver-cuff', 'dhr-noir-parfum'],
    pins: [
      { id: 'pin-1', x: 50, y: 38, label: 'Emerald Embroidered Suit', productId: 'women-emerald-embroidered-suit' },
      { id: 'pin-2', x: 38, y: 62, label: 'Sterling Silver Cuff', productId: 'brushed-silver-cuff' },
      { id: 'pin-3', x: 68, y: 75, label: 'DHR Noir Parfum', productId: 'dhr-noir-parfum' },
    ],
  },
  {
    id: 'men-black-tie',
    category: 'men',
    tabName: "Men's Classic Suit",
    title: 'The DHR Black-Tie Ensemble',
    subtitle: 'Super 130s pure virgin wool cut with full floating canvas drape.',
    description: 'Designed for immaculate posture and timeless composure. Complete the silhouette with our Egyptian poplin shirt and Goodyear-welted Oxford shoes.',
    mainImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=85',
    fabricImage: 'https://images.unsplash.com/photo-1598808503746-f34c53b9323e?auto=format&fit=crop&w=800&q=85',
    fabricName: 'Super 130s Virgin Wool & Egyptian Cotton',
    fabricOrigin: 'Milled in Biella, Italy',
    productIds: ['signature-charcoal-qamees', 'classic-white-shirt', 'premium-leather-shoes'],
    pins: [
      { id: 'pin-1', x: 48, y: 35, label: 'Signature Qamees', productId: 'signature-charcoal-qamees' },
      { id: 'pin-2', x: 50, y: 45, label: 'Egyptian Cotton Shirt', productId: 'classic-white-shirt' },
      { id: 'pin-3', x: 52, y: 88, label: 'Goodyear Oxford Shoes', productId: 'premium-leather-shoes' },
    ],
  },
  {
    id: 'men-qamees',
    category: 'men',
    tabName: "Signature Qamees Line",
    title: 'DHR Signature Charcoal Qamees',
    subtitle: 'Architectural collar lines crafted in breathable wool-linen blend.',
    description: 'An elevated expression of traditional attire with concealed placket details. Paired with our Monolith Titanium timepiece and Velvet Oud fragrance.',
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAtd7pmBvyGl5rXsFGyx2i50RAx0oL_EwXHxHMOpKlkosdNr6zZ22S4NCO9F4CgRARXJfRhZxG_dVB4Sw1UI_mUIWlZhsxu18APywkkZRquDD3a17VRHyPXkwzZa9oTI1aLCLLKYJOy7eiD1_WmJYKGblgfemkzECNEitOglKN5rtyC3CBpvn1-x1KAvCInU6OK30aRfhIhu74UyKsXNAKvVqfq14_SVKU-x2iRzm3dnw5fcbQKKmBVOz4nPcS1UZWzLbY4mDsXUOA',
    fabricImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDe5YE9-7KvLCzlCxtBhQbqs_-QFM-eyfo0j_EqLjrE6n46Px_u5_VAh1C-CdSvr7CLFLFroNs7sTfpaXRCl22jdMZOuEd_NkgDFvtpzlpZEsxOw8sB0OeLZRhUapwIlZ0Eozr0j1-w6LMXEnUs204Uua3-sy6SYenvDGasuS3XFmf2Zr1JrgyeN5AzHLX2v4mW8MIdxWbK3b0o9zuyslwH6R5lBIk04LyYdag35aQP3qplp5lNjKHYsFxM9AIzYZxAXzMpB706iB8',
    fabricName: '60% Merino Wool & 40% Belgian Linen',
    fabricOrigin: 'Crafted in Atelier DHR',
    productIds: ['signature-charcoal-qamees', 'luxury-watch', 'dhr-velvet-oud-parfum'],
    pins: [
      { id: 'pin-1', x: 50, y: 40, label: 'Charcoal Qamees Set', productId: 'signature-charcoal-qamees' },
      { id: 'pin-2', x: 35, y: 55, label: 'Monolith Watch', productId: 'luxury-watch' },
      { id: 'pin-3', x: 65, y: 70, label: 'Velvet Oud Parfum', productId: 'dhr-velvet-oud-parfum' },
    ],
  },
  {
    id: 'fragrance-curation',
    category: 'fragrances',
    tabName: "Fragrance & Accessories",
    title: 'Extrait Parfum & Leather Curation',
    subtitle: 'Smoked agarwood, rare saffron, and full-grain Tuscan calfskin.',
    description: 'A sensory pairing of DHR Noir Extrait de Parfum and minimalist leather cardholder. Formulated in Grasse, France with 25% fragrance oil concentration.',
    mainImage: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1200&q=85',
    fabricImage: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=800&q=85',
    fabricName: 'Extrait de Parfum (25% Oil) & Tuscan Leather',
    fabricOrigin: 'Poured in Grasse, France',
    productIds: ['dhr-noir-parfum', 'dhr-velvet-oud-parfum', 'leather-wallet'],
    pins: [
      { id: 'pin-1', x: 45, y: 50, label: 'DHR Noir Parfum', productId: 'dhr-noir-parfum' },
      { id: 'pin-2', x: 70, y: 45, label: 'DHR Velvet Oud', productId: 'dhr-velvet-oud-parfum' },
      { id: 'pin-3', x: 30, y: 70, label: 'Tuscan Leather Cardholder', productId: 'leather-wallet' },
    ],
  },
];

export const StyleStudioSection: React.FC<StyleStudioSectionProps> = ({ onNavigate, onQuickView }) => {
  const [activeLookIndex, setActiveLookIndex] = useState<number>(0);
  const [hoveredPinId, setHoveredPinId] = useState<string | null>(null);
  const [showFabricTexture, setShowFabricTexture] = useState<boolean>(false);
  const [allProducts, setAllProducts] = useState<Product[]>(FALLBACK_PRODUCTS);

  useEffect(() => {
    let isMounted = true;
    getProducts().then((data) => {
      if (isMounted) setAllProducts(data);
    });
    return () => { isMounted = false; };
  }, []);

  const activeLook = LOOKS[activeLookIndex];

  // Resolve product objects from IDs
  const ensembleProducts = activeLook.productIds
    .map((id) => allProducts.find((p) => p.id === id))
    .filter((p): p is Product => p !== undefined);


  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#e2e2e4] pb-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#616365] mb-1">
            <Sparkles size={14} className="text-black" />
            <span>Interactive Lookbook Studio</span>
          </div>
          <h2 className="font-serif-display text-3xl sm:text-5xl font-normal text-black">
            Curate & Style Your Look
          </h2>
          <p className="text-sm text-[#616365] max-w-xl mt-2 font-light">
            Select an atelier ensemble below to inspect garment pairings, pin details, and fine fabric drape in high resolution.
          </p>
        </div>

        {/* Tab Selector Buttons */}
        <div className="flex flex-wrap items-center gap-2 bg-[#f0eff5] p-1.5 rounded-xl border border-[#e2e2e4]">
          {LOOKS.map((look, idx) => (
            <button
              key={look.id}
              onClick={() => {
                setActiveLookIndex(idx);
                setHoveredPinId(null);
                setShowFabricTexture(false);
              }}
              className={`px-4 py-2 text-xs font-semibold tracking-wider uppercase rounded-lg transition-all ${
                activeLookIndex === idx
                  ? 'bg-black text-white shadow-md'
                  : 'text-[#616365] hover:text-black hover:bg-white/60'
              }`}
            >
              {look.tabName}
            </button>
          ))}
        </div>
      </div>

      {/* Main Studio Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Col (7/12): Main Image Showcase with Interactive Pins & Texture Toggle */}
        <div className="lg:col-span-7 relative group bg-[#111111] rounded-2xl overflow-hidden min-h-[480px] sm:min-h-[560px] flex items-center justify-center border border-[#e2e2e4] shadow-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeLook.id}-${showFabricTexture ? 'texture' : 'main'}`}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="absolute inset-0 w-full h-full"
            >
              <img
                src={showFabricTexture ? activeLook.fabricImage : activeLook.mainImage}
                alt={activeLook.title}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            </motion.div>
          </AnimatePresence>

          {/* Interactive Garment Pin Hotspots (Shown on Main View) */}
          {!showFabricTexture &&
            activeLook.pins.map((pin) => {
              const linkedProduct = allProducts.find((p) => p.id === pin.productId);
              const isHovered = hoveredPinId === pin.id;

              return (
                <div
                  key={pin.id}
                  style={{ top: `${pin.y}%`, left: `${pin.x}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                >
                  <button
                    onMouseEnter={() => setHoveredPinId(pin.id)}
                    onMouseLeave={() => setHoveredPinId(null)}
                    onClick={() => {
                      if (linkedProduct) onQuickView(linkedProduct);
                    }}
                    className="relative group/pin flex items-center justify-center"
                  >
                    {/* Ripple ring */}
                    <span className="absolute w-8 h-8 rounded-full bg-white/40 animate-ping" />
                    {/* Core Pin Button */}
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-transform duration-300 shadow-lg ${
                        isHovered
                          ? 'bg-white text-black scale-125 ring-4 ring-black/20'
                          : 'bg-black text-white border border-white'
                      }`}
                    >
                      +
                    </span>

                    {/* Popover Label */}
                    <AnimatePresence>
                      {isHovered && linkedProduct && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.9 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.9 }}
                          className="absolute bottom-10 left-1/2 -translate-x-1/2 w-48 p-3 rounded-xl glass-panel bg-black/90 backdrop-blur-md text-white shadow-2xl border border-white/20 z-30 pointer-events-none text-left"
                        >
                          <p className="text-[10px] font-semibold tracking-widest uppercase text-neutral-300">
                            {linkedProduct.category}
                          </p>
                          <p className="text-xs font-medium text-white line-clamp-1">{linkedProduct.name}</p>
                          <p className="text-xs text-neutral-300 font-semibold mt-1">${linkedProduct.price}</p>
                          <p className="text-[10px] text-neutral-400 mt-1">Click to Quick View</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              );
            })}

          {/* Bottom Overlay Controls on Image */}
          <div className="absolute bottom-6 left-6 right-6 z-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="text-white space-y-1">
              <span className="text-[11px] font-semibold tracking-widest uppercase text-neutral-300">
                {activeLook.subtitle}
              </span>
              <h3 className="font-serif-display text-2xl font-normal text-white">{activeLook.title}</h3>
            </div>

            {/* Toggle Fabric Drape Closeup Button */}
            <button
              onClick={() => setShowFabricTexture(!showFabricTexture)}
              className="px-4 py-2 rounded-lg glass-panel bg-white/20 hover:bg-white/30 backdrop-blur-md text-white text-xs font-semibold tracking-wider uppercase border border-white/30 flex items-center gap-2 transition-all"
            >
              <ZoomIn size={14} />
              <span>{showFabricTexture ? 'Show Outfit View' : 'Inspect Fabric Drape'}</span>
            </button>
          </div>
        </div>

        {/* Right Col (5/12): Look Details & Outfit Shopping Cards */}
        <div className="lg:col-span-5 space-y-6">
          {/* Look Description Box */}
          <div className="p-6 rounded-2xl bg-white border border-[#e2e2e4] space-y-3 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-black">
              <Layers size={14} className="text-black" />
              <span>Ensemble Breakdown</span>
            </div>
            <p className="text-sm text-[#616365] font-light leading-relaxed">
              {activeLook.description}
            </p>
            <div className="pt-2 flex items-center justify-between text-xs text-black border-t border-[#f0f0f2]">
              <span className="font-semibold uppercase tracking-wider">Fabric Profile:</span>
              <span className="text-[#616365]">{activeLook.fabricName}</span>
            </div>
          </div>

          {/* Individual Pieces in this look */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold tracking-widest uppercase text-black">
              Featured Pieces ({ensembleProducts.length})
            </h4>

            <div className="space-y-3">
              {ensembleProducts.map((product) => {
                const matchingPin = activeLook.pins.find((p) => p.productId === product.id);
                const isPinHovered = matchingPin ? hoveredPinId === matchingPin.id : false;

                return (
                  <div
                    key={product.id}
                    onMouseEnter={() => matchingPin && setHoveredPinId(matchingPin.id)}
                    onMouseLeave={() => setHoveredPinId(null)}
                    className={`p-3.5 rounded-xl border transition-all flex items-center gap-4 bg-white ${
                      isPinHovered
                        ? 'border-black ring-2 ring-black/10 shadow-md'
                        : 'border-[#e2e2e4] hover:border-[#c4c7c7]'
                    }`}
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-16 h-20 object-cover object-center rounded-lg bg-neutral-100 flex-shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-semibold tracking-widest uppercase text-[#616365]">
                        {product.category}
                      </span>
                      <h5 className="text-xs font-medium text-black truncate">{product.name}</h5>
                      <p className="text-xs font-semibold text-black mt-1">${product.price}</p>
                      <p className="text-[11px] text-[#616365] font-light truncate mt-0.5">{product.fabric}</p>
                    </div>

                    <div className="flex flex-col gap-1.5 flex-shrink-0">
                      <button
                        onClick={() => onQuickView(product)}
                        className="px-3 py-1.5 rounded text-[11px] font-medium tracking-wider uppercase border border-[#c4c7c7] text-black hover:border-black transition-colors flex items-center gap-1"
                      >
                        <Eye size={12} />
                        <span>View</span>
                      </button>
                      <button
                        onClick={() => onNavigate(`/product/${product.id}`)}
                        className="px-3 py-1.5 rounded text-[11px] font-semibold tracking-wider uppercase bg-black text-white hover:bg-neutral-800 transition-colors flex items-center gap-1"
                      >
                        <span>Details</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <Button
              onClick={() => onNavigate(`/shop?category=${activeLook.category}`)}
              size="lg"
              className="w-full"
              icon={<ArrowRight size={16} />}
            >
              Shop {activeLook.tabName}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
