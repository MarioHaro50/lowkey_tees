import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const OrderSummary = ({ items, totals, isSticky = false, onApplyCoupon }) => {
  const [couponCode, setCouponCode] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const mockItems = [
    {
      id: 1,
      name: 'Camiseta Básica Negra',
      size: 'M',
      color: 'Negro',
      quantity: 2,
      price: 299.00,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop'
    },
    {
      id: 2,
      name: 'Camiseta Oversize Blanca',
      size: 'L',
      color: 'Blanco',
      quantity: 1,
      price: 349.00,
      image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400&h=400&fit=crop'
    }
  ];

  const mockTotals = {
    subtotal: 947.00,
    shipping: 99.00,
    tax: 151.52,
    discount: 50.00,
    total: 1147.52
  };

  const displayItems = items || mockItems;
  const displayTotals = totals || mockTotals;

  const handleApplyCoupon = () => {
    if (couponCode?.trim()) {
      onApplyCoupon?.(couponCode);
      setCouponCode('');
    }
  };

  return (
    <div className={`bg-card rounded-lg border border-border ${isSticky ? 'sticky top-24' : ''}`}>
      {/* Mobile Header */}
      <div className="md:hidden">
        <Button
          variant="ghost"
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full p-4 justify-between"
        >
          <span className="font-heading font-semibold text-lg text-foreground">
            Resumen del Pedido
          </span>
          <div className="flex items-center space-x-2">
            <span className="font-data font-medium text-foreground">
              ${displayTotals?.total?.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN
            </span>
            <Icon 
              name={isExpanded ? "ChevronUp" : "ChevronDown"} 
              size={20} 
              className="text-muted-foreground" 
            />
          </div>
        </Button>
      </div>
      {/* Content */}
      <div className={`${isExpanded ? 'block' : 'hidden'} md:block p-6 ${isExpanded ? 'pt-0' : ''}`}>
        {/* Desktop Header */}
        <div className="hidden md:flex items-center space-x-3 mb-6">
          <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
            <Icon name="ShoppingBag" size={16} className="text-accent-foreground" />
          </div>
          <h2 className="font-heading font-semibold text-lg text-foreground">
            Resumen del Pedido
          </h2>
        </div>

        {/* Items */}
        <div className="space-y-4 mb-6">
          {displayItems?.map((item) => (
            <div key={item?.id} className="flex items-start space-x-3">
              <div className="relative">
                <Image
                  src={item?.image}
                  alt={item?.name}
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div className="absolute -top-2 -right-2 w-5 h-5 bg-accent text-accent-foreground rounded-full flex items-center justify-center">
                  <span className="font-data text-xs font-medium">{item?.quantity}</span>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-body font-medium text-foreground truncate">
                  {item?.name}
                </h4>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="font-body text-sm text-muted-foreground">
                    Talla: {item?.size}
                  </span>
                  <span className="w-1 h-1 bg-muted-foreground rounded-full" />
                  <span className="font-body text-sm text-muted-foreground">
                    {item?.color}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="font-body text-sm text-muted-foreground">
                    Cantidad: {item?.quantity}
                  </span>
                  <span className="font-data font-medium text-foreground">
                    ${(item?.price * item?.quantity)?.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Coupon Code */}
        <div className="mb-6 p-4 bg-muted/50 rounded-lg">
          <div className="flex space-x-2">
            <input
              type="text"
              placeholder="Código de descuento"
              value={couponCode}
              onChange={(e) => setCouponCode(e?.target?.value)}
              className="flex-1 px-3 py-2 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent font-body text-sm"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={handleApplyCoupon}
              disabled={!couponCode?.trim()}
            >
              Aplicar
            </Button>
          </div>
        </div>

        {/* Totals */}
        <div className="space-y-3 pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="font-body text-muted-foreground">Subtotal</span>
            <span className="font-data font-medium text-foreground">
              ${displayTotals?.subtotal?.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="font-body text-muted-foreground">Envío</span>
            <span className="font-data font-medium text-foreground">
              ${displayTotals?.shipping?.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="font-body text-muted-foreground">IVA (16%)</span>
            <span className="font-data font-medium text-foreground">
              ${displayTotals?.tax?.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN
            </span>
          </div>
          
          {displayTotals?.discount > 0 && (
            <div className="flex items-center justify-between">
              <span className="font-body text-success">Descuento</span>
              <span className="font-data font-medium text-success">
                -${displayTotals?.discount?.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN
              </span>
            </div>
          )}
          
          <div className="flex items-center justify-between pt-3 border-t border-border">
            <span className="font-heading font-semibold text-lg text-foreground">Total</span>
            <span className="font-data font-bold text-xl text-foreground">
              ${displayTotals?.total?.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN
            </span>
          </div>
        </div>

        {/* Security Notice */}
        <div className="mt-6 p-3 bg-success/10 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="Shield" size={16} className="text-success" />
            <p className="font-body text-sm text-success">
              Compra 100% segura y protegida
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;