import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const EmptyCart = ({ featuredProducts = [] }) => {
  return (
    <div className="text-center py-12 sm:py-16">
      {/* Empty State Icon */}
      <div className="w-24 h-24 mx-auto mb-6 bg-muted rounded-full flex items-center justify-center">
        <Icon name="ShoppingBag" size={48} className="text-muted-foreground" />
      </div>
      {/* Empty State Content */}
      <h2 className="font-heading font-semibold text-2xl text-foreground mb-3">
        Tu carrito está vacío
      </h2>
      <p className="text-muted-foreground font-body text-lg mb-8 max-w-md mx-auto">
        Parece que aún no has agregado ningún producto a tu carrito. 
        ¡Explora nuestra colección y encuentra tu camiseta perfecta!
      </p>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12">
        <Button
          variant="default"
          size="lg"
          asChild
          className="min-w-[200px]"
        >
          <Link to="/product-catalog">
            <Icon name="Grid3X3" size={18} className="mr-2" />
            Ver Catálogo
          </Link>
        </Button>
        <Button
          variant="outline"
          size="lg"
          asChild
          className="min-w-[200px]"
        >
          <Link to="/homepage">
            <Icon name="Home" size={18} className="mr-2" />
            Ir al Inicio
          </Link>
        </Button>
      </div>
      {/* Featured Products */}
      {featuredProducts?.length > 0 && (
        <div className="max-w-4xl mx-auto">
          <h3 className="font-heading font-semibold text-xl text-foreground mb-6">
            Productos Destacados
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts?.slice(0, 3)?.map((product) => (
              <div
                key={product?.id}
                className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-200"
              >
                <div className="aspect-square bg-muted overflow-hidden">
                  <Image
                    src={product?.image}
                    alt={product?.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-heading font-medium text-foreground mb-2 line-clamp-2">
                    {product?.name}
                  </h4>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="font-heading font-semibold text-lg text-accent">
                        ${product?.price?.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN
                      </span>
                      {product?.originalPrice && product?.originalPrice > product?.price && (
                        <span className="text-muted-foreground text-sm line-through">
                          ${product?.originalPrice?.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN
                        </span>
                      )}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                    >
                      <Link to={`/product-detail?id=${product?.id}`}>
                        Ver Detalles
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Benefits Section */}
      <div className="mt-12 pt-8 border-t border-border">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-3 bg-accent/10 rounded-full flex items-center justify-center">
              <Icon name="Truck" size={24} className="text-accent" />
            </div>
            <h4 className="font-heading font-medium text-foreground mb-1">Envío Gratis</h4>
            <p className="text-muted-foreground text-sm">En pedidos mayores a $500 MXN</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-3 bg-accent/10 rounded-full flex items-center justify-center">
              <Icon name="RotateCcw" size={24} className="text-accent" />
            </div>
            <h4 className="font-heading font-medium text-foreground mb-1">Devoluciones</h4>
            <p className="text-muted-foreground text-sm">30 días para cambios y devoluciones</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-3 bg-accent/10 rounded-full flex items-center justify-center">
              <Icon name="Shield" size={24} className="text-accent" />
            </div>
            <h4 className="font-heading font-medium text-foreground mb-1">Compra Segura</h4>
            <p className="text-muted-foreground text-sm">Pagos 100% protegidos</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmptyCart;