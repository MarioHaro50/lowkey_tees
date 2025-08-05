import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-muted/30 to-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[500px] lg:min-h-[600px] py-12 lg:py-20">
          {/* Content */}
          <div className="space-y-6 lg:space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium">
                <Icon name="Sparkles" size={14} />
                <span>Nueva Colección 2025</span>
              </div>
              
              <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-foreground leading-tight">
                Camisetas que
                <span className="block text-accent">Definen tu Estilo</span>
              </h1>
              
              <p className="font-body text-lg lg:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0">
                Descubre nuestra colección premium de camisetas diseñadas para el estilo de vida mexicano moderno. 
                Calidad superior, diseños únicos.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                variant="default"
                size="lg"
                asChild
                className="text-base px-8 py-4 h-auto"
              >
                <Link to="/product-catalog">
                  <span className="flex items-center">
                    <Icon name="ShoppingBag" size={18} className="mr-2" />
                    Explorar Colección
                  </span>
                </Link>
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                asChild
                className="text-base px-8 py-4 h-auto"
              >
                <Link to="/product-catalog?category=new">
                  <span className="flex items-center">
                    Ver Novedades
                    <Icon name="ArrowRight" size={18} className="ml-2" />
                  </span>
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 lg:pt-8">
              <div className="text-center lg:text-left">
                <div className="font-heading font-bold text-2xl lg:text-3xl text-foreground">10K+</div>
                <div className="font-body text-sm text-muted-foreground">Clientes Felices</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="font-heading font-bold text-2xl lg:text-3xl text-foreground">4.8</div>
                <div className="font-body text-sm text-muted-foreground">Rating Promedio</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="font-heading font-bold text-2xl lg:text-3xl text-foreground">48h</div>
                <div className="font-body text-sm text-muted-foreground">Envío Express</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative order-first lg:order-last">
            <div className="relative aspect-square lg:aspect-[4/5] max-w-md mx-auto lg:max-w-none">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-primary/20 rounded-2xl rotate-3 scale-105"></div>
              
              {/* Main image container */}
              <div className="relative bg-card border border-border rounded-2xl overflow-hidden shadow-lg">
                <img
                  src="/assets/images/no_image.png"
                  alt="Camiseta Premium Lowkey Tees"
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay badge */}
                <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium">
                  Nuevo
                </div>
                
                {/* Price badge */}
                <div className="absolute bottom-4 right-4 bg-card/90 backdrop-blur-sm border border-border rounded-lg px-3 py-2">
                  <div className="font-heading font-semibold text-foreground">$399 MXN</div>
                  <div className="font-body text-xs text-muted-foreground">Envío gratis</div>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center animate-bounce-gentle">
                <Icon name="Heart" size={24} className="text-accent" />
              </div>
              
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center animate-bounce-gentle" style={{ animationDelay: '0.5s' }}>
                <Icon name="Star" size={20} className="text-primary" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-accent/5 to-transparent rounded-full -translate-y-32 translate-x-32"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-primary/5 to-transparent rounded-full translate-y-48 -translate-x-48"></div>
    </section>
  );
};

export default HeroSection;