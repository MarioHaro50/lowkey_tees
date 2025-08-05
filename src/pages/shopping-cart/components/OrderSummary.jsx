import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const OrderSummary = ({ 
  subtotal, 
  tax, 
  shipping, 
  total, 
  onApplyPromoCode, 
  onProceedToCheckout,
  isLoading 
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [promoStatus, setPromoStatus] = useState(null); // null, 'success', 'error'
  const [promoMessage, setPromoMessage] = useState('');

  const handleApplyPromo = async () => {
    if (!promoCode?.trim()) return;

    try {
      const result = await onApplyPromoCode(promoCode);
      if (result?.success) {
        setPromoStatus('success');
        setPromoMessage(`¡Código aplicado! Descuento: $${result?.discount?.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN`);
      } else {
        setPromoStatus('error');
        setPromoMessage(result?.message || 'Código promocional inválido');
      }
    } catch (error) {
      setPromoStatus('error');
      setPromoMessage('Error al aplicar el código');
    }
  };

  const formatPrice = (price) => {
    return `$${price?.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN`;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 sm:p-6 sticky top-24">
      <h2 className="font-heading font-semibold text-xl text-foreground mb-6">
        Resumen del Pedido
      </h2>
      {/* Order Details */}
      <div className="space-y-4 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground font-body">Subtotal</span>
          <span className="font-data text-foreground">{formatPrice(subtotal)}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-muted-foreground font-body">IVA (16%)</span>
          <span className="font-data text-foreground">{formatPrice(tax)}</span>
        </div>

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-1">
            <span className="text-muted-foreground font-body">Envío</span>
            <Icon name="Info" size={14} className="text-muted-foreground" />
          </div>
          <span className="font-data text-foreground">
            {shipping === 0 ? 'Gratis' : formatPrice(shipping)}
          </span>
        </div>

        {shipping === 0 && (
          <div className="flex items-center gap-2 p-2 bg-success/10 border border-success/20 rounded-md">
            <Icon name="Truck" size={16} className="text-success" />
            <span className="text-success text-sm font-body">
              ¡Envío gratis en pedidos mayores a $500 MXN!
            </span>
          </div>
        )}

        <hr className="border-border" />

        <div className="flex justify-between items-center">
          <span className="font-heading font-semibold text-lg text-foreground">Total</span>
          <span className="font-heading font-bold text-xl text-accent">{formatPrice(total)}</span>
        </div>
      </div>
      {/* Promo Code Section */}
      <div className="mb-6">
        <div className="flex gap-2">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Código promocional"
              value={promoCode}
              onChange={(e) => setPromoCode(e?.target?.value?.toUpperCase())}
              className="text-sm"
            />
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleApplyPromo}
            disabled={!promoCode?.trim()}
            className="px-4"
          >
            Aplicar
          </Button>
        </div>

        {promoStatus && (
          <div className={`mt-2 p-2 rounded-md text-sm font-body ${
            promoStatus === 'success' ?'bg-success/10 text-success border border-success/20' :'bg-destructive/10 text-destructive border border-destructive/20'
          }`}>
            <div className="flex items-center gap-2">
              <Icon 
                name={promoStatus === 'success' ? 'CheckCircle' : 'AlertCircle'} 
                size={14} 
              />
              {promoMessage}
            </div>
          </div>
        )}
      </div>
      {/* Checkout Button */}
      <Button
        variant="default"
        size="lg"
        onClick={onProceedToCheckout}
        loading={isLoading}
        fullWidth
        className="mb-4"
      >
        <Icon name="CreditCard" size={18} className="mr-2" />
        Proceder al Pago
      </Button>
      {/* Security Badge */}
      <div className="flex items-center justify-center gap-2 text-muted-foreground text-xs font-body">
        <Icon name="Shield" size={14} />
        <span>Compra 100% segura y protegida</span>
      </div>
      {/* Payment Methods */}
      <div className="mt-4 pt-4 border-t border-border">
        <p className="text-muted-foreground text-xs font-body text-center mb-2">
          Métodos de pago aceptados
        </p>
        <div className="flex items-center justify-center gap-2">
          <div className="w-8 h-5 bg-muted rounded border flex items-center justify-center">
            <span className="text-xs font-data">VISA</span>
          </div>
          <div className="w-8 h-5 bg-muted rounded border flex items-center justify-center">
            <span className="text-xs font-data">MC</span>
          </div>
          <div className="w-8 h-5 bg-muted rounded border flex items-center justify-center">
            <span className="text-xs font-data">AMEX</span>
          </div>
          <div className="w-8 h-5 bg-muted rounded border flex items-center justify-center">
            <span className="text-xs font-data">OXXO</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;