import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, Box, ShoppingBag } from 'lucide-react';
import { Product } from '../../types';
import { useCartStore } from '../../store/useCartStore';

interface ProductCardProps {
  product: Product;
  onNavigate: (path: string) => void;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onNavigate,
  onQuickView,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const primaryImage = product.images[0];
  const secondaryImage = product.images[1] || product.images[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product, product.sizes[0] || 'M', product.colors[0], 1);
  };

  const handleQuickViewClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onQuickView) {
      onQuickView(product);
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onNavigate(`/product/${product.id}`)}
      className="group relative flex flex-col cursor-pointer bg-white border border-[#e8e7f1] hover:border-[#747878]/40 transition-all duration-500 rounded-xl overflow-hidden"
    >
      {/* Image Wrapper */}
      <div className="relative aspect-[4/5] bg-[#f4f2fd] overflow-hidden w-full">
        <img
          src={isHovered ? secondaryImage : primaryImage}
          alt={product.name}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 items-start">
          {product.isNew && (
            <span className="bg-black text-white text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-none shadow-sm">
              New Arrival
            </span>
          )}
          {product.has3DModel && (
            <span className="glass-panel text-black text-[10px] font-bold tracking-wider uppercase px-2 py-1 rounded-full flex items-center gap-1 shadow-sm">
              <Box size={12} />
              3D View
            </span>
          )}
        </div>

        {/* Hover Quick Action Overlay */}
        <div className="absolute inset-x-3 bottom-3 z-10 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-300 ease-out flex gap-2">
          {onQuickView && (
            <button
              onClick={handleQuickViewClick}
              className="flex-1 glass-panel text-black hover:bg-black hover:text-white py-2.5 px-3 text-xs font-medium tracking-wider uppercase flex items-center justify-center gap-1.5 transition-colors shadow-lg"
            >
              <Eye size={14} />
              Quick View
            </button>
          )}
          <button
            onClick={handleQuickAdd}
            className="p-2.5 glass-panel text-black hover:bg-black hover:text-white flex items-center justify-center transition-colors shadow-lg"
            title="Add to Bag"
          >
            <ShoppingBag size={16} />
          </button>
        </div>
      </div>

      {/* Info Block */}
      <div className="p-4 flex flex-col flex-grow justify-between gap-1 text-center bg-white">
        <div>
          <span className="text-[11px] text-[#616365] tracking-widest uppercase font-medium">
            {product.category}
          </span>
          <h3 className="font-serif-display text-base font-medium text-black group-hover:text-neutral-600 transition-colors mt-0.5 line-clamp-1">
            {product.name}
          </h3>
        </div>

        <div className="flex items-center justify-center gap-2 mt-1">
          <span className="text-sm font-semibold text-black">
            ${product.price}.00
          </span>
        </div>

        {/* Color preview dots */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex items-center justify-center gap-1 mt-2">
            {product.colors.map((color) => (
              <span
                key={color.name}
                className="w-2.5 h-2.5 rounded-full border border-black/20"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
};
