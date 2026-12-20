import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Trash2, Plus, Minus, ArrowRight, Lock, CheckCircle2, ShieldCheck, ArrowLeft } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';

interface CartPageProps {
  onNavigate: (path: string) => void;
}

export const CartPage: React.FC<CartPageProps> = ({ onNavigate }) => {
  const { cart, removeItem, updateQuantity, getCartTotal, clearCart } = useCartStore();
  const [discountCode, setDiscountCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [discountMsg, setDiscountMsg] = useState('');
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);

  // Form fields for checkout modal
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card' | 'wallet'>('cod');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [walletPhone, setWalletPhone] = useState('');
  const [walletProvider, setWalletProvider] = useState<'easypaisa' | 'jazzcash'>('easypaisa');

  const subtotal = getCartTotal();
  const discountAmount = (subtotal * appliedDiscount) / 100;
  const shipping = subtotal > 500 || subtotal === 0 ? 0 : 25;
  const grandTotal = Math.max(0, subtotal - discountAmount + shipping);

  const handleApplyDiscount = (e: React.FormEvent) => {
    e.preventDefault();
    if (discountCode.trim().toUpperCase() === 'DHR20' || discountCode.trim().toUpperCase() === 'LUXE20') {
      setAppliedDiscount(20);
      setDiscountMsg('20% VIP Private Discount Applied');
    } else if (discountCode.trim().toUpperCase() === 'VIP10') {
      setAppliedDiscount(10);
      setDiscountMsg('10% Welcome Discount Applied');
    } else {
      setDiscountMsg('Invalid promotional code');
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOrderPlaced(true);
    setTimeout(() => {
      clearCart();
    }, 1500);
  };

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Page Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#e2e2e4] pb-6">
        <div>
          <button
            onClick={() => onNavigate('/shop')}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#616365] hover:text-black transition-colors mb-2"
          >
            <ArrowLeft size={14} />
            <span>Continue Shopping</span>
          </button>
          <h1 className="font-serif-display text-3xl sm:text-5xl font-normal text-black">
            Your Shopping Bag
          </h1>
        </div>
        <p className="text-xs font-semibold tracking-widest uppercase text-[#616365]">
          {cart.reduce((s, i) => s + i.quantity, 0)} Items in Bag
        </p>
      </div>

      {cart.length === 0 && !isOrderPlaced ? (
        <div className="py-20 text-center flex flex-col items-center justify-center space-y-6 max-w-md mx-auto">
          <p className="font-serif-display text-3xl text-black">Your bag is currently empty</p>
          <p className="text-sm text-[#616365] font-light leading-relaxed">
            Explore our handcrafted tailored suits, signature qamees, and footwear collections.
          </p>
          <Button onClick={() => onNavigate('/shop')} size="lg">
            Explore Atelier Collection
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Cart Product Items */}
          <div className="lg:col-span-7 space-y-6">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-6 p-6 bg-white rounded-2xl border border-[#e2e2e4] shadow-sm hover:border-[#c4c7c7] transition-all"
              >
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-24 h-32 sm:w-32 sm:h-40 object-cover rounded-lg bg-[#f4f2fd] flex-shrink-0"
                />

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="font-serif-display text-lg sm:text-xl font-medium text-black">
                        {item.product.name}
                      </h3>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-gray-400 hover:text-red-600 transition-colors p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <p className="text-xs text-[#616365] mt-1">
                      Size: <span className="font-semibold text-black">{item.selectedSize}</span> • Color:{' '}
                      <span className="font-semibold text-black">{item.selectedColor.name}</span>
                    </p>
                    <p className="text-xs text-[#616365] mt-0.5">
                      Fabric: {item.product.fabric}
                    </p>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-[#e2e2e4]/50">
                    {/* Quantity Selector */}
                    <div className="flex items-center border border-[#c4c7c7] rounded">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1.5 text-gray-600 hover:text-black transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-xs font-semibold text-black">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1.5 text-gray-600 hover:text-black transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <span className="font-serif-display text-lg font-semibold text-black">
                      ${item.product.price * item.quantity}.00
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Order Summary & Checkout */}
          <div className="lg:col-span-5 space-y-6 sticky top-28">
            <div className="p-8 bg-white rounded-2xl border border-[#e2e2e4] shadow-sm space-y-6">
              <h2 className="font-serif-display text-2xl font-medium text-black">
                Order Summary
              </h2>

              {/* Discount Code Form */}
              <form onSubmit={handleApplyDiscount} className="flex gap-2">
                <input
                  type="text"
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value)}
                  placeholder="Gift code (e.g. DHR20)"
                  className="flex-1 bg-[#eeedf7] rounded px-4 py-2.5 text-xs text-black uppercase placeholder:normal-case placeholder:text-[#616365] focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-black text-white text-xs font-semibold uppercase tracking-wider hover:bg-neutral-800 transition-colors"
                >
                  Apply
                </button>
              </form>
              {discountMsg && (
                <p
                  className={`text-xs font-medium ${
                    appliedDiscount > 0 ? 'text-emerald-600' : 'text-red-500'
                  }`}
                >
                  {discountMsg}
                </p>
              )}

              {/* Price Breakdown */}
              <div className="space-y-3 text-xs text-[#616365] border-t border-b border-[#e2e2e4] py-4 font-light">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-black">${subtotal}.00</span>
                </div>
                {appliedDiscount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>VIP Promotional Discount ({appliedDiscount}%)</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Express Global Shipping</span>
                  <span className="font-semibold text-black">
                    {shipping === 0 ? 'FREE (Over $500)' : `$${shipping}.00`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax</span>
                  <span>Calculated at checkout</span>
                </div>
              </div>

              <div className="flex justify-between items-baseline pt-2">
                <span className="font-serif-display text-xl text-black">Total</span>
                <span className="font-serif-display text-3xl font-semibold text-black">
                  ${grandTotal.toFixed(2)}
                </span>
              </div>

              <Button
                onClick={() => setIsCheckoutModalOpen(true)}
                size="lg"
                fullWidth
                icon={<ArrowRight size={18} />}
              >
                Proceed To Secure Checkout
              </Button>

              <div className="flex items-center justify-center gap-2 text-xs text-[#616365] pt-2">
                <Lock size={14} className="text-black" />
                <span>Encrypted 256-Bit SSL Atelier Checkout</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Express Checkout Modal Simulation */}
      <Modal
        isOpen={isCheckoutModalOpen}
        onClose={() => setIsCheckoutModalOpen(false)}
        title="Checkout"
      >
        {isOrderPlaced ? (
          <div className="py-12 text-center space-y-6">
            <CheckCircle2 size={64} className="mx-auto text-emerald-500 animate-bounce" />
            <h3 className="font-serif-display text-3xl text-black">Order Confirmed</h3>
            <p className="text-sm text-[#616365] max-w-md mx-auto leading-relaxed">
              Thank you for choosing DHR Atelier. Your order confirmation and private tracking details have been sent to <strong className="text-black">{email || 'your email'}</strong>.
            </p>
            <Button onClick={() => { setIsCheckoutModalOpen(false); setIsOrderPlaced(false); onNavigate('/'); }}>
              Return to Homepage
            </Button>
          </div>
        ) : (
          <form onSubmit={handlePlaceOrder} className="space-y-6">
            {/* Customer & Shipping Information */}
            <div className="space-y-4">
              <span className="text-xs font-semibold tracking-widest uppercase text-[#616365] block border-b border-[#e2e2e4] pb-2">
                1. Shipping Address
              </span>
              <div>
                <label className="text-xs font-semibold uppercase text-black block mb-1">Email or Mobile Number *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="sir@luxurygentleman.com"
                  className="w-full minimal-input py-2 text-sm text-black"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold uppercase text-black block mb-1">First Name *</label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Arthur"
                    className="w-full minimal-input py-2 text-sm text-black"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase text-black block mb-1">Last Name *</label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Pemberton"
                    className="w-full minimal-input py-2 text-sm text-black"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase text-black block mb-1">Shipping Address *</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street Address, Apartment, Suite"
                  className="w-full minimal-input py-2 text-sm text-black"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold uppercase text-black block mb-1">City *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Lahore / Karachi / Islamabad"
                    className="w-full minimal-input py-2 text-sm text-black"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase text-black block mb-1">ZIP / Postal Code</label>
                  <input
                    type="text"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    placeholder="54000"
                    className="w-full minimal-input py-2 text-sm text-black"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-4 pt-2">
              <span className="text-xs font-semibold tracking-widest uppercase text-[#616365] block border-b border-[#e2e2e4] pb-2">
                2. Select Payment Method
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Cash on Delivery */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-3.5 border rounded-xl text-left transition-all flex flex-col justify-between ${
                    paymentMethod === 'cod'
                      ? 'border-black bg-neutral-50 ring-1 ring-black'
                      : 'border-[#e2e2e4] hover:border-neutral-400 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-2">
                    <span className="w-4 h-4 rounded-full border flex items-center justify-center border-neutral-400">
                      {paymentMethod === 'cod' && <span className="w-2 h-2 rounded-full bg-black" />}
                    </span>
                    <span className="text-[10px] font-bold tracking-wider uppercase text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                      Popular
                    </span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-black uppercase tracking-wider">Cash on Delivery</p>
                    <p className="text-[10px] text-[#616365] mt-0.5">Pay with cash upon arrival</p>
                  </div>
                </button>

                {/* Credit or Debit Card */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3.5 border rounded-xl text-left transition-all flex flex-col justify-between ${
                    paymentMethod === 'card'
                      ? 'border-black bg-neutral-50 ring-1 ring-black'
                      : 'border-[#e2e2e4] hover:border-neutral-400 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-2">
                    <span className="w-4 h-4 rounded-full border flex items-center justify-center border-neutral-400">
                      {paymentMethod === 'card' && <span className="w-2 h-2 rounded-full bg-black" />}
                    </span>
                    <span className="text-[10px] font-semibold text-neutral-500 uppercase">Visa/MC</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-black uppercase tracking-wider">Credit / Debit Card</p>
                    <p className="text-[10px] text-[#616365] mt-0.5">Secure card checkout</p>
                  </div>
                </button>

                {/* Easypaisa or JazzCash */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('wallet')}
                  className={`p-3.5 border rounded-xl text-left transition-all flex flex-col justify-between ${
                    paymentMethod === 'wallet'
                      ? 'border-black bg-neutral-50 ring-1 ring-black'
                      : 'border-[#e2e2e4] hover:border-neutral-400 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-2">
                    <span className="w-4 h-4 rounded-full border flex items-center justify-center border-neutral-400">
                      {paymentMethod === 'wallet' && <span className="w-2 h-2 rounded-full bg-black" />}
                    </span>
                    <span className="text-[10px] font-bold text-emerald-600 uppercase">Mobile</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-black uppercase tracking-wider">Easypaisa / JazzCash</p>
                    <p className="text-[10px] text-[#616365] mt-0.5">Instant mobile wallet</p>
                  </div>
                </button>
              </div>

              {/* Conditional Payment Method Details */}
              {paymentMethod === 'cod' && (
                <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-[#616365] space-y-1">
                  <p className="font-semibold text-black">Cash on Delivery selected</p>
                  <p className="text-[11px]">
                    Please ensure you have exact cash available (${grandTotal.toFixed(2)}) when the courier delivers your parcel.
                  </p>
                </div>
              )}

              {paymentMethod === 'card' && (
                <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-xl space-y-3">
                  <div>
                    <label className="text-[10px] font-semibold uppercase text-black block mb-1">Card Number *</label>
                    <input
                      type="text"
                      required
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="4000 0000 0000 0000"
                      className="w-full bg-white border border-[#e2e2e4] rounded px-3 py-2 text-xs font-mono text-black focus:outline-none focus:border-black"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] font-semibold uppercase text-black block mb-1">Expiry (MM/YY) *</label>
                      <input
                        type="text"
                        required
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="12/28"
                        className="w-full bg-white border border-[#e2e2e4] rounded px-3 py-2 text-xs font-mono text-black focus:outline-none focus:border-black"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold uppercase text-black block mb-1">CVC / CVV *</label>
                      <input
                        type="password"
                        maxLength={4}
                        required
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        placeholder="123"
                        className="w-full bg-white border border-[#e2e2e4] rounded px-3 py-2 text-xs font-mono text-black focus:outline-none focus:border-black"
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'wallet' && (
                <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-xl space-y-3">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setWalletProvider('easypaisa')}
                      className={`flex-1 py-2 text-xs font-semibold uppercase tracking-wider rounded border transition-all ${
                        walletProvider === 'easypaisa'
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-white text-neutral-700 border-neutral-300'
                      }`}
                    >
                      Easypaisa
                    </button>
                    <button
                      type="button"
                      onClick={() => setWalletProvider('jazzcash')}
                      className={`flex-1 py-2 text-xs font-semibold uppercase tracking-wider rounded border transition-all ${
                        walletProvider === 'jazzcash'
                          ? 'bg-rose-600 text-white border-rose-600'
                          : 'bg-white text-neutral-700 border-neutral-300'
                      }`}
                    >
                      JazzCash
                    </button>
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold uppercase text-black block mb-1">
                      {walletProvider === 'easypaisa' ? 'Easypaisa' : 'JazzCash'} Mobile Account Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={walletPhone}
                      onChange={(e) => setWalletPhone(e.target.value)}
                      placeholder="03XX XXXXXXX"
                      className="w-full bg-white border border-[#e2e2e4] rounded px-3 py-2 text-xs font-mono text-black focus:outline-none focus:border-black"
                    />
                  </div>
                  <p className="text-[10px] text-[#616365]">
                    You will receive a USSD payment approval prompt on your mobile phone after clicking Complete Order.
                  </p>
                </div>
              )}
            </div>

            <div className="pt-4 space-y-3">
              <Button type="submit" size="lg" fullWidth>
                Complete Order (${grandTotal.toFixed(2)})
              </Button>
              <p className="text-[11px] text-[#616365] text-center">
                By clicking Complete Order, you agree to LUXE Atelier terms of service and private delivery policies.
              </p>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};
