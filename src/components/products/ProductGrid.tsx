import React from 'react';
import { Product } from '../../types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  onNavigate: (path: string) => void;
  onQuickView?: (product: Product) => void;
  columns?: 2 | 3 | 4;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  onNavigate,
  onQuickView,
  columns = 4,
}) => {
  const columnClasses = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  };

  if (products.length === 0) {
    return (
      <div className="py-20 text-center flex flex-col items-center justify-center border border-dashed border-[#c4c7c7] rounded-2xl">
        <p className="font-serif-display text-2xl text-black mb-2">No garments found</p>
        <p className="text-sm text-[#616365] max-w-md">
          We couldn't find any items matching your selected criteria. Try adjusting your filters or search terms.
        </p>
      </div>
    );
  }

  return (
    <div className={`grid ${columnClasses[columns]} gap-6 sm:gap-8`}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onNavigate={onNavigate}
          onQuickView={onQuickView}
        />
      ))}
    </div>
  );
};
