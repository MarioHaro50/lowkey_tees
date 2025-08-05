import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const RecommendedProducts = ({ products = [], onAddToCart }) => {
  if (!products?.length) return null;

  const handleAddToCart = (product) => {
    onAddToCart({
      id: product?.id,
      name: product?.name,
      price: product?.price,
      image: product?.image,
      size: 'M', // Default size
      color: product?.colors?.[0] || 'Negro',
      quantity: 1,
      stock: product?.stock
    });
  };

  return (
    <div className="mt-12 pt-8 border-t border-border">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading font-semibold text-xl text-foreground">
          También te puede interesar
        </h2>
        <Button
          variant="ghost"
          size="sm"
          asChild
          className="text-accent hover:text-accent/80"
        >
          <Link to="/product-catalog">
            Ver todo
            <Icon name="ArrowRight" size={16} className="ml-1" />
          </Link>
        </Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products?.slice(0, 4)?.map((product) => (
          <div
            key={product?.id}
            className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-md transition-all duration-200 group"
          >
            {/* Product Image */}
            <div className="relative aspect-square bg-muted overflow-hidden">
              <Image
                src={product?.image}
                alt={product?.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {product?.isNew && (
                <div className="absolute top-2 left-2 bg-accent text-accent-foreground text-xs font-data font-medium px-2 py-1 rounded">
                  Nuevo
                </div>
              )}
              {product?.discount && (
                <div className="absolute top-2 right-2 bg-destructive text-destructive-foreground text-xs font-data font-medium px-2 py-1 rounded">
                  -{product?.discount}%
                </div>
              )}
              
              {/* Quick Add Button */}
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => handleAddToCart(product)}
                  className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-200"
                >
                  <Icon name="Plus" size={16} className="mr-1" />
                  Agregar
                </Button>
              </div>
            </div>

            {/* Product Info */}
            <div className="p-4">
              <Link
                to={`/product-detail?id=${product?.id}`}
                className="block hover:text-accent transition-colors duration-200"
              >
                <h3 className="font-heading font-medium text-foreground mb-2 line-clamp-2">
                  {product?.name}
                </h3>
              </Link>

              {/* Colors */}
              {product?.colors && product?.colors?.length > 0 && (
                <div className="flex items-center gap-1 mb-2">
                  {product?.colors?.slice(0, 4)?.map((color, index) => (
                    <div
                      key={index}
                      className="w-4 h-4 rounded-full border border-border"
                      style={{ backgroundColor: color?.toLowerCase() === 'negro' ? '#000' : color?.toLowerCase() === 'blanco' ? '#fff' : color?.toLowerCase() === 'gris' ? '#6b7280' : color?.toLowerCase() === 'azul' ? '#3b82f6' : '#ef4444' }}
                      title={color}
                    />
                  ))}
                  {product?.colors?.length > 4 && (
                    <span className="text-xs text-muted-foreground ml-1">
                      +{product?.colors?.length - 4}
                    </span>
                  )}
                </div>
              )}

              {/* Price */}
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-heading font-semibold text-lg text-accent">
                    ${product?.price?.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN
                  </span>
                  {product?.originalPrice && product?.originalPrice > product?.price && (
                    <span className="text-muted-foreground text-sm line-through">
                      ${product?.originalPrice?.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN
                    </span>
                  )}
                </div>

                {/* Rating */}
                {product?.rating && (
                  <div className="flex items-center gap-1">
                    <Icon name="Star" size={14} className="text-warning fill-current" />
                    <span className="text-sm font-data text-muted-foreground">
                      {product?.rating}
                    </span>
                  </div>
                )}
              </div>

              {/* Stock Status */}
              {product?.stock <= 5 && product?.stock > 0 && (
                <p className="text-warning text-xs font-body mt-2">
                  Solo quedan {product?.stock} unidades
                </p>
              )}
              {product?.stock === 0 && (
                <p className="text-destructive text-xs font-body mt-2">
                  Agotado
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecommendedProducts;