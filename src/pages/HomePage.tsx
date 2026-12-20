import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, ShieldCheck, Truck, PackageCheck, RefreshCw, CheckCircle2 } from 'lucide-react';
import { PRODUCTS as FALLBACK_PRODUCTS, LOOKBOOK_ITEMS as FALLBACK_LOOKBOOKS } from '../data/products';
import { getProducts, getLookbookItems } from '../services/productService';
import { ProductGrid } from '../components/products/ProductGrid';
import { StyleStudioSection } from '../components/home/StyleStudioSection';
import { Button } from '../components/ui/Button';
import { Product, LookbookItem } from '../types';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onQuickView: (product: Product) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onQuickView }) => {
  const [productsList, setProductsList] = useState<Product[]>(FALLBACK_PRODUCTS);
  const [lookbookList, setLookbookList] = useState<LookbookItem[]>(FALLBACK_LOOKBOOKS);

  useEffect(() => {
    let isMounted = true;
    getProducts().then((p) => {
      if (isMounted) setProductsList(p);
    });
    getLookbookItems().then((l) => {
      if (isMounted) setLookbookList(l);
    });
    return () => { isMounted = false; };
  }, []);

  const featuredProducts = productsList.slice(0, 4);
  const bestSellers = productsList.filter((p) => p.isBestSeller).slice(0, 4);


  return (
    <div className="space-y-24 sm:space-y-32 pb-24">
      {/* 1. Full-Screen Luxury Hero Section */}
      <section className="relative min-h-[90vh] sm:min-h-screen flex items-center justify-center overflow-hidden pt-20 px-4 sm:px-8">
        {/* Background Subtle Gradient & Imagery */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=2000&q=85"
            alt="LUXE Luxury Fashion Hero"
            className="w-full h-full object-cover object-center opacity-20 scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#fbf8ff] via-[#fbf8ff]/60 to-transparent" />
        </div>

        {/* Hero Content Box */}
        <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center space-y-8 px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif-display text-4xl sm:text-6xl md:text-7xl font-bold text-black tracking-tight leading-[1.1]"
          >
            Wear Confidence
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg text-[#616365] max-w-2xl font-light leading-relaxed"
          >
            An architectural study in minimalist luxury, combining pure Italian wools, hand-stitched silk canvas, and contemporary luxury silhouettes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center gap-4 pt-4"
          >
            <Button
              onClick={() => onNavigate('/shop')}
              size="lg"
              icon={<ArrowRight size={18} />}
            >
              Explore Collection
            </Button>
            <Button
              onClick={() => {
                const element = document.getElementById('lookbook-section');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              variant="outline"
              size="lg"
            >
              View Lookbook
            </Button>
          </motion.div>
        </div>
      </section>

      {/* 2. DHR Interactive Lookbook & Style Studio */}
      <StyleStudioSection onNavigate={onNavigate} onQuickView={onQuickView} />

      {/* 3. Featured Categories (Bento Grid) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#e2e2e4] pb-6">
          <div>
            <span className="text-xs font-semibold tracking-widest uppercase text-[#616365]">
              Curated Selection
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-normal text-black mt-1">
              Featured Collections
            </h2>
          </div>
          <button
            onClick={() => onNavigate('/shop')}
            className="text-xs font-semibold tracking-widest uppercase text-black hover:text-neutral-600 transition-colors flex items-center gap-2"
          >
            <span>View All Garments</span>
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[320px] sm:auto-rows-[400px]">
          {/* Card: Women */}
          <div
            onClick={() => onNavigate('/shop?category=women')}
            className="md:col-span-8 relative rounded-2xl overflow-hidden group cursor-pointer border border-[#e2e2e4]"
          >
            <img
              src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=85"
              alt="Women Collection"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 text-white space-y-2">
              <span className="text-xs tracking-widest uppercase font-semibold text-neutral-300">Category</span>
              <h3 className="font-serif-display text-2xl sm:text-4xl font-normal">Women</h3>
              <p className="text-xs sm:text-sm text-neutral-300 max-w-md hidden sm:block">
                Elegant silk blazers, cashmere wrap coats, and fluid silhouettes designed to wear confidence.
              </p>
            </div>
          </div>

          {/* Card: Fragrances */}
          <div
            onClick={() => onNavigate('/shop?category=fragrances')}
            className="md:col-span-4 relative rounded-2xl overflow-hidden group cursor-pointer border border-[#e2e2e4]"
          >
            <img
              src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1200&q=85"
              alt="Fragrances"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
              <span className="text-xs tracking-widest uppercase font-semibold text-neutral-300">Collection</span>
              <h3 className="font-serif-display text-xl sm:text-2xl font-normal">Fragrances</h3>
            </div>
          </div>

          {/* Card: Accessories */}
          <div
            onClick={() => onNavigate('/shop?category=accessories')}
            className="md:col-span-4 relative rounded-2xl overflow-hidden group cursor-pointer border border-[#e2e2e4]"
          >
            <img
              src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=85"
              alt="Accessories"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
              <span className="text-xs tracking-widest uppercase font-semibold text-neutral-300">Essentials</span>
              <h3 className="font-serif-display text-xl sm:text-2xl font-normal">Accessories</h3>
            </div>
          </div>

          {/* Card: Men */}
          <div
            onClick={() => onNavigate('/shop?category=men')}
            className="md:col-span-8 relative rounded-2xl overflow-hidden group cursor-pointer border border-[#e2e2e4]"
          >
            <img
              src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=85"
              alt="Men Collection"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 text-white space-y-2">
              <span className="text-xs tracking-widest uppercase font-semibold text-neutral-300">Luxury Attire</span>
              <h3 className="font-serif-display text-2xl sm:text-4xl font-normal">Men</h3>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Best Sellers Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#616365]">
            Curated Selections
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-normal text-black">
            Top Picks For You
          </h2>
        </div>

        <ProductGrid
          products={bestSellers}
          onNavigate={onNavigate}
          onQuickView={onQuickView}
          columns={4}
        />
      </section>

      {/* 5. Why Choose DHR */}
      <section className="bg-[#111111] text-white py-24 my-24 border-y border-white/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-semibold tracking-widest uppercase text-neutral-400">
              Why Choose DHR
            </span>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-normal leading-tight text-white">
              Uncompromising Standards of Excellence
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed">
              We believe true luxury lies in absolute precision—from the longevity of natural fibers to superior garment finishing and seamless client experience.
            </p>
          </div>

          {/* 4 Feature Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4 hover:border-white/25 transition-all duration-300 group">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all duration-300">
                <ShieldCheck size={20} />
              </div>
              <div className="space-y-1.5">
                <h4 className="font-serif-display text-lg text-white font-medium">Uncompromised Premium Fabrics</h4>
                <p className="text-xs text-neutral-400 font-light leading-relaxed">
                  Crafted exclusively from 100% pure silks, fine Egyptian cottons, and breathable natural blends.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4 hover:border-white/25 transition-all duration-300 group">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all duration-300">
                <Sparkles size={20} />
              </div>
              <div className="space-y-1.5">
                <h4 className="font-serif-display text-lg text-white font-medium">Master Pattern Precision</h4>
                <p className="text-xs text-neutral-400 font-light leading-relaxed">
                  Engineered silhouettes designed for effortless drape, flattering proportions, and consistent fit.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4 hover:border-white/25 transition-all duration-300 group">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all duration-300">
                <PackageCheck size={20} />
              </div>
              <div className="space-y-1.5">
                <h4 className="font-serif-display text-lg text-white font-medium">Transparent Pricing & Value</h4>
                <p className="text-xs text-neutral-400 font-light leading-relaxed">
                  Direct-to-client craftsmanship delivering authentic designer couture without inflated retail markups.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4 hover:border-white/25 transition-all duration-300 group">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all duration-300">
                <Truck size={20} />
              </div>
              <div className="space-y-1.5">
                <h4 className="font-serif-display text-lg text-white font-medium">Reliable Doorstep Delivery</h4>
                <p className="text-xs text-neutral-400 font-light leading-relaxed">
                  Prompt, fully insured courier shipping with real-time tracking and dedicated support.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom VIP Access Banner */}
          <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
            <div className="absolute inset-0">
              <img
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1600&q=85"
                alt="DHR Editorial"
                className="w-full h-full object-cover object-center brightness-50"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40" />
            </div>

            <div className="relative p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 z-10">
              <div className="space-y-2 text-center sm:text-left max-w-xl">
                <p className="text-xs font-bold tracking-widest uppercase text-neutral-300">Exclusive VIP Access</p>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 text-base sm:text-lg font-serif-display text-white">
                  <span>Use code</span>
                  <span className="inline-flex items-center px-3 py-1 rounded bg-white text-black font-mono font-bold text-sm tracking-wider shadow-md">
                    DHR20
                  </span>
                  <span>for 20% off your first order</span>
                </div>
              </div>

              <button
                onClick={() => onNavigate('/shop')}
                className="px-6 py-3 rounded-lg bg-white text-black border border-white hover:bg-black hover:text-white hover:border-white transition-all duration-300 font-semibold text-xs tracking-wider uppercase flex-shrink-0 shadow-lg cursor-pointer"
              >
                Explore Shop
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Lookbook Section */}
      <section id="lookbook-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#616365]">
            Editorial Visuals
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-normal text-black">
            The DHR Atelier Lookbook
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {lookbookList.map((item) => (
            <div
              key={item.id}
              className="relative aspect-[4/5] rounded-2xl overflow-hidden group border border-[#e2e2e4]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 text-white space-y-3">
                <span className="text-xs tracking-widest uppercase text-neutral-300">Lookbook</span>
                <h3 className="font-serif-display text-2xl sm:text-3xl font-normal">{item.title}</h3>
                <p className="text-xs sm:text-sm text-neutral-300 font-light">{item.subtitle}</p>
                <button
                  onClick={() => onNavigate('/shop')}
                  className="pt-2 text-xs font-semibold tracking-widest uppercase flex items-center gap-2 hover:text-neutral-300 transition-colors"
                >
                  <span>Shop Look Products</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
