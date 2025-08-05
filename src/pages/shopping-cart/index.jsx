import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import CartItem from './components/CartItem';
import OrderSummary from './components/OrderSummary';
import EmptyCart from './components/EmptyCart';
import RecommendedProducts from './components/RecommendedProducts';
import SavedItems from './components/SavedItems';

const ShoppingCart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [savedItems, setSavedItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showUndoRemove, setShowUndoRemove] = useState(null);

  // Mock cart data
  const mockCartItems = [
    {
      id: 1,
      name: "Camiseta Básica Premium Negro",
      price: 299.00,
      originalPrice: 399.00,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
      size: "M",
      color: "Negro",
      quantity: 2,
      stock: 15
    },
    {
      id: 2,
      name: "Camiseta Oversize Blanca",
      price: 349.00,
      image: "https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?w=400&h=400&fit=crop",
      size: "L",
      color: "Blanco",
      quantity: 1,
      stock: 8
    },
    {
      id: 3,
      name: "Camiseta Vintage Gris",
      price: 279.00,
      originalPrice: 329.00,
      image: "https://images.pixabay.com/photo/2016/12/06/09/31/blank-1886008_1280.jpg?w=400&h=400&fit=crop",
      size: "S",
      color: "Gris",
      quantity: 1,
      stock: 3
    }
  ];

  // Mock saved items
  const mockSavedItems = [
    {
      id: 4,
      name: "Camiseta Rayas Azul",
      price: 329.00,
      image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&h=400&fit=crop",
      size: "M",
      color: "Azul",
      stock: 12
    },
    {
      id: 5,
      name: "Camiseta Pocket Roja",
      price: 259.00,
      originalPrice: 299.00,
      image: "https://images.pexels.com/photos/8532617/pexels-photo-8532617.jpeg?w=400&h=400&fit=crop",
      size: "L",
      color: "Rojo",
      stock: 0
    }
  ];

  // Mock recommended products
  const mockRecommendedProducts = [
    {
      id: 6,
      name: "Camiseta Minimalista Negra",
      price: 289.00,
      image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400&h=400&fit=crop",
      colors: ["Negro", "Blanco", "Gris"],
      rating: 4.8,
      stock: 20,
      isNew: true
    },
    {
      id: 7,
      name: "Camiseta Urbana Blanca",
      price: 319.00,
      originalPrice: 399.00,
      image: "https://images.pixabay.com/photo/2016/12/06/09/30/blank-1886001_1280.jpg?w=400&h=400&fit=crop",
      colors: ["Blanco", "Negro"],
      rating: 4.6,
      stock: 15,
      discount: 20
    },
    {
      id: 8,
      name: "Camiseta Casual Gris",
      price: 269.00,
      image: "https://images.pexels.com/photos/8532618/pexels-photo-8532618.jpeg?w=400&h=400&fit=crop",
      colors: ["Gris", "Azul", "Verde"],
      rating: 4.7,
      stock: 8
    },
    {
      id: 9,
      name: "Camiseta Premium Azul",
      price: 359.00,
      image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&h=400&fit=crop",
      colors: ["Azul", "Negro", "Blanco"],
      rating: 4.9,
      stock: 25
    }
  ];

  // Mock featured products for empty state
  const mockFeaturedProducts = [
    {
      id: 10,
      name: "Camiseta Esencial Negra",
      price: 249.00,
      originalPrice: 299.00,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop"
    },
    {
      id: 11,
      name: "Camiseta Clásica Blanca",
      price: 229.00,
      image: "https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?w=400&h=400&fit=crop"
    },
    {
      id: 12,
      name: "Camiseta Moderna Gris",
      price: 279.00,
      image: "https://images.pixabay.com/photo/2016/12/06/09/31/blank-1886008_1280.jpg?w=400&h=400&fit=crop"
    }
  ];

  useEffect(() => {
    // Initialize cart items
    setCartItems(mockCartItems);
    setSavedItems(mockSavedItems);
  }, []);

  // Calculate totals
  const subtotal = cartItems?.reduce((sum, item) => sum + (item?.price * item?.quantity), 0);
  const tax = subtotal * 0.16; // 16% IVA
  const shipping = subtotal >= 500 ? 0 : 99; // Free shipping over $500 MXN
  const total = subtotal + tax + shipping;

  const handleUpdateQuantity = (itemId, newQuantity) => {
    setCartItems(prevItems =>
      prevItems?.map(item =>
        item?.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemoveItem = async (itemId) => {
    const removedItem = cartItems?.find(item => item?.id === itemId);
    setCartItems(prevItems => prevItems?.filter(item => item?.id !== itemId));
    
    // Show undo option
    setShowUndoRemove({
      item: removedItem,
      timeout: setTimeout(() => setShowUndoRemove(null), 5000)
    });
  };

  const handleUndoRemove = () => {
    if (showUndoRemove) {
      setCartItems(prevItems => [...prevItems, showUndoRemove?.item]);
      clearTimeout(showUndoRemove?.timeout);
      setShowUndoRemove(null);
    }
  };

  const handleSaveForLater = (itemId) => {
    const item = cartItems?.find(item => item?.id === itemId);
    if (item) {
      setSavedItems(prevItems => [...prevItems, { ...item, quantity: 1 }]);
      setCartItems(prevItems => prevItems?.filter(item => item?.id !== itemId));
    }
  };

  const handleMoveToCart = (itemId) => {
    const item = savedItems?.find(item => item?.id === itemId);
    if (item && item?.stock > 0) {
      setCartItems(prevItems => [...prevItems, { ...item, quantity: 1 }]);
      setSavedItems(prevItems => prevItems?.filter(item => item?.id !== itemId));
    }
  };

  const handleRemoveFromSaved = (itemId) => {
    setSavedItems(prevItems => prevItems?.filter(item => item?.id !== itemId));
  };

  const handleApplyPromoCode = async (code) => {
    // Mock promo code validation
    const validCodes = {
      'LOWKEY10': { discount: subtotal * 0.1, message: '10% de descuento aplicado' },
      'PRIMERA20': { discount: subtotal * 0.2, message: '20% de descuento para nuevos clientes' },
      'ENVIOGRATIS': { discount: shipping, message: 'Envío gratis aplicado' }
    };

    return new Promise((resolve) => {
      setTimeout(() => {
        if (validCodes[code]) {
          resolve({ success: true, ...validCodes[code] });
        } else {
          resolve({ success: false, message: 'Código promocional inválido o expirado' });
        }
      }, 1000);
    });
  };

  const handleProceedToCheckout = () => {
    setIsLoading(true);
    setTimeout(() => {
      navigate('/checkout');
    }, 1500);
  };

  const handleAddToCart = (product) => {
    const existingItem = cartItems?.find(item => 
      item?.id === product?.id && 
      item?.size === product?.size && 
      item?.color === product?.color
    );

    if (existingItem) {
      handleUpdateQuantity(existingItem?.id, existingItem?.quantity + 1);
    } else {
      setCartItems(prevItems => [...prevItems, product]);
    }
  };

  return (
    <>
      <Helmet>
        <title>Carrito de Compras - Lowkey Tees</title>
        <meta name="description" content="Revisa y modifica los productos en tu carrito de compras. Procede al pago de forma segura en Lowkey Tees." />
        <meta name="keywords" content="carrito, compras, checkout, camisetas, Lowkey Tees" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header 
          cartCount={cartItems?.reduce((sum, item) => sum + item?.quantity, 0)}
          isAuthenticated={false}
        />

        <main className="pt-20 pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav className="flex items-center space-x-2 text-sm font-body text-muted-foreground mb-8">
              <Link to="/homepage" className="hover:text-accent transition-colors duration-200">
                Inicio
              </Link>
              <Icon name="ChevronRight" size={16} />
              <span className="text-foreground">Carrito de Compras</span>
            </nav>

            {cartItems?.length === 0 ? (
              <EmptyCart featuredProducts={mockFeaturedProducts} />
            ) : (
              <>
                {/* Page Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                  <div>
                    <h1 className="font-heading font-bold text-3xl text-foreground mb-2">
                      Carrito de Compras
                    </h1>
                    <p className="text-muted-foreground font-body">
                      {cartItems?.length} {cartItems?.length === 1 ? 'producto' : 'productos'} en tu carrito
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    asChild
                    className="w-fit"
                  >
                    <Link to="/product-catalog">
                      <Icon name="ArrowLeft" size={16} className="mr-2" />
                      Continuar Comprando
                    </Link>
                  </Button>
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Cart Items */}
                  <div className="lg:col-span-2 space-y-4">
                    {cartItems?.map((item) => (
                      <CartItem
                        key={`${item?.id}-${item?.size}-${item?.color}`}
                        item={item}
                        onUpdateQuantity={handleUpdateQuantity}
                        onRemove={handleRemoveItem}
                        onSaveForLater={handleSaveForLater}
                      />
                    ))}

                    {/* Saved Items */}
                    <SavedItems
                      items={savedItems}
                      onMoveToCart={handleMoveToCart}
                      onRemoveFromSaved={handleRemoveFromSaved}
                    />
                  </div>

                  {/* Order Summary */}
                  <div className="lg:col-span-1">
                    <OrderSummary
                      subtotal={subtotal}
                      tax={tax}
                      shipping={shipping}
                      total={total}
                      onApplyPromoCode={handleApplyPromoCode}
                      onProceedToCheckout={handleProceedToCheckout}
                      isLoading={isLoading}
                    />
                  </div>
                </div>

                {/* Recommended Products */}
                <RecommendedProducts
                  products={mockRecommendedProducts}
                  onAddToCart={handleAddToCart}
                />
              </>
            )}
          </div>
        </main>

        {/* Undo Remove Toast */}
        {showUndoRemove && (
          <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-96 z-50">
            <div className="bg-card border border-border rounded-lg shadow-lg p-4 animate-slide-up">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Icon name="Trash2" size={16} className="text-muted-foreground" />
                  <span className="font-body text-sm text-foreground">
                    Producto eliminado del carrito
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleUndoRemove}
                    className="text-accent hover:text-accent/80"
                  >
                    Deshacer
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      clearTimeout(showUndoRemove?.timeout);
                      setShowUndoRemove(null);
                    }}
                    className="text-muted-foreground hover:text-foreground p-1"
                  >
                    <Icon name="X" size={14} />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ShoppingCart;