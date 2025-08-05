import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ProductCard = ({ 
  product, 
  onAddToCart, 
  onToggleWishlist, 
  isInWishlist = false,
  viewMode = 'grid' 
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedSize, setSelectedSize] = useState('');

  const handleAddToCart = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    
    if (!selectedSize) {
      // Show size selection if not selected
      return;
    }
    
    onAddToCart({
      ...product,
      selectedSize,
      quantity: 1
    });
  };

  const handleWishlistToggle = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    onToggleWishlist(product?.id);
  };

  const handleImageChange = (index, e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setCurrentImageIndex(index);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })?.format(price);
  };

  const getDiscountPercentage = () => {
    if (!product?.originalPrice || product?.originalPrice <= product?.price) return 0;
    return Math.round(((product?.originalPrice - product?.price) / product?.originalPrice) * 100);
  };

  const isOnSale = getDiscountPercentage() > 0;

  if (viewMode === 'list') {
    return (
      <Link
        to={`/product-detail?id=${product?.id}`}
        className="block bg-card border border-border rounded-lg overflow-hidden hover:shadow-md transition-all duration-300 group"
      >
        <div className="flex p-4 space-x-4">
          {/* Image */}
          <div className="relative w-24 h-24 flex-shrink-0">
            <Image
              src={product?.images?.[currentImageIndex]}
              alt={product?.name}
              className="w-full h-full object-cover rounded-md"
            />
            {isOnSale && (
              <div className="absolute top-1 left-1 bg-destructive text-destructive-foreground text-xs font-data font-medium px-2 py-1 rounded">
                -{getDiscountPercentage()}%
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-heading font-semibold text-foreground group-hover:text-accent transition-colors duration-200 truncate">
                  {product?.name}
                </h3>
                <p className="text-sm text-muted-foreground">{product?.category}</p>
              </div>
              <button
                onClick={handleWishlistToggle}
                className="p-1 text-muted-foreground hover:text-destructive transition-colors duration-200"
              >
                <Icon 
                  name={isInWishlist ? "Heart" : "Heart"} 
                  size={16}
                  className={isInWishlist ? "fill-current text-destructive" : ""}
                />
              </button>
            </div>

            <div className="flex items-center space-x-2 mb-2">
              <span className="font-heading font-semibold text-lg text-foreground">
                {formatPrice(product?.price)}
              </span>
              {isOnSale && (
                <span className="font-body text-sm text-muted-foreground line-through">
                  {formatPrice(product?.originalPrice)}
                </span>
              )}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1">
                  <Icon name="Star" size={14} className="text-accent fill-current" />
                  <span className="font-data text-sm text-foreground">{product?.rating}</span>
                  <span className="font-data text-xs text-muted-foreground">({product?.reviews})</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                {product?.availableSizes?.slice(0, 3)?.map((size) => (
                  <span
                    key={size}
                    className="text-xs font-data text-muted-foreground border border-border px-2 py-1 rounded"
                  >
                    {size}
                  </span>
                ))}
                {product?.availableSizes?.length > 3 && (
                  <span className="text-xs font-data text-muted-foreground">
                    +{product?.availableSizes?.length - 3}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // Grid view
  return (
    <div
      className="group bg-card border border-border rounded-lg overflow-hidden hover:shadow-md transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product-detail?id=${product?.id}`} className="block">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={product?.images?.[currentImageIndex]}
            alt={product?.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col space-y-2">
            {isOnSale && (
              <div className="bg-destructive text-destructive-foreground text-xs font-data font-medium px-2 py-1 rounded">
                -{getDiscountPercentage()}%
              </div>
            )}
            {product?.isNew && (
              <div className="bg-accent text-accent-foreground text-xs font-data font-medium px-2 py-1 rounded">
                Nuevo
              </div>
            )}
            {product?.stock < 5 && product?.stock > 0 && (
              <div className="bg-warning text-warning-foreground text-xs font-data font-medium px-2 py-1 rounded">
                ¡Últimas {product?.stock}!
              </div>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={handleWishlistToggle}
            className="absolute top-3 right-3 p-2 bg-card/80 backdrop-blur-sm rounded-full text-muted-foreground hover:text-destructive hover:bg-card transition-all duration-200"
          >
            <Icon 
              name="Heart" 
              size={16}
              className={isInWishlist ? "fill-current text-destructive" : ""}
            />
          </button>

          {/* Color Variants */}
          {isHovered && product?.colorVariants && product?.colorVariants?.length > 1 && (
            <div className="absolute bottom-3 left-3 flex space-x-2 animate-fade-in">
              {product?.colorVariants?.slice(0, 4)?.map((variant, index) => (
                <button
                  key={variant?.id}
                  onClick={(e) => handleImageChange(index, e)}
                  className={`w-6 h-6 rounded-full border-2 transition-all duration-200 ${
                    currentImageIndex === index 
                      ? 'border-accent scale-110' :'border-white/50 hover:border-white'
                  }`}
                  style={{ backgroundColor: variant?.hex }}
                />
              ))}
            </div>
          )}

          {/* Quick Add Button */}
          {isHovered && (
            <div className="absolute bottom-3 right-3 animate-fade-in">
              <Button
                variant="default"
                size="sm"
                onClick={handleAddToCart}
                className="shadow-lg"
              >
                <Icon name="Plus" size={14} className="mr-1" />
                Agregar
              </Button>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <div className="min-w-0 flex-1">
              <h3 className="font-heading font-semibold text-foreground group-hover:text-accent transition-colors duration-200 truncate">
                {product?.name}
              </h3>
              <p className="text-sm text-muted-foreground">{product?.category}</p>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center space-x-2 mb-3">
            <div className="flex items-center space-x-1">
              {[...Array(5)]?.map((_, i) => (
                <Icon
                  key={i}
                  name="Star"
                  size={12}
                  className={`${
                    i < Math.floor(product?.rating)
                      ? 'text-accent fill-current' :'text-muted-foreground'
                  }`}
                />
              ))}
            </div>
            <span className="font-data text-xs text-muted-foreground">
              ({product?.reviews})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center space-x-2 mb-3">
            <span className="font-heading font-semibold text-lg text-foreground">
              {formatPrice(product?.price)}
            </span>
            {isOnSale && (
              <span className="font-body text-sm text-muted-foreground line-through">
                {formatPrice(product?.originalPrice)}
              </span>
            )}
          </div>

          {/* Available Sizes */}
          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-1">
              {product?.availableSizes?.slice(0, 4)?.map((size) => (
                <span
                  key={size}
                  className="text-xs font-data text-muted-foreground border border-border px-2 py-1 rounded hover:border-accent transition-colors duration-200"
                >
                  {size}
                </span>
              ))}
              {product?.availableSizes?.length > 4 && (
                <span className="text-xs font-data text-muted-foreground">
                  +{product?.availableSizes?.length - 4}
                </span>
              )}
            </div>
            
            {product?.stock === 0 && (
              <span className="text-xs font-data text-destructive">
                Agotado
              </span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;