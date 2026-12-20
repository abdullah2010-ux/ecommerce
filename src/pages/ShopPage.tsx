import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'motion/react';
import { Filter, SlidersHorizontal, Search, X, Check, RotateCcw } from 'lucide-react';
import { getProducts } from '../services/productService';
import { PRODUCTS as FALLBACK_PRODUCTS } from '../data/products';
import { ProductGrid } from '../components/products/ProductGrid';
import { Product, ProductCategory } from '../types';

interface ShopPageProps {
  onNavigate: (path: string) => void;
  onQuickView: (product: Product) => void;
  initialCategory?: string;
  initialSearch?: string;
}

export const ShopPage: React.FC<ShopPageProps> = ({
  onNavigate,
  onQuickView,
  initialCategory,
  initialSearch,
}) => {
  const [productsList, setProductsList] = useState<Product[]>(FALLBACK_PRODUCTS);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<string>(
    initialCategory || 'all'
  );
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch || '');
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'newest'>(
    'featured'
  );
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;
    getProducts().then((data) => {
      if (isMounted) {
        setProductsList(data);
        setLoading(false);
      }
    });
    return () => { isMounted = false; };
  }, []);

  useEffect(() => {
    if (initialCategory) setSelectedCategory(initialCategory);
    if (initialSearch !== undefined) setSearchQuery(initialSearch);
  }, [initialCategory, initialSearch]);


  const categories = [
    { id: 'all', label: 'All Collection' },
    { id: 'women', label: 'Women' },
    { id: 'men', label: 'Men' },
    { id: 'accessories', label: 'Accessories' },
    { id: 'fragrances', label: 'Fragrances' },
  ];

  const allSizes = ['38', '40', '42', '44', '46', 'S', 'M', 'L', 'XL', 'One Size'];

  const allColors = [
    { name: 'Onyx Black', hex: '#111111' },
    { name: 'Charcoal', hex: '#333336' },
    { name: 'Optic White', hex: '#FFFFFF' },
    { name: 'Sand', hex: '#D2B48C' },
    { name: 'Titanium Grey', hex: '#888888' },
  ];

  const handleSizeToggle = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const handleColorToggle = (colorName: string) => {
    setSelectedColors((prev) =>
      prev.includes(colorName)
        ? prev.filter((c) => c !== colorName)
        : [...prev, colorName]
    );
  };

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedSubCategory('all');
    setSearchQuery('');
    setSelectedSizes([]);
    setSelectedColors([]);
    setSortBy('featured');
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return productsList.filter((product) => {
      // Category match
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }

      // Subcategory match when women category is selected
      if (selectedCategory === 'women' && selectedSubCategory !== 'all') {
        const text = (
          product.name +
          ' ' +
          product.description +
          ' ' +
          (product.details ? product.details.join(' ') : '') +
          ' ' +
          (product.fabric || '')
        ).toLowerCase();

        const has3Piece =
          text.includes('3-piece') ||
          text.includes('3 piece') ||
          text.includes('three-piece') ||
          text.includes('dupatta');

        if (selectedSubCategory === '2-piece') {
          const has2Piece =
            text.includes('2-piece') ||
            text.includes('2 piece') ||
            text.includes('co-ord') ||
            text.includes('two-piece') ||
            !has3Piece;
          if (!has2Piece) return false;
        } else if (selectedSubCategory === '3-piece') {
          if (!has3Piece) return false;
        }
      }

      // Subcategory match when men category is selected
      if (selectedCategory === 'men' && selectedSubCategory !== 'all') {
        if (selectedSubCategory === 'wash-and-wear') {
          const text = (
            product.name +
            ' ' +
            product.description +
            ' ' +
            (product.details ? product.details.join(' ') : '') +
            ' ' +
            (product.fabric || '')
          ).toLowerCase();

          const isWashWear =
            text.includes('wash') ||
            text.includes('wear') ||
            text.includes('qamees') ||
            text.includes('cotton') ||
            text.includes('poplin') ||
            text.includes('linen') ||
            text.includes('wool') ||
            text.includes('shirt') ||
            text.includes('trouser') ||
            text.includes('suit');

          if (!isWashWear) return false;
        }
      }

      // Search match
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = product.name.toLowerCase().includes(q);
        const matchCat = product.category.toLowerCase().includes(q);
        const matchDesc = product.description.toLowerCase().includes(q);
        if (!matchName && !matchCat && !matchDesc) return false;
      }

      // Sizes match
      if (selectedSizes.length > 0) {
        const hasSize = product.sizes.some((s) => selectedSizes.includes(s));
        if (!hasSize) return false;
      }

      // Colors match
      if (selectedColors.length > 0) {
        const hasColor = product.colors.some((c) =>
          selectedColors.includes(c.name)
        );
        if (!hasColor) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return (a.sequence ?? 0) - (b.sequence ?? 0); // featured default by sequence
    });
  }, [productsList, selectedCategory, selectedSubCategory, searchQuery, selectedSizes, selectedColors, sortBy]);

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Page Title Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#e2e2e4] pb-8">
        <div>
          <span className="text-xs font-semibold tracking-widest uppercase text-[#616365]">
            DHR Atelier Catalogue
          </span>
          <h1 className="font-serif-display text-4xl sm:text-6xl font-normal text-black mt-2">
            {selectedCategory === 'all'
              ? 'All Collections'
              : categories.find((c) => c.id === selectedCategory)?.label}
          </h1>
        </div>

        <p className="text-sm text-[#616365] font-light max-w-xs">
          Showing {filteredProducts.length} of {productsList.length} curated handcrafted items.
        </p>
      </div>

      {/* Filter Category Tabs & Controls Bar */}
      <div className="space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Category Pill Buttons */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setSelectedSubCategory('all');
                }}
                className={`px-4 py-2.5 text-xs font-medium tracking-wider uppercase rounded-full whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-black text-white shadow-sm'
                    : 'bg-[#eeedf7] text-[#1a1b22] hover:bg-[#e3e1ec]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search, Sort & Drawer Toggle */}
          <div className="flex items-center gap-3">
            {/* Quick Search */}
            <div className="relative flex-1 sm:w-64">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search catalogue..."
                className="w-full bg-[#eeedf7] rounded-full py-2 px-4 pr-9 text-xs text-black placeholder:text-[#616365] focus:outline-none focus:ring-1 focus:ring-black transition-all"
              />
              {searchQuery ? (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black"
                >
                  <X size={14} />
                </button>
              ) : (
                <Search
                  size={14}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#616365]"
                />
              )}
            </div>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#eeedf7] text-black text-xs font-medium tracking-wider uppercase py-2 px-4 rounded-full border-none focus:ring-1 focus:ring-black cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest Arrivals</option>
            </select>

            {/* Filter Drawer Trigger */}
            <button
              onClick={() => setIsFilterDrawerOpen(true)}
              className="px-4 py-2 bg-black text-white text-xs font-medium tracking-wider uppercase rounded-full flex items-center gap-2 hover:bg-neutral-800 transition-colors"
            >
              <SlidersHorizontal size={14} />
              <span className="hidden sm:inline">Filters</span>
              {(selectedSizes.length > 0 || selectedColors.length > 0) && (
                <span className="w-2 h-2 rounded-full bg-amber-400" />
              )}
            </button>
          </div>
        </div>

        {/* Sub-categories for Women */}
        {selectedCategory === 'women' && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 overflow-x-auto pt-1 pb-1 scrollbar-none"
          >
            <button
              onClick={() => setSelectedSubCategory('all')}
              className={`px-4 py-2.5 text-xs font-medium tracking-wider uppercase rounded-full whitespace-nowrap transition-all ${
                selectedSubCategory === 'all'
                  ? 'bg-black text-white shadow-sm'
                  : 'bg-[#eeedf7] text-[#1a1b22] hover:bg-[#e3e1ec]'
              }`}
            >
              All Women
            </button>
            <button
              onClick={() => setSelectedSubCategory('2-piece')}
              className={`px-4 py-2.5 text-xs font-medium tracking-wider uppercase rounded-full whitespace-nowrap transition-all ${
                selectedSubCategory === '2-piece'
                  ? 'bg-black text-white shadow-sm'
                  : 'bg-[#eeedf7] text-[#1a1b22] hover:bg-[#e3e1ec]'
              }`}
            >
              Unstitched 2-Piece
            </button>
            <button
              onClick={() => setSelectedSubCategory('3-piece')}
              className={`px-4 py-2.5 text-xs font-medium tracking-wider uppercase rounded-full whitespace-nowrap transition-all ${
                selectedSubCategory === '3-piece'
                  ? 'bg-black text-white shadow-sm'
                  : 'bg-[#eeedf7] text-[#1a1b22] hover:bg-[#e3e1ec]'
              }`}
            >
              Unstitched 3-Piece
            </button>
          </motion.div>
        )}

        {/* Sub-categories for Men */}
        {selectedCategory === 'men' && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 overflow-x-auto pt-1 pb-1 scrollbar-none"
          >
            <button
              onClick={() => setSelectedSubCategory('all')}
              className={`px-4 py-2.5 text-xs font-medium tracking-wider uppercase rounded-full whitespace-nowrap transition-all ${
                selectedSubCategory === 'all'
                  ? 'bg-black text-white shadow-sm'
                  : 'bg-[#eeedf7] text-[#1a1b22] hover:bg-[#e3e1ec]'
              }`}
            >
              All Men
            </button>
            <button
              onClick={() => setSelectedSubCategory('wash-and-wear')}
              className={`px-4 py-2.5 text-xs font-medium tracking-wider uppercase rounded-full whitespace-nowrap transition-all ${
                selectedSubCategory === 'wash-and-wear'
                  ? 'bg-black text-white shadow-sm'
                  : 'bg-[#eeedf7] text-[#1a1b22] hover:bg-[#e3e1ec]'
              }`}
            >
              Wash & Wear
            </button>
          </motion.div>
        )}
      </div>

      {/* Active Filter Badges */}
      {(selectedSizes.length > 0 || selectedColors.length > 0 || searchQuery || selectedSubCategory !== 'all') && (
        <div className="flex items-center gap-2 flex-wrap pt-2">
          <span className="text-xs text-[#616365] font-medium mr-1">Active Filters:</span>
          {selectedSubCategory !== 'all' && (
            <span className="px-3 py-1 bg-black/10 text-black text-xs rounded-full flex items-center gap-1.5 font-medium">
              Subcategory: {
                selectedSubCategory === '2-piece'
                  ? 'Unstitched 2-Piece'
                  : selectedSubCategory === '3-piece'
                  ? 'Unstitched 3-Piece'
                  : selectedSubCategory === 'wash-and-wear'
                  ? 'Wash & Wear'
                  : selectedSubCategory
              }
              <button onClick={() => setSelectedSubCategory('all')} className="hover:text-red-600">
                <X size={12} />
              </button>
            </span>
          )}
          {searchQuery && (
            <span className="px-3 py-1 bg-black/10 text-black text-xs rounded-full flex items-center gap-1.5">
              "{searchQuery}"
              <button onClick={() => setSearchQuery('')} className="hover:text-red-600">
                <X size={12} />
              </button>
            </span>
          )}
          {selectedSizes.map((size) => (
            <span
              key={size}
              className="px-3 py-1 bg-black/10 text-black text-xs rounded-full flex items-center gap-1.5"
            >
              Size: {size}
              <button onClick={() => handleSizeToggle(size)} className="hover:text-red-600">
                <X size={12} />
              </button>
            </span>
          ))}
          {selectedColors.map((col) => (
            <span
              key={col}
              className="px-3 py-1 bg-black/10 text-black text-xs rounded-full flex items-center gap-1.5"
            >
              Color: {col}
              <button onClick={() => handleColorToggle(col)} className="hover:text-red-600">
                <X size={12} />
              </button>
            </span>
          ))}
          <button
            onClick={resetFilters}
            className="text-xs text-black font-semibold underline hover:text-neutral-600 flex items-center gap-1 ml-2"
          >
            <RotateCcw size={12} />
            <span>Reset All</span>
          </button>
        </div>
      )}

      {/* Main Product Grid */}
      <ProductGrid
        products={filteredProducts}
        onNavigate={onNavigate}
        onQuickView={onQuickView}
        columns={4}
      />

      {/* Filter Sidebar Drawer */}
      {isFilterDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            onClick={() => setIsFilterDrawerOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
          />
          <div className="relative w-full max-w-sm bg-[#fbf8ff] h-full shadow-2xl z-10 flex flex-col p-6 overflow-y-auto">
            <div className="flex items-center justify-between pb-6 border-b border-[#e2e2e4]">
              <h3 className="font-serif-display text-xl font-medium text-black">Filter Garments</h3>
              <button
                onClick={() => setIsFilterDrawerOpen(false)}
                className="p-2 text-gray-500 hover:text-black"
              >
                <X size={20} />
              </button>
            </div>

            <div className="py-6 space-y-8 flex-1">
              {/* Category Filter */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold tracking-widest uppercase text-[#616365]">
                  Category
                </h4>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`w-full text-left py-1.5 px-3 rounded text-xs tracking-wider uppercase font-medium flex items-center justify-between transition-colors ${
                        selectedCategory === cat.id
                          ? 'bg-black text-white'
                          : 'text-black hover:bg-black/5'
                      }`}
                    >
                      <span>{cat.label}</span>
                      {selectedCategory === cat.id && <Check size={14} />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sizes Filter */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold tracking-widest uppercase text-[#616365]">
                  Size
                </h4>
                <div className="flex flex-wrap gap-2">
                  {allSizes.map((size) => {
                    const isSelected = selectedSizes.includes(size);
                    return (
                      <button
                        key={size}
                        onClick={() => handleSizeToggle(size)}
                        className={`w-10 h-10 rounded-full border text-xs font-medium transition-all ${
                          isSelected
                            ? 'bg-black text-white border-black'
                            : 'border-[#c4c7c7] text-black hover:border-black'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Color Filter */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold tracking-widest uppercase text-[#616365]">
                  Color Palette
                </h4>
                <div className="space-y-2">
                  {allColors.map((color) => {
                    const isSelected = selectedColors.includes(color.name);
                    return (
                      <button
                        key={color.name}
                        onClick={() => handleColorToggle(color.name)}
                        className="w-full flex items-center gap-3 py-1.5 px-2 rounded hover:bg-black/5 transition-colors text-left"
                      >
                        <span
                          className="w-5 h-5 rounded-full border border-black/20 shadow-sm flex-shrink-0"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span className="text-xs font-medium text-black flex-1">
                          {color.name}
                        </span>
                        {isSelected && <Check size={14} className="text-black" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#e2e2e4] space-y-3">
              <button
                onClick={() => setIsFilterDrawerOpen(false)}
                className="w-full py-3.5 bg-black text-white text-xs font-semibold tracking-widest uppercase hover:bg-neutral-800 transition-colors"
              >
                Apply Filters ({filteredProducts.length} Results)
              </button>
              <button
                onClick={resetFilters}
                className="w-full py-2.5 text-xs text-[#616365] tracking-widest uppercase hover:text-black transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
