import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex?.test(email);
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setError('');

    if (!email) {
      setError('Por favor ingresa tu correo electrónico');
      return;
    }

    if (!validateEmail(email)) {
      setError('Por favor ingresa un correo electrónico válido');
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call - replace with actual newsletter signup
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setIsSubmitted(true);
      setEmail('');
      
      // Reset success state after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error) {
      setError('Hubo un error al procesar tu suscripción. Inténtalo de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const benefits = [
    {
      icon: 'Percent',
      text: 'Descuentos exclusivos'
    },
    {
      icon: 'Sparkles',
      text: 'Primero en conocer novedades'
    },
    {
      icon: 'Gift',
      text: 'Ofertas especiales'
    }
  ];

  return (
    <section className="py-12 lg:py-16 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Header */}
        <div className="mb-8 lg:mb-10">
          <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium mb-4">
            <Icon name="Mail" size={14} />
            <span>Newsletter</span>
          </div>
          
          <h2 className="font-heading font-bold text-2xl lg:text-3xl text-foreground mb-4">
            Únete a la Comunidad Lowkey
          </h2>
          
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Sé el primero en conocer nuestros nuevos diseños, ofertas exclusivas y contenido especial para nuestros suscriptores mexicanos.
          </p>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 lg:mb-10">
          {benefits?.map((benefit, index) => (
            <div key={index} className="flex items-center justify-center space-x-2 text-muted-foreground">
              <Icon name={benefit?.icon} size={16} className="text-accent flex-shrink-0" />
              <span className="font-body text-sm">{benefit?.text}</span>
            </div>
          ))}
        </div>

        {/* Newsletter Form */}
        <div className="max-w-md mx-auto">
          {isSubmitted ? (
            <div className="bg-success/10 border border-success/20 rounded-lg p-6 animate-fade-in">
              <div className="w-12 h-12 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Icon name="Check" size={20} className="text-success" />
              </div>
              <h3 className="font-heading font-semibold text-foreground mb-2">
                ¡Bienvenido a la familia!
              </h3>
              <p className="font-body text-sm text-muted-foreground">
                Tu suscripción fue exitosa. Pronto recibirás nuestras mejores ofertas.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                  <Input
                    type="email"
                    placeholder="tu@correo.com"
                    value={email}
                    onChange={(e) => setEmail(e?.target?.value)}
                    className={`w-full ${error ? 'border-destructive focus:ring-destructive' : ''}`}
                    disabled={isSubmitting}
                  />
                  {error && (
                    <p className="mt-2 text-sm text-destructive text-left flex items-center">
                      <Icon name="AlertCircle" size={14} className="mr-1 flex-shrink-0" />
                      {error}
                    </p>
                  )}
                </div>
                
                <Button
                  type="submit"
                  variant="default"
                  size="lg"
                  loading={isSubmitting}
                  disabled={isSubmitting}
                  className="sm:px-8"
                >
                  {isSubmitting ? (
                    <>
                      <Icon name="Loader2" size={16} className="mr-2 animate-spin" />
                      Suscribiendo...
                    </>
                  ) : (
                    <>
                      <Icon name="Mail" size={16} className="mr-2" />
                      Suscribirse
                    </>
                  )}
                </Button>
              </div>
            </form>
          )}

          {/* Privacy Notice */}
          <p className="font-body text-xs text-muted-foreground mt-4">
            Al suscribirte aceptas recibir correos promocionales. Puedes darte de baja en cualquier momento.{' '}
            <a href="#" className="text-accent hover:text-accent/80 underline underline-offset-2">
              Política de privacidad
            </a>
          </p>
        </div>

        {/* Social Media */}
        <div className="mt-8 lg:mt-10 pt-8 border-t border-border/50">
          <p className="font-body text-sm text-muted-foreground mb-4">
            Síguenos en redes sociales
          </p>
          
          <div className="flex items-center justify-center space-x-4">
            {[
              { name: 'Instagram', icon: 'Instagram' },
              { name: 'Facebook', icon: 'Facebook' },
              { name: 'Twitter', icon: 'Twitter' },
              { name: 'TikTok', icon: 'Music' }
            ]?.map((social, index) => (
              <a
                key={index}
                href="#"
                className="w-10 h-10 bg-muted hover:bg-accent/10 rounded-full flex items-center justify-center text-muted-foreground hover:text-accent transition-all duration-200 group"
                aria-label={`Seguir en ${social?.name}`}
              >
                <Icon name={social?.icon} size={16} className="group-hover:scale-110 transition-transform duration-200" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;