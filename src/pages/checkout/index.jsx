import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Button from '../../components/ui/Button';
import { Checkbox } from '../../components/ui/Checkbox';
import Icon from '../../components/AppIcon';
import ShippingForm from './components/ShippingForm';
import PaymentForm from './components/PaymentForm';
import OrderSummary from './components/OrderSummary';
import ProgressIndicator from './components/ProgressIndicator';
import ShippingOptions from './components/ShippingOptions';

const Checkout = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(2);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    shipping: {},
    payment: { method: 'card' },
    billing: {}
  });
  const [errors, setErrors] = useState({});
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [selectedShipping, setSelectedShipping] = useState('standard');
  const [isGuestCheckout, setIsGuestCheckout] = useState(true);

  // Mock cart data
  const cartItems = [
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

  const totals = {
    subtotal: 947.00,
    shipping: selectedShipping === 'standard' ? 99.00 : selectedShipping === 'express' ? 199.00 : 299.00,
    tax: 151.52,
    discount: 0.00,
    total: 1197.52
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleFormChange = (section, data) => {
    setFormData(prev => ({
      ...prev,
      [section]: data
    }));
    
    // Clear errors for the changed section
    if (errors?.[section]) {
      setErrors(prev => ({
        ...prev,
        [section]: {}
      }));
    }
  };

  const validateShippingForm = () => {
    let newErrors = {};
    const shipping = formData?.shipping;

    if (!shipping?.firstName?.trim()) newErrors.firstName = 'El nombre es requerido';
    if (!shipping?.lastName?.trim()) newErrors.lastName = 'Los apellidos son requeridos';
    if (!shipping?.address?.trim()) newErrors.address = 'La dirección es requerida';
    if (!shipping?.neighborhood?.trim()) newErrors.neighborhood = 'La colonia es requerida';
    if (!shipping?.city?.trim()) newErrors.city = 'La ciudad es requerida';
    if (!shipping?.state?.trim()) newErrors.state = 'El estado es requerido';
    if (!shipping?.postalCode?.trim()) newErrors.postalCode = 'El código postal es requerido';
    else if (!/^\d{5}$/?.test(shipping?.postalCode)) newErrors.postalCode = 'Código postal inválido';
    if (!shipping?.phone?.trim()) newErrors.phone = 'El teléfono es requerido';
    else if (!/^\d{2}\s\d{4}\s\d{4}$/?.test(shipping?.phone)) newErrors.phone = 'Formato de teléfono inválido';

    return newErrors;
  };

  const validatePaymentForm = () => {
    let newErrors = {};
    const payment = formData?.payment;

    if (payment?.method === 'card') {
      if (!payment?.cardNumber?.trim()) newErrors.cardNumber = 'El número de tarjeta es requerido';
      else if (payment?.cardNumber?.replace(/\s/g, '')?.length < 16) newErrors.cardNumber = 'Número de tarjeta inválido';
      
      if (!payment?.expiryDate?.trim()) newErrors.expiryDate = 'La fecha de vencimiento es requerida';
      else if (!/^\d{2}\/\d{2}$/?.test(payment?.expiryDate)) newErrors.expiryDate = 'Formato inválido (MM/AA)';
      
      if (!payment?.cvv?.trim()) newErrors.cvv = 'El CVV es requerido';
      else if (!/^\d{3,4}$/?.test(payment?.cvv)) newErrors.cvv = 'CVV inválido';
      
      if (!payment?.cardholderName?.trim()) newErrors.cardholderName = 'El nombre del titular es requerido';
    }

    return newErrors;
  };

  const handleNextStep = () => {
    let newErrors = {};

    if (currentStep === 2) {
      newErrors = validateShippingForm();
      if (Object.keys(newErrors)?.length === 0) {
        setCurrentStep(3);
      }
    } else if (currentStep === 3) {
      newErrors = validatePaymentForm();
      if (Object.keys(newErrors)?.length === 0 && acceptedTerms && acceptedPrivacy) {
        handlePlaceOrder();
        return;
      }
      if (!acceptedTerms) newErrors.terms = 'Debes aceptar los términos y condiciones';
      if (!acceptedPrivacy) newErrors.privacy = 'Debes aceptar la política de privacidad';
    }

    setErrors(newErrors);
  };

  const handlePrevStep = () => {
    if (currentStep > 2) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handlePlaceOrder = async () => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setCurrentStep(4);
      // In a real app, you would navigate to a success page
      // navigate('/order-confirmation');
    }, 2000);
  };

  const handleApplyCoupon = (code) => {
    // Mock coupon application
    console.log('Applying coupon:', code);
  };

  if (currentStep === 4) {
    return (
      <div className="min-h-screen bg-background">
        <Header cartCount={0} />
        <div className="pt-20">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto mb-6">
              <Icon name="CheckCircle" size={32} className="text-success-foreground" />
            </div>
            <h1 className="font-heading font-bold text-3xl text-foreground mb-4">
              ¡Pedido Confirmado!
            </h1>
            <p className="font-body text-lg text-muted-foreground mb-8">
              Tu pedido #LT-2024-001 ha sido procesado exitosamente.\nRecibirás un email de confirmación en breve.
            </p>
            <div className="space-y-4">
              <Button
                variant="default"
                size="lg"
                onClick={() => navigate('/homepage')}
                className="w-full sm:w-auto"
              >
                Continuar Comprando
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate('/order-history')}
                className="w-full sm:w-auto ml-0 sm:ml-4"
              >
                Ver Mis Pedidos
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header cartCount={cartItems?.length} />
      <div className="pt-16">
        <ProgressIndicator currentStep={currentStep} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Guest Checkout Notice */}
              {isGuestCheckout && (
                <div className="bg-card rounded-lg border border-border p-6">
                  <div className="flex items-start space-x-3">
                    <Icon name="User" size={20} className="text-accent mt-0.5" />
                    <div className="flex-1">
                      <h3 className="font-body font-medium text-foreground mb-2">
                        Checkout como Invitado
                      </h3>
                      <p className="font-body text-sm text-muted-foreground mb-4">
                        Estás realizando tu compra como invitado. ¿Ya tienes una cuenta?
                      </p>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <Button variant="outline" size="sm">
                          Iniciar Sesión
                        </Button>
                        <Button variant="ghost" size="sm">
                          Crear Cuenta
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Shipping Form */}
              {currentStep === 2 && (
                <>
                  <ShippingForm
                    formData={formData?.shipping}
                    onFormChange={handleFormChange}
                    errors={errors}
                  />
                  <ShippingOptions
                    selectedOption={selectedShipping}
                    onOptionChange={setSelectedShipping}
                  />
                </>
              )}

              {/* Payment Form */}
              {currentStep === 3 && (
                <PaymentForm
                  formData={formData?.payment}
                  onFormChange={handleFormChange}
                  errors={errors}
                />
              )}

              {/* Terms and Conditions */}
              {currentStep === 3 && (
                <div className="bg-card rounded-lg border border-border p-6">
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-4">
                    Términos y Condiciones
                  </h3>
                  <div className="space-y-4">
                    <Checkbox
                      label={
                        <span className="font-body text-sm text-foreground">
                          Acepto los{' '}
                          <Link to="/terms" className="text-accent hover:underline">
                            términos y condiciones
                          </Link>{' '}
                          de Lowkey Tees
                        </span>
                      }
                      checked={acceptedTerms}
                      onChange={(e) => setAcceptedTerms(e?.target?.checked)}
                      error={errors?.terms}
                      required
                    />
                    <Checkbox
                      label={
                        <span className="font-body text-sm text-foreground">
                          Acepto la{' '}
                          <Link to="/privacy" className="text-accent hover:underline">
                            política de privacidad
                          </Link>{' '}
                          y el procesamiento de mis datos
                        </span>
                      }
                      checked={acceptedPrivacy}
                      onChange={(e) => setAcceptedPrivacy(e?.target?.checked)}
                      error={errors?.privacy}
                      required
                    />
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex flex-col sm:flex-row justify-between gap-4">
                <Button
                  variant="outline"
                  onClick={currentStep === 2 ? () => navigate('/shopping-cart') : handlePrevStep}
                  className="order-2 sm:order-1"
                >
                  <Icon name="ArrowLeft" size={16} className="mr-2" />
                  {currentStep === 2 ? 'Volver al Carrito' : 'Paso Anterior'}
                </Button>
                
                <Button
                  variant="default"
                  onClick={handleNextStep}
                  loading={isLoading}
                  disabled={currentStep === 3 && (!acceptedTerms || !acceptedPrivacy)}
                  className="order-1 sm:order-2"
                >
                  {currentStep === 3 ? 'Finalizar Pedido' : 'Continuar'}
                  {!isLoading && <Icon name="ArrowRight" size={16} className="ml-2" />}
                </Button>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <OrderSummary
                items={cartItems}
                totals={totals}
                isSticky={true}
                onApplyCoupon={handleApplyCoupon}
              />
            </div>
          </div>
        </div>
      </div>
      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-6 mb-4 md:mb-0">
              <div className="flex items-center space-x-2">
                <Icon name="Shield" size={16} className="text-success" />
                <span className="font-body text-sm text-muted-foreground">Compra Segura</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Truck" size={16} className="text-accent" />
                <span className="font-body text-sm text-muted-foreground">Envío Confiable</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="RotateCcw" size={16} className="text-accent" />
                <span className="font-body text-sm text-muted-foreground">30 Días Devolución</span>
              </div>
            </div>
            <p className="font-body text-sm text-muted-foreground">
              © {new Date()?.getFullYear()} Lowkey Tees. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Checkout;