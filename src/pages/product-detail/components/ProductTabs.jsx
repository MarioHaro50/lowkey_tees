import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProductTabs = ({ product }) => {
  const [activeTab, setActiveTab] = useState('description');

  const tabs = [
    { id: 'description', label: 'Descripción', icon: 'FileText' },
    { id: 'care', label: 'Cuidado', icon: 'Heart' },
    { id: 'reviews', label: 'Reseñas', icon: 'Star', count: product?.reviewCount },
    { id: 'shipping', label: 'Envío', icon: 'Truck' }
  ];

  const renderStars = (rating) => {
    return [...Array(5)]?.map((_, i) => (
      <Icon
        key={i}
        name="Star"
        size={16}
        className={`${
          i < Math.floor(rating)
            ? 'text-accent fill-current' :'text-muted-foreground'
        }`}
      />
    ));
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'description':
        return (
          <div className="space-y-4">
            <div>
              <h3 className="font-heading font-semibold text-foreground mb-2">
                Descripción del Producto
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {product?.description}
              </p>
            </div>
            <div>
              <h4 className="font-heading font-medium text-foreground mb-2">
                Características
              </h4>
              <ul className="space-y-1">
                {product?.features?.map((feature, index) => (
                  <li key={index} className="flex items-start space-x-2 text-muted-foreground">
                    <Icon name="Check" size={16} className="text-success mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-medium text-foreground mb-2">
                Especificaciones
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Object.entries(product?.specifications)?.map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground capitalize">{key}:</span>
                    <span className="text-foreground font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'care':
        return (
          <div className="space-y-4">
            <div>
              <h3 className="font-heading font-semibold text-foreground mb-2">
                Instrucciones de Cuidado
              </h3>
              <p className="text-muted-foreground mb-4">
                Sigue estas instrucciones para mantener tu camiseta en perfectas condiciones:
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-heading font-medium text-foreground mb-3 flex items-center">
                  <Icon name="Droplets" size={18} className="mr-2 text-accent" />
                  Lavado
                </h4>
                <ul className="space-y-2">
                  {product?.careInstructions?.washing?.map((instruction, index) => (
                    <li key={index} className="flex items-start space-x-2 text-muted-foreground">
                      <Icon name="Dot" size={16} className="mt-1 flex-shrink-0" />
                      <span>{instruction}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-heading font-medium text-foreground mb-3 flex items-center">
                  <Icon name="Wind" size={18} className="mr-2 text-accent" />
                  Secado
                </h4>
                <ul className="space-y-2">
                  {product?.careInstructions?.drying?.map((instruction, index) => (
                    <li key={index} className="flex items-start space-x-2 text-muted-foreground">
                      <Icon name="Dot" size={16} className="mt-1 flex-shrink-0" />
                      <span>{instruction}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="bg-muted rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Icon name="AlertCircle" size={20} className="text-warning flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-heading font-medium text-foreground mb-1">
                    Importante
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    Evita el uso de blanqueadores o productos químicos agresivos. 
                    El cuidado adecuado prolongará la vida útil de tu prenda.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'reviews':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-semibold text-foreground">
                Reseñas de Clientes
              </h3>
              <Button variant="outline" size="sm">
                Escribir Reseña
              </Button>
            </div>
            {/* Rating Summary */}
            <div className="bg-muted rounded-lg p-4">
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-3xl font-heading font-bold text-foreground">
                    {product?.rating}
                  </div>
                  <div className="flex items-center justify-center mb-1">
                    {renderStars(product?.rating)}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {product?.reviewCount} reseñas
                  </div>
                </div>
                
                <div className="flex-1 space-y-2">
                  {[5, 4, 3, 2, 1]?.map((stars) => (
                    <div key={stars} className="flex items-center space-x-2">
                      <span className="text-sm text-muted-foreground w-8">
                        {stars}★
                      </span>
                      <div className="flex-1 bg-border rounded-full h-2">
                        <div 
                          className="bg-accent h-2 rounded-full"
                          style={{ 
                            width: `${(product?.ratingDistribution?.[stars] / product?.reviewCount) * 100}%` 
                          }}
                        />
                      </div>
                      <span className="text-sm text-muted-foreground w-8">
                        {product?.ratingDistribution?.[stars]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* Individual Reviews */}
            <div className="space-y-4">
              {product?.reviews?.map((review) => (
                <div key={review?.id} className="border-b border-border pb-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-foreground">
                        {review?.author?.charAt(0)?.toUpperCase()}
                      </span>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium text-foreground">{review?.author}</span>
                        <div className="flex items-center">
                          {renderStars(review?.rating)}
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {new Date(review.date)?.toLocaleDateString('es-MX')}
                        </span>
                      </div>
                      
                      {review?.title && (
                        <h4 className="font-medium text-foreground mb-1">
                          {review?.title}
                        </h4>
                      )}
                      
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {review?.comment}
                      </p>
                      
                      {review?.verified && (
                        <div className="flex items-center space-x-1 mt-2">
                          <Icon name="CheckCircle" size={14} className="text-success" />
                          <span className="text-xs text-success">Compra verificada</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'shipping':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-heading font-semibold text-foreground mb-2">
                Información de Envío
              </h3>
              <p className="text-muted-foreground">
                Ofrecemos múltiples opciones de envío para que recibas tu pedido cuando lo necesites.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {product?.shippingOptions?.map((option) => (
                <div key={option?.id} className="border border-border rounded-lg p-4">
                  <div className="flex items-center space-x-3 mb-2">
                    <Icon name={option?.icon} size={20} className="text-accent" />
                    <h4 className="font-heading font-medium text-foreground">
                      {option?.name}
                    </h4>
                  </div>
                  
                  <p className="text-muted-foreground text-sm mb-3">
                    {option?.description}
                  </p>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">
                      {option?.deliveryTime}
                    </span>
                    <span className="font-medium text-foreground">
                      {option?.price === 0 ? 'Gratis' : `$${option?.price} MXN`}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-muted rounded-lg p-4">
              <h4 className="font-heading font-medium text-foreground mb-2">
                Política de Devoluciones
              </h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li className="flex items-start space-x-2">
                  <Icon name="Check" size={14} className="text-success mt-0.5 flex-shrink-0" />
                  <span>Devoluciones gratuitas dentro de 30 días</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Icon name="Check" size={14} className="text-success mt-0.5 flex-shrink-0" />
                  <span>Productos en condición original con etiquetas</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Icon name="Check" size={14} className="text-success mt-0.5 flex-shrink-0" />
                  <span>Reembolso completo o cambio por otra talla/color</span>
                </li>
              </ul>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border">
      {/* Tab Navigation */}
      <div className="border-b border-border">
        <nav className="flex overflow-x-auto">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors duration-200 border-b-2 ${
                activeTab === tab?.id
                  ? 'border-accent text-accent' :'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
              {tab?.count && (
                <span className="bg-muted text-muted-foreground text-xs px-2 py-0.5 rounded-full">
                  {tab?.count}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>
      {/* Tab Content */}
      <div className="p-6">
        {renderTabContent()}
      </div>
    </div>
  );
};

export default ProductTabs;