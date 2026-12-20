import React, { useState } from 'react';
import { ShoppingBag, Search, Menu, X, ArrowRight, User, LogOut, ChevronDown, ShieldCheck } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { Modal } from '../ui/Modal';
import { AuthModal } from '../ui/AuthModal';
import { PRODUCTS } from '../../data/products';
import { useAuth } from '../../context/AuthContext';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const { user, isAdmin, signOut } = useAuth();

  const getItemCount = useCartStore((state) => state.getItemCount);
  const toggleCart = useCartStore((state) => state.toggleCart);

  const itemCount = getItemCount();

  const handleSignOut = async () => {
    setIsUserMenuOpen(false);
    await signOut();
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Cart', path: '/cart' },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchOpen(false);
      onNavigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const searchResults = searchQuery.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 4)
    : [];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 h-20 bg-[#fbf8ff]/80 backdrop-blur-xl border-b border-[#e2e2e4]/50 transition-all duration-300">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between relative">
          {/* Left: Nav Links (Desktop) or Mobile Menu Toggle */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-black hover:opacity-70 transition-opacity"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            <nav className="hidden lg:flex items-center gap-8 text-xs font-semibold tracking-widest uppercase">
              {navLinks.map((link) => {
                const isActive = currentPath === link.path;
                return (
                  <button
                    key={link.path}
                    onClick={() => onNavigate(link.path)}
                    className={`relative py-2 transition-colors ${
                      isActive ? 'text-black font-bold' : 'text-[#616365] hover:text-black'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-black" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Center: Brand Logo - Absolutely Centered */}
          <button
            onClick={() => onNavigate('/')}
            className="absolute left-1/2 -translate-x-1/2 font-serif-display text-2xl sm:text-3xl tracking-tighter text-black font-semibold uppercase hover:opacity-90 transition-opacity"
          >
            DHR
          </button>

          {/* Right: Actions */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-black hover:opacity-70 transition-opacity flex items-center gap-2"
              aria-label="Search"
            >
              <Search size={20} />
              <span className="hidden md:inline text-xs tracking-widest uppercase text-[#616365]">Search</span>
            </button>

            <button
              onClick={toggleCart}
              className="p-2 text-black hover:opacity-70 transition-opacity relative group"
              aria-label="Shopping Bag"
            >
              <ShoppingBag size={20} />
              {itemCount > 0 && (
                <span className="absolute top-1 right-0.5 w-4 h-4 bg-black text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Signed-in WhatsApp DP style Profile Avatar Icon */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="w-9 h-9 rounded-full bg-neutral-900 hover:bg-black text-white font-bold text-xs uppercase flex items-center justify-center shadow-sm border border-neutral-300 ring-2 ring-transparent hover:ring-black/20 transition-all duration-200 cursor-pointer relative group"
                  aria-label="User Account Menu"
                >
                  {/* User Initial */}
                  <span>
                    {user.email ? user.email.trim()[0].toUpperCase() : 'U'}
                  </span>
                  
                  {/* WhatsApp DP style Active Status Dot */}
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full" />
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-60 bg-white border border-[#e2e2e4] rounded-xl shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="px-4 py-3 border-b border-[#e2e2e4]/60 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-neutral-900 text-white font-bold text-xs flex items-center justify-center shrink-0">
                        {user.email ? user.email.trim()[0].toUpperCase() : 'U'}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] text-[#616365] font-semibold uppercase tracking-wider">Signed in</p>
                        <p className="text-xs text-black font-semibold truncate">{user.email}</p>
                      </div>
                    </div>
                    {isAdmin && (
                      <button
                        onClick={() => {
                          setIsUserMenuOpen(false);
                          onNavigate('/admin');
                        }}
                        className="w-full text-left px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-black hover:bg-neutral-100 flex items-center justify-between transition-colors border-b border-[#e2e2e4]/60 cursor-pointer"
                      >
                        <span className="flex items-center gap-2">
                          <ShieldCheck size={14} className="text-emerald-600" />
                          Admin Dashboard
                        </span>
                        <ArrowRight size={12} className="text-neutral-400" />
                      </button>
                    )}
                    <button
                      onClick={handleSignOut}
                      className="w-full text-left px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-rose-600 hover:bg-rose-50 flex items-center justify-between transition-colors cursor-pointer mt-1"
                    >
                      <span className="flex items-center gap-2">
                        <LogOut size={14} />
                        Sign Out
                      </span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="px-4 py-1.5 bg-white text-black border border-black hover:bg-black hover:text-white transition-all duration-200 text-xs font-semibold tracking-widest uppercase rounded-full cursor-pointer shadow-xs"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col bg-[#fbf8ff] p-6 pt-24 overflow-y-auto">
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-6 right-6 p-2 text-black"
          >
            <X size={24} />
          </button>

          <div className="flex flex-col gap-6 text-xl font-serif-display text-black mt-4">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onNavigate(link.path);
                }}
                className="text-left border-b border-[#e2e2e4] pb-4 flex items-center justify-between"
              >
                <span>{link.name}</span>
                <ArrowRight size={18} className="text-[#616365]" />
              </button>
            ))}
          </div>

          <div className="mt-auto pt-10 text-xs text-[#616365] tracking-widest uppercase space-y-2">
            <p>DHR Atelier Collection</p>
            <p>© 2026 DHR. All rights reserved.</p>
          </div>
        </div>
      )}

      {/* Search Modal */}
      <Modal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} title="Search Collection">
        <form onSubmit={handleSearchSubmit} className="flex gap-2 mb-6">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search suits, shirts, leather shoes..."
            className="flex-1 minimal-input py-3 text-lg font-serif-display focus:outline-none"
            autoFocus
          />
          <button
            type="submit"
            className="px-6 py-3 bg-black text-white text-xs tracking-widest uppercase hover:bg-neutral-800 transition-colors"
          >
            Search
          </button>
        </form>

        {searchResults.length > 0 && (
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#616365]">Suggested Garments</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {searchResults.map((product) => (
                <div
                  key={product.id}
                  onClick={() => {
                    setIsSearchOpen(false);
                    onNavigate(`/product/${product.id}`);
                  }}
                  className="flex gap-3 items-center p-2 rounded-lg hover:bg-black/5 cursor-pointer transition-colors border border-transparent hover:border-[#e2e2e4]"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-14 h-16 object-cover rounded bg-[#f4f2fd]"
                  />
                  <div>
                    <h5 className="font-serif-display text-sm text-black">{product.name}</h5>
                    <p className="text-xs text-[#616365]">${product.price}.00</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </>
  );
};
