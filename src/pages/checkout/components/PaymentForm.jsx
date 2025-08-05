import React, { useState } from 'react';
import Input from '../../../components/ui/Input';


import Icon from '../../../components/AppIcon';

const PaymentForm = ({ formData, onFormChange, errors }) => {
  const [selectedMethod, setSelectedMethod] = useState(formData?.method || 'card');

  const paymentMethods = [
    {
      id: 'card',
      name: 'Tarjeta de Crédito/Débito',
      icon: 'CreditCard',
      description: 'Visa, Mastercard, American Express'
    },
    {
      id: 'oxxo',
      name: 'OXXO',
      icon: 'Store',
      description: 'Paga en cualquier tienda OXXO'
    },
    {
      id: 'spei',
      name: 'Transferencia SPEI',
      icon: 'Building2',
      description: 'Transferencia bancaria inmediata'
    }
  ];

  const cardTypes = [
    { value: 'visa', label: 'Visa' },
    { value: 'mastercard', label: 'Mastercard' },
    { value: 'amex', label: 'American Express' }
  ];

  const handleMethodChange = (method) => {
    setSelectedMethod(method);
    onFormChange('payment', { ...formData, method });
  };

  const handleInputChange = (field, value) => {
    onFormChange('payment', { ...formData, [field]: value });
  };

  const formatCardNumber = (value) => {
    const v = value?.replace(/\s+/g, '')?.replace(/[^0-9]/gi, '');
    const matches = v?.match(/\d{4,16}/g);
    const match = matches && matches?.[0] || '';
    const parts = [];
    for (let i = 0, len = match?.length; i < len; i += 4) {
      parts?.push(match?.substring(i, i + 4));
    }
    if (parts?.length) {
      return parts?.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiryDate = (value) => {
    const v = value?.replace(/\s+/g, '')?.replace(/[^0-9]/gi, '');
    if (v?.length >= 2) {
      return v?.substring(0, 2) + '/' + v?.substring(2, 4);
    }
    return v;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
          <Icon name="CreditCard" size={16} className="text-accent-foreground" />
        </div>
        <h2 className="font-heading font-semibold text-lg text-foreground">
          Método de Pago
        </h2>
      </div>
      {/* Payment Method Selection */}
      <div className="space-y-3 mb-6">
        {paymentMethods?.map((method) => (
          <div
            key={method?.id}
            className={`border rounded-lg p-4 cursor-pointer transition-all duration-200 ${
              selectedMethod === method?.id
                ? 'border-accent bg-accent/5' :'border-border hover:border-accent/50'
            }`}
            onClick={() => handleMethodChange(method?.id)}
          >
            <div className="flex items-center space-x-3">
              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                selectedMethod === method?.id
                  ? 'border-accent bg-accent' :'border-muted-foreground'
              }`}>
                {selectedMethod === method?.id && (
                  <div className="w-2 h-2 bg-accent-foreground rounded-full" />
                )}
              </div>
              <Icon name={method?.icon} size={20} className="text-foreground" />
              <div className="flex-1">
                <p className="font-body font-medium text-foreground">{method?.name}</p>
                <p className="font-body text-sm text-muted-foreground">{method?.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Payment Details */}
      {selectedMethod === 'card' && (
        <div className="space-y-4">
          <Input
            label="Número de Tarjeta"
            type="text"
            placeholder="1234 5678 9012 3456"
            value={formData?.cardNumber || ''}
            onChange={(e) => handleInputChange('cardNumber', formatCardNumber(e?.target?.value))}
            error={errors?.cardNumber}
            required
            maxLength={19}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Fecha de Vencimiento"
              type="text"
              placeholder="MM/AA"
              value={formData?.expiryDate || ''}
              onChange={(e) => handleInputChange('expiryDate', formatExpiryDate(e?.target?.value))}
              error={errors?.expiryDate}
              required
              maxLength={5}
            />
            <Input
              label="CVV"
              type="text"
              placeholder="123"
              value={formData?.cvv || ''}
              onChange={(e) => handleInputChange('cvv', e?.target?.value)}
              error={errors?.cvv}
              required
              maxLength={4}
            />
          </div>

          <Input
            label="Nombre del Titular"
            type="text"
            placeholder="Como aparece en la tarjeta"
            value={formData?.cardholderName || ''}
            onChange={(e) => handleInputChange('cardholderName', e?.target?.value)}
            error={errors?.cardholderName}
            required
          />

          <div className="flex items-center space-x-2 p-3 bg-muted/50 rounded-lg">
            <Icon name="Shield" size={16} className="text-success" />
            <p className="font-body text-sm text-muted-foreground">
              Tu información está protegida con encriptación SSL de 256 bits
            </p>
          </div>
        </div>
      )}
      {selectedMethod === 'oxxo' && (
        <div className="space-y-4">
          <div className="p-4 bg-muted/50 rounded-lg">
            <div className="flex items-start space-x-3">
              <Icon name="Info" size={20} className="text-accent mt-0.5" />
              <div>
                <h4 className="font-body font-medium text-foreground mb-2">
                  Instrucciones de Pago OXXO
                </h4>
                <ul className="font-body text-sm text-muted-foreground space-y-1">
                  <li>• Recibirás un código de referencia por email</li>
                  <li>• Presenta el código en cualquier tienda OXXO</li>
                  <li>• Realiza el pago en efectivo</li>
                  <li>• Tu pedido se procesará en 24-48 horas</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
      {selectedMethod === 'spei' && (
        <div className="space-y-4">
          <div className="p-4 bg-muted/50 rounded-lg">
            <div className="flex items-start space-x-3">
              <Icon name="Info" size={20} className="text-accent mt-0.5" />
              <div>
                <h4 className="font-body font-medium text-foreground mb-2">
                  Transferencia SPEI
                </h4>
                <ul className="font-body text-sm text-muted-foreground space-y-1">
                  <li>• Recibirás los datos bancarios por email</li>
                  <li>• Realiza la transferencia desde tu banco</li>
                  <li>• Incluye la referencia proporcionada</li>
                  <li>• El pago se refleja inmediatamente</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Trust Badges */}
      <div className="flex items-center justify-center space-x-6 mt-6 pt-6 border-t border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Shield" size={16} className="text-success" />
          <span className="font-body text-xs text-muted-foreground">SSL Seguro</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Lock" size={16} className="text-success" />
          <span className="font-body text-xs text-muted-foreground">Datos Protegidos</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="CheckCircle" size={16} className="text-success" />
          <span className="font-body text-xs text-muted-foreground">Verificado</span>
        </div>
      </div>
    </div>
  );
};

export default PaymentForm;