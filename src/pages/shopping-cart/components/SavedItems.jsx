import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const SavedItems = ({ items = [], onMoveToCart, onRemoveFromSaved }) => {
  if (!items?.length) return null;

  const handleMoveToCart = (item) => {
    onMoveToCart(item?.id);
  };

  const handleRemove = (item) => {
    onRemoveFromSaved(item?.id);
  };

  return (
    <div className="mt-8 pt-6 border-t border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading font-semibold text-lg text-foreground">
          Guardados para después ({items?.length})
        </h3>
        <Button
          variant="ghost"
          size="sm"
          className="text-muted-foreground hover:text-foreground"
        >
          <Icon name="Heart" size={16} className="mr-1" />
          Ver lista de deseos
        </Button>
      </div>
      <div className="space-y-4">
        {items?.map((item) => (
          <div
            key={item?.id}
            className="bg-muted/30 border border-border rounded-lg p-4 transition-all duration-200 hover:bg-muted/50"
          >
            <div className="flex gap-4">
              {/* Product Image */}
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-muted rounded-md overflow-hidden">
                  <Image
                    src={item?.image}
                    alt={item?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Product Details */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
                  <div className="flex-1">
                    <Link
                      to={`/product-detail?id=${item?.id}`}
                      className="font-heading font-medium text-foreground hover:text-accent transition-colors duration-200 line-clamp-1"
                    >
                      {item?.name}
                    </Link>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {item?.size && (
                        <span className="inline-flex items-center px-2 py-0.5 bg-background text-muted-foreground text-xs font-data rounded">
                          Talla: {item?.size}
                        </span>
                      )}
                      {item?.color && (
                        <span className="inline-flex items-center px-2 py-0.5 bg-background text-muted-foreground text-xs font-data rounded">
                          Color: {item?.color}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Price */}
                  <div className="text-right">
                    <p className="font-heading font-semibold text-foreground">
                      ${item?.price?.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN
                    </p>
                    {item?.originalPrice && item?.originalPrice > item?.price && (
                      <p className="text-muted-foreground text-sm line-through">
                        ${item?.originalPrice?.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN
                      </p>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 mt-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleMoveToCart(item)}
                    disabled={item?.stock === 0}
                    className="text-xs"
                  >
                    <Icon name="ShoppingCart" size={14} className="mr-1" />
                    {item?.stock === 0 ? 'Agotado' : 'Mover al carrito'}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemove(item)}
                    className="text-xs text-muted-foreground hover:text-destructive"
                  >
                    <Icon name="X" size={14} className="mr-1" />
                    Eliminar
                  </Button>
                </div>

                {/* Stock Status */}
                {item?.stock <= 5 && item?.stock > 0 && (
                  <p className="text-warning text-xs font-body mt-2">
                    Solo quedan {item?.stock} unidades
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SavedItems;