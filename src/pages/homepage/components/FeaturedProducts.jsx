import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../../product-catalog/components/ProductCard';
import Icon from '../../../components/AppIcon';

const FeaturedProducts = ({ products = [], loading = false, onAddToCart, onToggleWishlist }) => {
  if (loading) {
    return (
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8 lg:mb-12">
            <div>
              <h2 className="font-heading font-semibold text-2xl lg:text-3xl text-foreground mb-2">
                Productos Destacados
              </h2>
              <p className="font-body text-muted-foreground">
                Descubre nuestras camisetas más populares
              </p>
            </div>
          </div>

          {/* Loading skeleton */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(4)]?.map((_, index) => (
              <div key={index} className="bg-card border border-border rounded-lg overflow-hidden animate-pulse">
                <div className="aspect-square bg-muted"></div>
                <div className="p-4">
                  <div className="h-4 bg-muted rounded mb-2"></div>
                  <div className="h-3 bg-muted rounded w-1/2 mb-3"></div>
                  <div className="h-5 bg-muted rounded w-1/3"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 lg:mb-12">
          <div className="mb-4 lg:mb-0">
            <h2 className="font-heading font-semibold text-2xl lg:text-3xl text-foreground mb-2">
              Productos Destacados
            </h2>
            <p className="font-body text-muted-foreground max-w-2xl">
              Descubre nuestras camisetas más populares, cuidadosamente seleccionadas por su calidad y diseño excepcional.
            </p>
          </div>
          
          <Link
            to="/product-catalog"
            className="inline-flex items-center text-accent hover:text-accent/80 font-heading font-medium transition-colors duration-200"
          >
            Ver Todos
            <Icon name="ArrowRight" size={16} className="ml-2" />
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products?.map((product) => (
            <ProductCard
              key={product?.id}
              product={product}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              viewMode="grid"
            />
          ))}
        </div>

        {/* Call to Action */}
        {products?.length > 0 && (
          <div className="text-center mt-8 lg:mt-12">
            <div className="max-w-md mx-auto space-y-4">
              <p className="font-body text-muted-foreground">
                ¿No encuentras lo que buscas? Explora toda nuestra colección
              </p>
              <Link
                to="/product-catalog"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md font-heading font-medium transition-colors duration-200"
              >
                <Icon name="Grid3X3" size={18} className="mr-2" />
                Ver Catálogo Completo
              </Link>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && products?.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Package" size={24} className="text-muted-foreground" />
            </div>
            <h3 className="font-heading font-medium text-lg text-foreground mb-2">
              No hay productos destacados disponibles
            </h3>
            <p className="font-body text-muted-foreground mb-6">
              Estamos actualizando nuestra selección. Vuelve pronto para ver nuestras novedades.
            </p>
            <Link
              to="/product-catalog"
              className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md font-heading font-medium transition-colors duration-200"
            >
              Explorar Catálogo
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;