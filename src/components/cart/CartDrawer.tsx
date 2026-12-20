import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Plus, Minus, ArrowRight, Lock } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';

interface CartDrawerProps {
  onNavigate: (path: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onNavigate }) => {
  const { cart, isCartOpen, closeCart, removeItem, updateQuantity, getCartTotal } =
    useCartStore();

  const total = getCartTotal();

  const handleCheckout = () => {
    closeCart();
    onNavigate('/cart');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md bg-[#fbf8ff] h-full shadow-2xl z-10 flex flex-col border-l border-[#e2e2e4]"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-[#e2e2e4]">
              <div className="flex items-center gap-2">
                <h2 className="font-serif-display text-xl font-medium text-black">
                  Shopping Bag
                </h2>
                <span className="text-xs text-[#616365] font-medium">
                  ({cart.reduce((sum, i) => sum + i.quantity, 0)})
                </span>
              </div>
              <button
                onClick={closeCart}
                className="p-2 rounded-full text-gray-500 hover:text-black hover:bg-black/5 transition-colors"
                aria-label="Close cart"
              >
                <X size={20} />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <p className="font-serif-display text-2xl text-black mb-2">
                    Your bag is empty
                  </p>
                  <p className="text-xs text-[#616365] max-w-xs mb-6">
                    Discover our collection of Women, Men, Accessories, and Signature Fragrances.
                  </p>
                  <button
                    onClick={() => {
                      closeCart();
                      onNavigate('/shop');
                    }}
                    className="px-6 py-3 bg-black text-white text-xs tracking-widest uppercase hover:bg-neutral-800 transition-colors"
                  >
                    Explore Collection
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 pb-6 border-b border-[#e2e2e4] group"
                  >
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-20 h-24 object-cover rounded bg-[#f4f2fd] flex-shrink-0"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="font-serif-display text-base text-black font-medium leading-snug">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-gray-400 hover:text-red-600 transition-colors p-1"
                            aria-label="Remove item"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <p className="text-xs text-[#616365] mt-1">
                          Size: {item.selectedSize} • {item.selectedColor.name}
                        </p>
                      </div>

                      <div className="flex justify-between items-center mt-3">
                        <div className="flex items-center border border-[#c4c7c7] rounded">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1.5 text-gray-600 hover:text-black transition-colors"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold text-black">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1.5 text-gray-600 hover:text-black transition-colors"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <span className="font-semibold text-sm text-black">
                          ${item.product.price * item.quantity}.00
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-[#e2e2e4] bg-white space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-[#616365]">Subtotal</span>
                  <span className="font-serif-display text-xl font-semibold text-black">
                    ${total}.00
                  </span>
                </div>
                <p className="text-[11px] text-[#616365]">
                  Taxes and complimentary express shipping calculated at checkout.
                </p>

                <button
                  onClick={handleCheckout}
                  className="w-full py-4 bg-black text-white text-xs font-semibold tracking-widest uppercase hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
                >
                  <span>Proceed to Cart & Checkout</span>
                  <ArrowRight size={16} />
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#616365] pt-1">
                  <Lock size={12} />
                  <span>256-Bit Encrypted Secure Checkout</span>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
