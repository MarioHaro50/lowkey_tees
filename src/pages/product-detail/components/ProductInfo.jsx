import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProductInfo = ({ 
  product, 
  selectedSize, 
  setSelectedSize, 
  selectedColor, 
  setSelectedColor, 
  quantity, 
  setQuantity,
  onAddToCart,
  onToggleWishlist,
  isInWishlist 
}) => {
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const handleAddToCart = async () => {
    setIsAddingToCart(true);
    await onAddToCart();
    setTimeout(() => setIsAddingToCart(false), 1000);
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= product?.maxQuantity) {
      setQuantity(newQuantity);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    })?.format(price);
  };

  const calculateTotalPrice = () => {
    return product?.price * quantity;
  };

  return (
    <div className="space-y-6">
      {/* Product Name & Price */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-heading font-semibold text-foreground mb-2">
          {product?.name}
        </h1>
        <div className="flex items-center space-x-3">
          <span className="text-2xl font-heading font-bold text-accent">
            {formatPrice(product?.price)}
          </span>
          {product?.originalPrice && product?.originalPrice > product?.price && (
            <span className="text-lg text-muted-foreground line-through">
              {formatPrice(product?.originalPrice)}
            </span>
          )}
          {product?.discount && (
            <span className="bg-destructive text-destructive-foreground text-sm font-medium px-2 py-1 rounded-full">
              -{product?.discount}%
            </span>
          )}
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          Precio incluye IVA • Envío gratis en pedidos &gt; $500
        </p>
      </div>
      {/* Product Rating */}
      {product?.rating && (
        <div className="flex items-center space-x-2">
          <div className="flex items-center">
            {[...Array(5)]?.map((_, i) => (
              <Icon
                key={i}
                name="Star"
                size={16}
                className={`${
                  i < Math.floor(product?.rating)
                    ? 'text-accent fill-current' :'text-muted-foreground'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">
            {product?.rating} ({product?.reviewCount} reseñas)
          </span>
        </div>
      )}
      {/* Color Selection */}
      <div>
        <h3 className="font-heading font-medium text-foreground mb-3">
          Color: <span className="text-muted-foreground">{selectedColor?.name}</span>
        </h3>
        <div className="flex flex-wrap gap-2">
          {product?.colors?.map((color) => (
            <button
              key={color?.id}
              onClick={() => setSelectedColor(color)}
              className={`w-10 h-10 rounded-full border-2 transition-all duration-200 ${
                selectedColor?.id === color?.id
                  ? 'border-accent shadow-md scale-110'
                  : 'border-border hover:border-muted-foreground'
              }`}
              style={{ backgroundColor: color?.hex }}
              aria-label={`Seleccionar color ${color?.name}`}
              title={color?.name}
            >
              {selectedColor?.id === color?.id && (
                <Icon name="Check" size={16} className="text-white mx-auto" />
              )}
            </button>
          ))}
        </div>
      </div>
      {/* Size Selection */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-heading font-medium text-foreground">
            Talla: <span className="text-muted-foreground">{selectedSize?.name}</span>
          </h3>
          <Button variant="ghost" size="sm" className="text-accent hover:text-accent">
            <Icon name="Ruler" size={16} className="mr-1" />
            Guía de tallas
          </Button>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {product?.sizes?.map((size) => (
            <button
              key={size?.id}
              onClick={() => setSelectedSize(size)}
              disabled={!size?.available}
              className={`py-3 px-4 border rounded-md text-sm font-medium transition-all duration-200 ${
                selectedSize?.id === size?.id
                  ? 'border-accent bg-accent text-accent-foreground'
                  : size?.available
                  ? 'border-border text-foreground hover:border-muted-foreground'
                  : 'border-border text-muted-foreground bg-muted cursor-not-allowed'
              }`}
            >
              {size?.name}
              {!size?.available && (
                <div className="text-xs mt-1">Agotado</div>
              )}
            </button>
          ))}
        </div>
      </div>
      {/* Quantity Selection */}
      <div>
        <h3 className="font-heading font-medium text-foreground mb-3">Cantidad</h3>
        <div className="flex items-center space-x-4">
          <div className="flex items-center border border-border rounded-md">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleQuantityChange(-1)}
              disabled={quantity <= 1}
              className="h-10 w-10 rounded-none"
            >
              <Icon name="Minus" size={16} />
            </Button>
            <span className="px-4 py-2 font-data font-medium text-foreground min-w-[3rem] text-center">
              {quantity}
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleQuantityChange(1)}
              disabled={quantity >= product?.maxQuantity}
              className="h-10 w-10 rounded-none"
            >
              <Icon name="Plus" size={16} />
            </Button>
          </div>
          <span className="text-sm text-muted-foreground">
            Máximo {product?.maxQuantity} unidades
          </span>
        </div>
      </div>
      {/* Total Price */}
      {quantity > 1 && (
        <div className="bg-muted rounded-lg p-4">
          <div className="flex justify-between items-center">
            <span className="font-heading font-medium text-foreground">
              Total ({quantity} unidades):
            </span>
            <span className="text-xl font-heading font-bold text-accent">
              {formatPrice(calculateTotalPrice())}
            </span>
          </div>
        </div>
      )}
      {/* Action Buttons */}
      <div className="space-y-3">
        <Button
          variant="default"
          size="lg"
          onClick={handleAddToCart}
          loading={isAddingToCart}
          disabled={!selectedSize || !selectedColor}
          className="w-full"
          iconName="ShoppingBag"
          iconPosition="left"
        >
          {isAddingToCart ? 'Agregando...' : 'Agregar al Carrito'}
        </Button>
        
        <div className="flex space-x-3">
          <Button
            variant="outline"
            size="lg"
            onClick={onToggleWishlist}
            className="flex-1"
            iconName={isInWishlist ? "Heart" : "Heart"}
            iconPosition="left"
          >
            {isInWishlist ? 'En Favoritos' : 'Agregar a Favoritos'}
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            className="w-12 h-12"
            aria-label="Compartir producto"
          >
            <Icon name="Share2" size={20} />
          </Button>
        </div>
      </div>
      {/* Stock Status */}
      <div className="flex items-center space-x-2 text-sm">
        <Icon 
          name={product?.inStock ? "CheckCircle" : "XCircle"} 
          size={16} 
          className={product?.inStock ? "text-success" : "text-destructive"} 
        />
        <span className={product?.inStock ? "text-success" : "text-destructive"}>
          {product?.inStock ? `En stock (${product?.stockCount} disponibles)` : 'Agotado'}
        </span>
      </div>
      {/* Shipping Info */}
      <div className="border-t border-border pt-4 space-y-2">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Truck" size={16} />
          <span>Envío gratis en pedidos superiores a $500 MXN</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="RotateCcw" size={16} />
          <span>Devoluciones gratuitas dentro de 30 días</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Shield" size={16} />
          <span>Garantía de calidad de 1 año</span>
        </div>
      </div>
    </div>
  );
};

export default ProductInfo;