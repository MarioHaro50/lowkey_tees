import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const ShippingForm = ({ formData, onFormChange, errors }) => {
  const [sameAsBilling, setSameAsBilling] = useState(false);

  const states = [
    { value: 'cdmx', label: 'Ciudad de México' },
    { value: 'jalisco', label: 'Jalisco' },
    { value: 'nuevo-leon', label: 'Nuevo León' },
    { value: 'puebla', label: 'Puebla' },
    { value: 'guanajuato', label: 'Guanajuato' },
    { value: 'veracruz', label: 'Veracruz' },
    { value: 'yucatan', label: 'Yucatán' },
    { value: 'quintana-roo', label: 'Quintana Roo' }
  ];

  const handleInputChange = (field, value) => {
    onFormChange('shipping', { ...formData, [field]: value });
  };

  const handleSameAsBillingChange = (checked) => {
    setSameAsBilling(checked);
    if (checked && formData?.billing) {
      onFormChange('shipping', { ...formData?.billing });
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
          <Icon name="Truck" size={16} className="text-accent-foreground" />
        </div>
        <h2 className="font-heading font-semibold text-lg text-foreground">
          Información de Envío
        </h2>
      </div>
      <div className="space-y-4">
        <Checkbox
          label="Usar la misma dirección de facturación"
          checked={sameAsBilling}
          onChange={(e) => handleSameAsBillingChange(e?.target?.checked)}
          className="mb-4"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Nombre"
            type="text"
            placeholder="Tu nombre"
            value={formData?.firstName || ''}
            onChange={(e) => handleInputChange('firstName', e?.target?.value)}
            error={errors?.firstName}
            required
          />
          <Input
            label="Apellidos"
            type="text"
            placeholder="Tus apellidos"
            value={formData?.lastName || ''}
            onChange={(e) => handleInputChange('lastName', e?.target?.value)}
            error={errors?.lastName}
            required
          />
        </div>

        <Input
          label="Dirección"
          type="text"
          placeholder="Calle y número"
          value={formData?.address || ''}
          onChange={(e) => handleInputChange('address', e?.target?.value)}
          error={errors?.address}
          required
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="Colonia"
            type="text"
            placeholder="Colonia"
            value={formData?.neighborhood || ''}
            onChange={(e) => handleInputChange('neighborhood', e?.target?.value)}
            error={errors?.neighborhood}
            required
          />
          <Input
            label="Código Postal"
            type="text"
            placeholder="00000"
            value={formData?.postalCode || ''}
            onChange={(e) => handleInputChange('postalCode', e?.target?.value)}
            error={errors?.postalCode}
            required
            maxLength={5}
          />
          <Input
            label="Ciudad"
            type="text"
            placeholder="Ciudad"
            value={formData?.city || ''}
            onChange={(e) => handleInputChange('city', e?.target?.value)}
            error={errors?.city}
            required
          />
        </div>

        <Select
          label="Estado"
          placeholder="Selecciona tu estado"
          options={states}
          value={formData?.state || ''}
          onChange={(value) => handleInputChange('state', value)}
          error={errors?.state}
          required
        />

        <Input
          label="Teléfono"
          type="tel"
          placeholder="55 1234 5678"
          value={formData?.phone || ''}
          onChange={(e) => handleInputChange('phone', e?.target?.value)}
          error={errors?.phone}
          required
        />

        <Input
          label="Instrucciones de entrega (opcional)"
          type="text"
          placeholder="Referencias adicionales para el repartidor"
          value={formData?.deliveryInstructions || ''}
          onChange={(e) => handleInputChange('deliveryInstructions', e?.target?.value)}
        />
      </div>
    </div>
  );
};

export default ShippingForm;