import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Box, Check, ArrowLeft, ShieldCheck, Truck, RefreshCw, ChevronDown } from 'lucide-react';
import { PRODUCTS as FALLBACK_PRODUCTS } from '../data/products';
import { getProductById, getProducts } from '../services/productService';
import { ImageGallery } from '../components/products/ImageGallery';
import { Product3DViewer } from '../components/products/Product3DViewer';
import { ProductGrid } from '../components/products/ProductGrid';
import { Button } from '../components/ui/Button';
import { useCartStore } from '../store/useCartStore';
import { Product, ProductColor } from '../types';

interface ProductDetailsPageProps {
  productId: string;
  onNavigate: (path: string) => void;
  onQuickView: (product: Product) => void;
}

export const ProductDetailsPage: React.FC<ProductDetailsPageProps> = ({
  productId,
  onNavigate,
  onQuickView,
}) => {
  const [product, setProduct] = useState<Product>(
    () => FALLBACK_PRODUCTS.find((p) => p.id === productId) || FALLBACK_PRODUCTS[0]
  );
  const [allProducts, setAllProducts] = useState<Product[]>(FALLBACK_PRODUCTS);

  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [selectedColor, setSelectedColor] = useState<ProductColor>({ name: 'Black', hex: '#111111' });
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'gallery' | '3d'>('gallery');
  const [addedToast, setAddedToast] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>('fit');

  useEffect(() => {
    let isMounted = true;
    getProductById(productId).then((found) => {
      if (isMounted && found) {
        setProduct(found);
        setSelectedSize(found.sizes[0] || 'M');
        setSelectedColor(found.colors[0] || { name: 'Black', hex: '#111111' });
      }
    });
    getProducts().then((list) => {
      if (isMounted) setAllProducts(list);
    });
    return () => { isMounted = false; };
  }, [productId]);

  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem(product, selectedSize, selectedColor, quantity);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 3000);
  };

  const relatedProducts = allProducts.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  // Fallback if no category match
  const fallbackRelated =
    relatedProducts.length > 0
      ? relatedProducts
      : allProducts.filter((p) => p.id !== product.id).slice(0, 4);


  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
      {/* Back Button */}
      <button
        onClick={() => onNavigate('/shop')}
        className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#616365] hover:text-black transition-colors"
      >
        <ArrowLeft size={16} />
        <span>Back to Catalogue</span>
      </button>

      {/* Main Details Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Side: Image Gallery or 3D Studio Stage */}
        <div className="lg:col-span-7 space-y-6">
          {/* Mode Switcher Buttons */}
          <div className="flex items-center gap-3 border-b border-[#e2e2e4] pb-4">
            <button
              onClick={() => setActiveTab('gallery')}
              className={`text-xs font-semibold tracking-widest uppercase py-1.5 px-4 rounded-full transition-all ${
                activeTab === 'gallery'
                  ? 'bg-black text-white shadow-sm'
                  : 'bg-[#eeedf7] text-[#1a1b22] hover:bg-[#e3e1ec]'
              }`}
            >
              Editorial Gallery
            </button>
            <button
              onClick={() => setActiveTab('3d')}
              className={`text-xs font-semibold tracking-widest uppercase py-1.5 px-4 rounded-full flex items-center gap-1.5 transition-all ${
                activeTab === '3d'
                  ? 'bg-black text-white shadow-sm'
                  : 'bg-[#eeedf7] text-[#1a1b22] hover:bg-[#e3e1ec]'
              }`}
            >
              <Box size={14} />
              <span>Interactive 3D Studio</span>
            </button>
          </div>

          {/* Stage view */}
          {activeTab === 'gallery' ? (
            <ImageGallery images={product.images} productName={product.name} />
          ) : (
            <Product3DViewer productName={product.name} />
          )}
        </div>

        {/* Right Side: Product Customization & Add to Cart */}
        <div className="lg:col-span-5 space-y-8 sticky top-28">
          {/* Header info */}
          <div className="space-y-2 border-b border-[#e2e2e4] pb-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold tracking-widest uppercase text-[#616365]">
                {product.category} • DHR Atelier
              </span>
              {product.sequence !== undefined && (
                <span className="text-[11px] font-mono text-neutral-400 tracking-wider">
                  #SEQ-{String(product.sequence).padStart(2, '0')}
                </span>
              )}
            </div>
            <h1 className="font-serif-display text-3xl sm:text-4xl font-normal text-black leading-tight">
              {product.name}
            </h1>
            <p className="font-serif-display text-2xl font-semibold text-black pt-1">
              ${product.price}.00 USD
            </p>
          </div>

          {/* Description */}
          <p className="text-sm text-[#616365] leading-relaxed font-light">
            {product.description}
          </p>

          {/* Color Selector */}
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold tracking-widest uppercase text-black">
                Color Palette: <span className="font-normal text-[#616365]">{selectedColor.name}</span>
              </span>
            </div>
            <div className="flex items-center gap-3">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color)}
                  className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                    selectedColor.name === color.name
                      ? 'border-black scale-110 shadow-sm'
                      : 'border-transparent hover:scale-105'
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                >
                  {selectedColor.name === color.name && (
                    <Check
                      size={14}
                      className={color.hex === '#FFFFFF' ? 'text-black' : 'text-white'}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold tracking-widest uppercase text-black">
                Select Tailored Size
              </span>
              <button className="text-[#616365] underline hover:text-black">
                Size Guide & Measurement
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2.5 text-xs font-semibold tracking-wider uppercase border transition-all ${
                    selectedSize === size
                      ? 'bg-black text-white border-black'
                      : 'bg-white text-black border-[#c4c7c7] hover:border-black'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="space-y-3">
            <span className="text-xs font-semibold tracking-widest uppercase text-black">
              Quantity
            </span>
            <div className="flex items-center w-32 border border-[#c4c7c7] rounded">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 py-2.5 text-black hover:bg-black/5 transition-colors font-semibold"
              >
                -
              </button>
              <span className="flex-1 text-center text-xs font-semibold text-black">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-10 py-2.5 text-black hover:bg-black/5 transition-colors font-semibold"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Bag Action Button */}
          <div className="space-y-3 pt-2">
            <Button
              onClick={handleAddToCart}
              size="lg"
              fullWidth
              icon={<ShoppingBag size={18} />}
            >
              Add To Shopping Bag
            </Button>

            {addedToast && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-black text-white text-xs font-medium tracking-wider uppercase rounded text-center flex items-center justify-center gap-2"
              >
                <Check size={16} className="text-emerald-400" />
                <span>Garment added to your bag successfully</span>
              </motion.div>
            )}

            <p className="text-[11px] text-[#616365] text-center">
              Complimentary express global delivery on orders over $500.
            </p>
          </div>

          {/* Accordion Specs */}
          <div className="border-t border-[#e2e2e4] pt-4 space-y-3">
            {/* Accordion 1: Fabric & Fit */}
            <div className="border-b border-[#e2e2e4] pb-3">
              <button
                onClick={() =>
                  setOpenAccordion(openAccordion === 'fit' ? null : 'fit')
                }
                className="w-full flex justify-between items-center text-xs font-semibold tracking-widest uppercase text-black py-2"
              >
                <span>Fabric & Silhouette Specifications</span>
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-300 ${
                    openAccordion === 'fit' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openAccordion === 'fit' && (
                <div className="pt-2 text-xs text-[#616365] space-y-2 font-light leading-relaxed">
                  <p>
                    <strong className="font-semibold text-black">Material:</strong> {product.fabric}
                  </p>
                  <p>
                    <strong className="font-semibold text-black">Fit Profile:</strong> {product.fit}
                  </p>
                  <ul className="list-disc pl-4 space-y-1 pt-1">
                    {product.details.map((detail, idx) => (
                      <li key={idx}>{detail}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Accordion 2: Delivery & Returns */}
            <div className="border-b border-[#e2e2e4] pb-3">
              <button
                onClick={() =>
                  setOpenAccordion(openAccordion === 'delivery' ? null : 'delivery')
                }
                className="w-full flex justify-between items-center text-xs font-semibold tracking-widest uppercase text-black py-2"
              >
                <span>Complimentary Delivery & Bespoke Returns</span>
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-300 ${
                    openAccordion === 'delivery' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openAccordion === 'delivery' && (
                <div className="pt-2 text-xs text-[#616365] space-y-2 font-light leading-relaxed">
                  <p>
                    All garments are dispatched in signature DHR linen-lined garment boxes. Delivered within 2-4 business days via DHL Express.
                  </p>
                  <p>
                    Complimentary 30-day returns and exchanges. Includes pre-paid return shipping label.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      <section className="pt-16 border-t border-[#e2e2e4] space-y-8">
        <div className="text-center space-y-1">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#616365]">
            Complete The Look
          </span>
          <h2 className="font-serif-display text-2xl sm:text-3xl font-normal text-black">
            Recommended Garments
          </h2>
        </div>

        <ProductGrid
          products={fallbackRelated}
          onNavigate={onNavigate}
          onQuickView={onQuickView}
          columns={4}
        />
      </section>
    </div>
  );
};
