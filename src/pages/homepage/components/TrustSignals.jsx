import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
  const trustSignals = [
    {
      icon: 'Truck',
      title: 'Envío Gratis',
      description: 'En pedidos mayores a $500 MXN',
      highlight: 'Todo México'
    },
    {
      icon: 'CreditCard',
      title: 'Pago Seguro',
      description: 'Tarjetas, OXXO, transferencias',
      highlight: 'MSI disponible'
    },
    {
      icon: 'Shield',
      title: 'Garantía Total',
      description: 'Devolución sin preguntas',
      highlight: '30 días'
    },
    {
      icon: 'Headphones',
      title: 'Soporte 24/7',
      description: 'Atención al cliente mexicana',
      highlight: 'WhatsApp'
    }
  ];

  const paymentMethods = [
    { name: 'Visa', icon: 'CreditCard' },
    { name: 'MasterCard', icon: 'CreditCard' },
    { name: 'OXXO', icon: 'Store' },
    { name: 'SPEI', icon: 'Building2' }
  ];

  return (
    <section className="py-12 lg:py-16 bg-card border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust Signals Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-12">
          {trustSignals?.map((signal, index) => (
            <div key={index} className="text-center group">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors duration-300">
                <Icon name={signal?.icon} size={24} className="text-accent" />
              </div>
              
              <h3 className="font-heading font-semibold text-foreground mb-1">
                {signal?.title}
              </h3>
              
              <p className="font-body text-sm text-muted-foreground mb-1">
                {signal?.description}
              </p>
              
              <span className="inline-block bg-accent/10 text-accent text-xs font-medium px-2 py-1 rounded-full">
                {signal?.highlight}
              </span>
            </div>
          ))}
        </div>

        {/* Payment Methods */}
        <div className="border-t border-border pt-8">
          <div className="text-center mb-6">
            <h3 className="font-heading font-medium text-foreground mb-2">
              Métodos de Pago Aceptados
            </h3>
            <p className="font-body text-sm text-muted-foreground">
              Paga como prefieras, de forma segura y confiable
            </p>
          </div>

          <div className="flex items-center justify-center space-x-6 sm:space-x-8">
            {paymentMethods?.map((method, index) => (
              <div key={index} className="flex items-center space-x-2 group">
                <div className="w-10 h-10 bg-muted rounded-md flex items-center justify-center group-hover:bg-muted/80 transition-colors duration-200">
                  <Icon name={method?.icon} size={16} className="text-muted-foreground" />
                </div>
                <span className="font-body text-sm text-muted-foreground hidden sm:block">
                  {method?.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Mexican Focus Banner */}
        <div className="mt-12 bg-gradient-to-r from-accent/10 to-primary/10 rounded-lg p-6 lg:p-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-3">
            <Icon name="MapPin" size={20} className="text-accent" />
            <span className="font-heading font-semibold text-foreground">
              100% Mexicano
            </span>
          </div>
          
          <h3 className="font-heading font-semibold text-xl lg:text-2xl text-foreground mb-2">
            Diseñado para México, Hecho con Pasión
          </h3>
          
          <p className="font-body text-muted-foreground max-w-2xl mx-auto">
            Cada camiseta es seleccionada pensando en el estilo de vida mexicano. 
            Con materiales de calidad internacional y precios justos para todos.
          </p>
          
          <div className="flex items-center justify-center space-x-6 mt-6">
            <div className="text-center">
              <div className="font-heading font-bold text-lg text-accent">🇲🇽</div>
              <div className="font-body text-xs text-muted-foreground">Orgullo Nacional</div>
            </div>
            <div className="text-center">
              <div className="font-heading font-bold text-lg text-accent">💚</div>
              <div className="font-body text-xs text-muted-foreground">Calidad Premium</div>
            </div>
            <div className="text-center">
              <div className="font-heading font-bold text-lg text-accent">⚡</div>
              <div className="font-body text-xs text-muted-foreground">Envío Rápido</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSignals;