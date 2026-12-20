import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/cart/CartDrawer';
import { QuickViewModal } from './components/products/QuickViewModal';
import { IntroAnimation } from './components/ui/IntroAnimation';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { CartPage } from './pages/CartPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { Product } from './types';
import { AuthProvider } from './context/AuthContext';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>('/');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Sync scroll on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPath]);

  // Navigate handler
  const handleNavigate = (path: string) => {
    setCurrentPath(path);
  };

  // Helper to extract path and search params
  const parseRoute = () => {
    const url = new URL(currentPath, 'http://localhost');
    const pathname = url.pathname;
    const searchParams = url.searchParams;

    if (pathname === '/') {
      return <HomePage onNavigate={handleNavigate} onQuickView={setQuickViewProduct} />;
    }

    if (pathname === '/shop') {
      const category = searchParams.get('category') || undefined;
      const search = searchParams.get('search') || undefined;
      return (
        <ShopPage
          onNavigate={handleNavigate}
          onQuickView={setQuickViewProduct}
          initialCategory={category}
          initialSearch={search}
        />
      );
    }

    if (pathname.startsWith('/product/')) {
      const productId = pathname.replace('/product/', '');
      return (
        <ProductDetailsPage
          productId={productId}
          onNavigate={handleNavigate}
          onQuickView={setQuickViewProduct}
        />
      );
    }

    if (pathname === '/cart') {
      return <CartPage onNavigate={handleNavigate} />;
    }

    if (pathname === '/admin') {
      return <AdminDashboardPage onNavigate={handleNavigate} />;
    }

    // Default fallback
    return <HomePage onNavigate={handleNavigate} onQuickView={setQuickViewProduct} />;
  };

  return (
    <AuthProvider>
      {/* Cool Startup Intro Animation */}
      <IntroAnimation />

      <div className="min-h-screen flex flex-col bg-[#fbf8ff] text-[#1a1b22] font-sans">
        {/* Top Navigation Bar */}
        <Navbar currentPath={currentPath} onNavigate={handleNavigate} />

        {/* Main Content Stage with Motion Transitions */}
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPath}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              {parseRoute()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Global Slide-over Cart Drawer */}
        <CartDrawer onNavigate={handleNavigate} />

        {/* Global Quick View Modal */}
        <QuickViewModal
          product={quickViewProduct}
          isOpen={quickViewProduct !== null}
          onClose={() => setQuickViewProduct(null)}
          onNavigate={handleNavigate}
        />

        {/* Footer */}
        <Footer onNavigate={handleNavigate} />
      </div>
    </AuthProvider>
  );
}
