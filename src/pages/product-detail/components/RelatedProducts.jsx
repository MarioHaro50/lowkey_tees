import React from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RelatedProducts = ({ products, currentProductId }) => {
  const filteredProducts = products?.filter(product => product?.id !== currentProductId);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    })?.format(price);
  };

  const renderStars = (rating) => {
    return [...Array(5)]?.map((_, i) => (
      <Icon
        key={i}
        name="Star"
        size={12}
        className={`${
          i < Math.floor(rating)
            ? 'text-accent fill-current' :'text-muted-foreground'
        }`}
      />
    ));
  };

  if (filteredProducts?.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-heading font-semibold text-foreground">
          Productos Relacionados
        </h2>
        <Link 
          to="/product-catalog"
          className="text-accent hover:text-accent/80 text-sm font-medium transition-colors duration-200"
        >
          Ver todos
        </Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredProducts?.slice(0, 4)?.map((product) => (
          <div key={product?.id} className="group">
            <Link to={`/product-detail?id=${product?.id}`} className="block">
              <div className="bg-card border border-border rounded-lg overflow-hidden transition-all duration-200 hover:shadow-md hover:border-accent/20">
                {/* Product Image */}
                <div className="relative aspect-square bg-muted overflow-hidden">
                  <Image
                    src={product?.images?.[0]}
                    alt={product?.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  
                  {/* Discount Badge */}
                  {product?.discount && (
                    <div className="absolute top-2 left-2 bg-destructive text-destructive-foreground text-xs font-medium px-2 py-1 rounded-full">
                      -{product?.discount}%
                    </div>
                  )}

                  {/* Quick Actions */}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 space-y-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-8 h-8 bg-card/80 hover:bg-card"
                      aria-label="Agregar a favoritos"
                    >
                      <Icon name="Heart" size={14} />
                    </Button>
                  </div>

                  {/* Stock Status */}
                  {!product?.inStock && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="text-white text-sm font-medium">Agotado</span>
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-3 space-y-2">
                  <h3 className="font-heading font-medium text-foreground text-sm line-clamp-2 group-hover:text-accent transition-colors duration-200">
                    {product?.name}
                  </h3>

                  {/* Rating */}
                  {product?.rating && (
                    <div className="flex items-center space-x-1">
                      <div className="flex items-center">
                        {renderStars(product?.rating)}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        ({product?.reviewCount})
                      </span>
                    </div>
                  )}

                  {/* Price */}
                  <div className="flex items-center space-x-2">
                    <span className="font-heading font-semibold text-accent text-sm">
                      {formatPrice(product?.price)}
                    </span>
                    {product?.originalPrice && product?.originalPrice > product?.price && (
                      <span className="text-xs text-muted-foreground line-through">
                        {formatPrice(product?.originalPrice)}
                      </span>
                    )}
                  </div>

                  {/* Colors Available */}
                  {product?.colors && product?.colors?.length > 0 && (
                    <div className="flex items-center space-x-1">
                      <span className="text-xs text-muted-foreground">Colores:</span>
                      <div className="flex space-x-1">
                        {product?.colors?.slice(0, 3)?.map((color) => (
                          <div
                            key={color?.id}
                            className="w-3 h-3 rounded-full border border-border"
                            style={{ backgroundColor: color?.hex }}
                            title={color?.name}
                          />
                        ))}
                        {product?.colors?.length > 3 && (
                          <span className="text-xs text-muted-foreground">
                            +{product?.colors?.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
      {/* View All Button */}
      <div className="text-center">
        <Link to="/product-catalog">
          <Button variant="outline" className="w-full sm:w-auto">
            Ver Más Productos
            <Icon name="ArrowRight" size={16} className="ml-2" />
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default RelatedProducts;