import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ShippingOptions = ({ selectedOption, onOptionChange }) => {
  const [selected, setSelected] = useState(selectedOption || 'standard');

  const shippingOptions = [
    {
      id: 'standard',
      name: 'Envío Estándar',
      description: 'Entrega en 5-7 días hábiles',
      price: 99.00,
      icon: 'Truck',
      carrier: 'Estafeta'
    },
    {
      id: 'express',
      name: 'Envío Express',
      description: 'Entrega en 2-3 días hábiles',
      price: 199.00,
      icon: 'Zap',
      carrier: 'DHL Express'
    },
    {
      id: 'overnight',
      name: 'Envío Nocturno',
      description: 'Entrega al siguiente día hábil',
      price: 299.00,
      icon: 'Clock',
      carrier: 'FedEx'
    }
  ];

  const handleOptionSelect = (optionId) => {
    setSelected(optionId);
    onOptionChange?.(optionId);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
          <Icon name="Package" size={16} className="text-accent-foreground" />
        </div>
        <h2 className="font-heading font-semibold text-lg text-foreground">
          Opciones de Envío
        </h2>
      </div>
      <div className="space-y-3">
        {shippingOptions?.map((option) => (
          <div
            key={option?.id}
            className={`border rounded-lg p-4 cursor-pointer transition-all duration-200 ${
              selected === option?.id
                ? 'border-accent bg-accent/5' :'border-border hover:border-accent/50'
            }`}
            onClick={() => handleOptionSelect(option?.id)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                  selected === option?.id
                    ? 'border-accent bg-accent' :'border-muted-foreground'
                }`}>
                  {selected === option?.id && (
                    <div className="w-2 h-2 bg-accent-foreground rounded-full" />
                  )}
                </div>
                <Icon name={option?.icon} size={20} className="text-foreground" />
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="font-body font-medium text-foreground">
                      {option?.name}
                    </h4>
                    <span className="font-body text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                      {option?.carrier}
                    </span>
                  </div>
                  <p className="font-body text-sm text-muted-foreground mt-1">
                    {option?.description}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-data font-medium text-foreground">
                  {option?.price === 0 ? 'Gratis' : `$${option?.price?.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN`}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Delivery Information */}
      <div className="mt-6 p-4 bg-muted/50 rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={20} className="text-accent mt-0.5" />
          <div>
            <h4 className="font-body font-medium text-foreground mb-2">
              Información de Entrega
            </h4>
            <ul className="font-body text-sm text-muted-foreground space-y-1">
              <li>• Los tiempos de entrega son días hábiles (lunes a viernes)</li>
              <li>• Se requiere que alguien esté presente para recibir el paquete</li>
              <li>• Recibirás un número de seguimiento por email</li>
              <li>• Envío gratuito en pedidos mayores a $999 MXN</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingOptions;