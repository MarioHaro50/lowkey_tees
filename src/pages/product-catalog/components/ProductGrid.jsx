import React from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ 
  products, 
  viewMode, 
  onAddToCart, 
  onToggleWishlist, 
  wishlistItems = [],
  loading = false 
}) => {
  if (loading) {
    return (
      <div className="p-6">
        <div className={`grid gap-6 ${
          viewMode === 'grid' ?'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5' :'grid-cols-1'
        }`}>
          {[...Array(12)]?.map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className={`bg-muted rounded-lg ${
                viewMode === 'grid' ? 'aspect-square mb-4' : 'h-24 mb-4'
              }`} />
              <div className="space-y-2">
                <div className="h-4 bg-muted rounded w-3/4" />
                <div className="h-3 bg-muted rounded w-1/2" />
                <div className="h-4 bg-muted rounded w-1/3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (products?.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-6">
        <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
          <svg
            className="w-12 h-12 text-muted-foreground"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
          No se encontraron productos
        </h3>
        <p className="text-muted-foreground text-center max-w-md">
          No hay productos que coincidan con tus filtros actuales. 
          Intenta ajustar los criterios de búsqueda o eliminar algunos filtros.
        </p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className={`grid gap-6 ${
        viewMode === 'grid' ?'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5' :'grid-cols-1 max-w-4xl mx-auto'
      }`}>
        {products?.map((product) => (
          <ProductCard
            key={product?.id}
            product={product}
            viewMode={viewMode}
            onAddToCart={onAddToCart}
            onToggleWishlist={onToggleWishlist}
            isInWishlist={wishlistItems?.includes(product?.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;