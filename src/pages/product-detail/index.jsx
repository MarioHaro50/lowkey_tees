import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import ProductImageGallery from './components/ProductImageGallery';
import ProductInfo from './components/ProductInfo';
import ProductTabs from './components/ProductTabs';
import RelatedProducts from './components/RelatedProducts';
import Breadcrumb from './components/Breadcrumb';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const ProductDetail = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const productId = searchParams?.get('id') || '1';

  // Product state
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [recentlyViewed, setRecentlyViewed] = useState([]);

  // Mock product data
  const mockProducts = [
    {
      id: '1',
      name: 'Camiseta Básica Premium',
      price: 299,
      originalPrice: 399,
      discount: 25,
      rating: 4.5,
      reviewCount: 128,
      inStock: true,
      stockCount: 15,
      maxQuantity: 5,
      images: [
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=800&fit=crop',
        'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&h=800&fit=crop',
        'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&h=800&fit=crop',
        'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&h=800&fit=crop'
      ],
      description: `Nuestra camiseta básica premium está confeccionada con algodón 100% orgánico de la más alta calidad. \nDiseñada para ofrecer comodidad excepcional y durabilidad, esta prenda es perfecta para el uso diario.\n\nCon un corte moderno y versátil, se adapta a cualquier ocasión, desde looks casuales hasta combinaciones más elegantes. La tela suave y transpirable garantiza frescura durante todo el día.`,
      features: [
        'Algodón 100% orgánico certificado',
        'Corte moderno y cómodo',
        'Costuras reforzadas para mayor durabilidad',
        'Tela pre-encogida',
        'Cuello redondo clásico',
        'Disponible en múltiples colores'
      ],
      specifications: {
        material: 'Algodón 100% orgánico',
        peso: '180 GSM',
        corte: 'Regular fit',
        cuello: 'Redondo',
        manga: 'Corta',
        origen: 'México'
      },
      colors: [
        { id: 'white', name: 'Blanco', hex: '#FFFFFF' },
        { id: 'black', name: 'Negro', hex: '#000000' },
        { id: 'gray', name: 'Gris', hex: '#6B7280' },
        { id: 'navy', name: 'Azul Marino', hex: '#1E3A8A' },
        { id: 'red', name: 'Rojo', hex: '#DC2626' }
      ],
      sizes: [
        { id: 'xs', name: 'XS', available: true },
        { id: 's', name: 'S', available: true },
        { id: 'm', name: 'M', available: true },
        { id: 'l', name: 'L', available: true },
        { id: 'xl', name: 'XL', available: false },
        { id: 'xxl', name: 'XXL', available: true }
      ],
      careInstructions: {
        washing: [
          'Lavar a máquina en agua fría (30°C máximo)',
          'Usar detergente suave sin blanqueador',
          'Lavar con colores similares',
          'No usar suavizante en exceso'
        ],
        drying: [
          'Secar al aire libre preferiblemente',
          'Evitar la exposición directa al sol',
          'Si usas secadora, usar temperatura baja',
          'Retirar inmediatamente para evitar arrugas'
        ]
      },
      ratingDistribution: {
        5: 78,
        4: 32,
        3: 12,
        2: 4,
        1: 2
      },
      reviews: [
        {
          id: 1,
          author: 'María González',
          rating: 5,
          title: 'Excelente calidad',
          comment: 'La tela es muy suave y cómoda. El corte es perfecto y la calidad es excepcional. Definitivamente compraré más colores.',
          date: '2024-07-28',
          verified: true
        },
        {
          id: 2,
          author: 'Carlos Rodríguez',
          rating: 4,
          title: 'Muy buena compra',
          comment: 'Buena relación calidad-precio. La camiseta es cómoda y el material se siente premium. Solo le doy 4 estrellas porque tardó un poco en llegar.',
          date: '2024-07-25',
          verified: true
        },
        {
          id: 3,
          author: 'Ana López',
          rating: 5,
          title: 'Perfecta para el día a día',
          comment: 'Me encanta esta camiseta. Es muy versátil y combina con todo. La he lavado varias veces y mantiene su forma y color.',
          date: '2024-07-20',
          verified: true
        }
      ],
      shippingOptions: [
        {
          id: 'standard',
          name: 'Envío Estándar',
          description: 'Entrega en 5-7 días hábiles',
          deliveryTime: '5-7 días hábiles',
          price: 0,
          icon: 'Truck'
        },
        {
          id: 'express',
          name: 'Envío Express',
          description: 'Entrega en 2-3 días hábiles',
          deliveryTime: '2-3 días hábiles',
          price: 99,
          icon: 'Zap'
        },
        {
          id: 'same-day',
          name: 'Entrega el Mismo Día',
          description: 'Solo disponible en CDMX y área metropolitana',
          deliveryTime: 'Mismo día',
          price: 199,
          icon: 'Clock'
        }
      ]
    },
    {
      id: '2',
      name: 'Camiseta Vintage Retro',
      price: 349,
      originalPrice: null,
      discount: null,
      rating: 4.3,
      reviewCount: 89,
      inStock: true,
      stockCount: 8,
      maxQuantity: 3,
      images: [
        'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&h=800&fit=crop',
        'https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=800&h=800&fit=crop'
      ],
      colors: [
        { id: 'vintage-blue', name: 'Azul Vintage', hex: '#4A90E2' },
        { id: 'vintage-green', name: 'Verde Vintage', hex: '#7ED321' }
      ],
      sizes: [
        { id: 's', name: 'S', available: true },
        { id: 'm', name: 'M', available: true },
        { id: 'l', name: 'L', available: false },
        { id: 'xl', name: 'XL', available: true }
      ]
    },
    {
      id: '3',
      name: 'Camiseta Deportiva Pro',
      price: 449,
      originalPrice: 549,
      discount: 18,
      rating: 4.7,
      reviewCount: 156,
      inStock: true,
      stockCount: 22,
      maxQuantity: 4,
      images: [
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=800&fit=crop',
        'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&h=800&fit=crop'
      ],
      colors: [
        { id: 'sport-black', name: 'Negro Deportivo', hex: '#1A1A1A' },
        { id: 'sport-blue', name: 'Azul Deportivo', hex: '#0066CC' }
      ],
      sizes: [
        { id: 's', name: 'S', available: true },
        { id: 'm', name: 'M', available: true },
        { id: 'l', name: 'L', available: true },
        { id: 'xl', name: 'XL', available: true }
      ]
    }
  ];

  // Find current product
  useEffect(() => {
    const foundProduct = mockProducts?.find(p => p?.id === productId);
    if (foundProduct) {
      setProduct(foundProduct);
      setSelectedColor(foundProduct?.colors?.[0]);
      setSelectedSize(foundProduct?.sizes?.find(size => size?.available));
      
      // Add to recently viewed
      const viewed = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
      const updatedViewed = [productId, ...viewed?.filter(id => id !== productId)]?.slice(0, 5);
      localStorage.setItem('recentlyViewed', JSON.stringify(updatedViewed));
      setRecentlyViewed(updatedViewed);
    }
  }, [productId]);

  // Load cart count and wishlist status
  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartCount(cart?.reduce((total, item) => total + item?.quantity, 0));
    
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    setIsInWishlist(wishlist?.includes(productId));
  }, [productId]);

  const handleAddToCart = async () => {
    if (!selectedSize || !selectedColor) return;

    const cartItem = {
      id: `${product?.id}-${selectedSize?.id}-${selectedColor?.id}`,
      productId: product?.id,
      name: product?.name,
      price: product?.price,
      image: product?.images?.[0],
      size: selectedSize,
      color: selectedColor,
      quantity: quantity
    };

    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItemIndex = cart?.findIndex(item => item?.id === cartItem?.id);

    if (existingItemIndex >= 0) {
      cart[existingItemIndex].quantity += quantity;
    } else {
      cart?.push(cartItem);
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    setCartCount(cart?.reduce((total, item) => total + item?.quantity, 0));

    // Show success message (you could implement a toast notification here)
    console.log('Producto agregado al carrito');
  };

  const handleToggleWishlist = () => {
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    let updatedWishlist;

    if (isInWishlist) {
      updatedWishlist = wishlist?.filter(id => id !== productId);
    } else {
      updatedWishlist = [...wishlist, productId];
    }

    localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
    setIsInWishlist(!isInWishlist);
  };

  const handleCartClick = () => {
    navigate('/shopping-cart');
  };

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header cartCount={cartCount} onCartClick={handleCartClick} />
        <div className="pt-20 flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <Icon name="Package" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h2 className="text-xl font-heading font-semibold text-foreground mb-2">
              Producto no encontrado
            </h2>
            <p className="text-muted-foreground mb-4">
              El producto que buscas no existe o ha sido removido.
            </p>
            <Button onClick={() => navigate('/product-catalog')}>
              Ver Catálogo
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const breadcrumbItems = [
    { label: 'Inicio', href: '/homepage' },
    { label: 'Catálogo', href: '/product-catalog' },
    { label: 'Camisetas', href: '/product-catalog?category=camisetas' },
    { label: product?.name }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header 
        cartCount={cartCount} 
        onCartClick={handleCartClick}
        isAuthenticated={false}
      />
      <main className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumb */}
          <div className="mb-6">
            <Breadcrumb items={breadcrumbItems} />
          </div>

          {/* Product Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
            {/* Product Images */}
            <div className="order-1">
              <ProductImageGallery 
                images={product?.images} 
                productName={product?.name}
              />
            </div>

            {/* Product Information */}
            <div className="order-2">
              <ProductInfo
                product={product}
                selectedSize={selectedSize}
                setSelectedSize={setSelectedSize}
                selectedColor={selectedColor}
                setSelectedColor={setSelectedColor}
                quantity={quantity}
                setQuantity={setQuantity}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                isInWishlist={isInWishlist}
              />
            </div>
          </div>

          {/* Product Details Tabs */}
          <div className="mb-12">
            <ProductTabs product={product} />
          </div>

          {/* Related Products */}
          <RelatedProducts 
            products={mockProducts} 
            currentProductId={product?.id}
          />
        </div>
      </main>
      {/* Mobile Sticky Add to Cart */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 z-40">
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <div className="text-sm text-muted-foreground">Precio</div>
            <div className="text-lg font-heading font-bold text-accent">
              {new Intl.NumberFormat('es-MX', {
                style: 'currency',
                currency: 'MXN'
              })?.format(product?.price * quantity)}
            </div>
          </div>
          
          <Button
            variant="default"
            onClick={handleAddToCart}
            disabled={!selectedSize || !selectedColor}
            className="flex-1"
            iconName="ShoppingBag"
            iconPosition="left"
          >
            Agregar al Carrito
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;