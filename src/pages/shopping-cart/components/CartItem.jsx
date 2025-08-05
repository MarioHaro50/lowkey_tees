import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CartItem = ({ item, onUpdateQuantity, onRemove, onSaveForLater }) => {
  const [isRemoving, setIsRemoving] = useState(false);
  const [showRemoveConfirm, setShowRemoveConfirm] = useState(false);

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity < 1) return;
    if (newQuantity > item?.stock) {
      alert(`Solo hay ${item?.stock} unidades disponibles`);
      return;
    }
    onUpdateQuantity(item?.id, newQuantity);
  };

  const handleRemove = async () => {
    setIsRemoving(true);
    await onRemove(item?.id);
    setIsRemoving(false);
    setShowRemoveConfirm(false);
  };

  const handleSaveForLater = () => {
    onSaveForLater(item?.id);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 sm:p-6 transition-all duration-200 hover:shadow-md">
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Product Image */}
        <div className="flex-shrink-0">
          <div className="w-full sm:w-24 h-32 sm:h-24 bg-muted rounded-md overflow-hidden">
            <Image
              src={item?.image}
              alt={item?.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:justify-between gap-2 sm:gap-4">
            <div className="flex-1">
              <h3 className="font-heading font-semibold text-foreground text-base sm:text-lg line-clamp-2">
                {item?.name}
              </h3>
              <div className="flex flex-wrap gap-2 mt-2">
                {item?.size && (
                  <span className="inline-flex items-center px-2 py-1 bg-muted text-muted-foreground text-xs font-data rounded">
                    Talla: {item?.size}
                  </span>
                )}
                {item?.color && (
                  <span className="inline-flex items-center px-2 py-1 bg-muted text-muted-foreground text-xs font-data rounded">
                    Color: {item?.color}
                  </span>
                )}
              </div>
              {item?.stock <= 5 && (
                <p className="text-warning text-sm font-body mt-1">
                  Solo quedan {item?.stock} unidades
                </p>
              )}
            </div>

            {/* Price */}
            <div className="text-right">
              <p className="font-heading font-semibold text-lg text-foreground">
                ${item?.price?.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN
              </p>
              {item?.originalPrice && item?.originalPrice > item?.price && (
                <p className="text-muted-foreground text-sm line-through">
                  ${item?.originalPrice?.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN
                </p>
              )}
            </div>
          </div>

          {/* Quantity Controls and Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-4">
            {/* Quantity Controls */}
            <div className="flex items-center gap-3">
              <span className="text-sm font-body text-muted-foreground">Cantidad:</span>
              <div className="flex items-center border border-border rounded-md">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleQuantityChange(item?.quantity - 1)}
                  disabled={item?.quantity <= 1}
                  className="h-8 w-8 p-0 rounded-none border-r border-border"
                >
                  <Icon name="Minus" size={14} />
                </Button>
                <span className="px-3 py-1 font-data text-sm min-w-[3rem] text-center">
                  {item?.quantity}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleQuantityChange(item?.quantity + 1)}
                  disabled={item?.quantity >= item?.stock}
                  className="h-8 w-8 p-0 rounded-none border-l border-border"
                >
                  <Icon name="Plus" size={14} />
                </Button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSaveForLater}
                className="text-muted-foreground hover:text-accent"
              >
                <Icon name="Heart" size={16} className="mr-1" />
                Guardar
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowRemoveConfirm(true)}
                disabled={isRemoving}
                className="text-muted-foreground hover:text-destructive"
              >
                <Icon name="Trash2" size={16} className="mr-1" />
                Eliminar
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* Remove Confirmation Modal */}
      {showRemoveConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
          <div className="bg-card border border-border rounded-lg p-6 max-w-sm w-full">
            <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
              Eliminar producto
            </h3>
            <p className="text-muted-foreground text-sm mb-4">
              ¿Estás seguro de que quieres eliminar este producto del carrito?
            </p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowRemoveConfirm(false)}
                className="flex-1"
              >
                Cancelar
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={handleRemove}
                loading={isRemoving}
                className="flex-1"
              >
                Eliminar
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartItem;