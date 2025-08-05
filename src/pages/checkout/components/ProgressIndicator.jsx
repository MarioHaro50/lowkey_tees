import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressIndicator = ({ currentStep, steps }) => {
  const defaultSteps = [
    { id: 1, name: 'Carrito', icon: 'ShoppingBag' },
    { id: 2, name: 'Envío', icon: 'Truck' },
    { id: 3, name: 'Pago', icon: 'CreditCard' },
    { id: 4, name: 'Confirmación', icon: 'CheckCircle' }
  ];

  const displaySteps = steps || defaultSteps;

  return (
    <div className="bg-card border-b border-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between">
          {displaySteps?.map((step, index) => (
            <React.Fragment key={step?.id}>
              <div className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-200 ${
                  step?.id < currentStep
                    ? 'bg-success border-success text-success-foreground'
                    : step?.id === currentStep
                    ? 'bg-accent border-accent text-accent-foreground'
                    : 'bg-background border-muted-foreground text-muted-foreground'
                }`}>
                  {step?.id < currentStep ? (
                    <Icon name="Check" size={16} />
                  ) : (
                    <Icon name={step?.icon} size={16} />
                  )}
                </div>
                <div className="ml-3 hidden sm:block">
                  <p className={`font-body font-medium text-sm ${
                    step?.id <= currentStep ? 'text-foreground' : 'text-muted-foreground'
                  }`}>
                    {step?.name}
                  </p>
                </div>
              </div>
              
              {index < displaySteps?.length - 1 && (
                <div className={`flex-1 h-0.5 mx-4 ${
                  step?.id < currentStep ? 'bg-success' : 'bg-border'
                }`} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Mobile Step Names */}
        <div className="sm:hidden mt-4 text-center">
          <p className="font-body font-medium text-sm text-foreground">
            {displaySteps?.find(step => step?.id === currentStep)?.name}
          </p>
          <p className="font-body text-xs text-muted-foreground mt-1">
            Paso {currentStep} de {displaySteps?.length}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProgressIndicator;