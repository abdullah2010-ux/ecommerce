import { create } from 'zustand';
import { CartItem, Product, ProductColor } from '../types';

interface CartStore {
  cart: CartItem[];
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (product: Product, selectedSize: string, selectedColor: ProductColor, quantity?: number) => void;
  removeItem: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  cart: [],
  isCartOpen: false,

  openCart: () => set({ isCartOpen: true }),
  closeCart: () => set({ isCartOpen: false }),
  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),

  addItem: (product, selectedSize, selectedColor, quantity = 1) => {
    const itemId = `${product.id}-${selectedSize}-${selectedColor.name}`;
    const existing = get().cart.find((item) => item.id === itemId);

    if (existing) {
      set({
        cart: get().cart.map((item) =>
          item.id === itemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        ),
        isCartOpen: true,
      });
    } else {
      set({
        cart: [
          ...get().cart,
          {
            id: itemId,
            product,
            selectedSize,
            selectedColor,
            quantity,
          },
        ],
        isCartOpen: true,
      });
    }
  },

  removeItem: (cartItemId) => {
    set({
      cart: get().cart.filter((item) => item.id !== cartItemId),
    });
  },

  updateQuantity: (cartItemId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(cartItemId);
      return;
    }
    set({
      cart: get().cart.map((item) =>
        item.id === cartItemId ? { ...item, quantity } : item
      ),
    });
  },

  clearCart: () => set({ cart: [] }),

  getCartTotal: () => {
    return get().cart.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
  },

  getItemCount: () => {
    return get().cart.reduce((total, item) => total + item.quantity, 0);
  },
}));
