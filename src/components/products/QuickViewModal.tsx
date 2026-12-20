import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Product, ProductColor } from '../../types';
import { useCartStore } from '../../store/useCartStore';
import { Button } from '../ui/Button';
import { ShoppingBag, Check, ArrowRight } from 'lucide-react';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  isOpen,
  onClose,
  onNavigate,
}) => {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState(
    product.sizes[0] || 'M'
  );
  const [selectedColor, setSelectedColor] = useState<ProductColor>(
    product.colors[0] || { name: 'Black', hex: '#111111' }
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const addItem = useCartStore((state) => state.addItem);

  const handleAdd = () => {
    addItem(product, selectedSize, selectedColor, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1200);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-4xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Product image */}
        <div className="aspect-[4/5] bg-[#f4f2fd] rounded-xl overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Details & Selection */}
        <div className="space-y-6">
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold tracking-widest uppercase text-[#616365]">
                {product.category}
              </span>
              {product.sequence !== undefined && (
                <span className="text-[10px] font-mono text-neutral-400 tracking-wider">
                  #SEQ-{String(product.sequence).padStart(2, '0')}
                </span>
              )}
            </div>
            <h3 className="font-serif-display text-2xl font-normal text-black">
              {product.name}
            </h3>
            <p className="font-serif-display text-xl font-semibold text-black">
              ${product.price}.00
            </p>
          </div>

          <p className="text-xs text-[#616365] font-light leading-relaxed line-clamp-3">
            {product.description}
          </p>

          {/* Color */}
          <div className="space-y-2">
            <span className="text-xs font-semibold tracking-widest uppercase text-black">
              Color: {selectedColor.name}
            </span>
            <div className="flex items-center gap-2">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setSelectedColor(c)}
                  className={`w-7 h-7 rounded-full border-2 transition-transform ${
                    selectedColor.name === c.name
                      ? 'border-black scale-110'
                      : 'border-transparent'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="space-y-2">
            <span className="text-xs font-semibold tracking-widest uppercase text-black">
              Size
            </span>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  className={`px-3 py-1.5 text-xs font-semibold uppercase border ${
                    selectedSize === s
                      ? 'bg-black text-white border-black'
                      : 'border-[#c4c7c7] text-black hover:border-black'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3 pt-2">
            <Button
              onClick={handleAdd}
              fullWidth
              disabled={added}
              icon={added ? <Check size={18} /> : <ShoppingBag size={18} />}
            >
              {added ? 'Added To Bag' : 'Add To Bag'}
            </Button>

            <button
              onClick={() => {
                onClose();
                onNavigate(`/product/${product.id}`);
              }}
              className="w-full text-center text-xs font-semibold tracking-widest uppercase text-[#616365] hover:text-black transition-colors flex items-center justify-center gap-1 py-1"
            >
              <span>View Complete Garment Page</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
