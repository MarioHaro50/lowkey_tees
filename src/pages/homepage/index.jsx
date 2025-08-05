import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import FeaturedProducts from './components/FeaturedProducts';
import TrustSignals from './components/TrustSignals';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

const Homepage = () => {
  const [cartCount, setCartCount] = useState(0);
  
  // Mock product data - in real app this would come from API
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [bestsellerProducts, setBestsellerProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call for featured products
    const fetchProducts = async () => {
      try {
        // Mock data - replace with actual API call
        const mockFeaturedProducts = [
          {
            id: 1,
            name: 'Camiseta Minimalista',
            category: 'Básicos',
            price: 399,
            originalPrice: 499,
            rating: 4.8,
            reviews: 124,
            images: ['/assets/images/no_image.png'],
            availableSizes: ['S', 'M', 'L', 'XL'],
            colorVariants: [
              { id: 1, hex: '#000000' },
              { id: 2, hex: '#FFFFFF' },
              { id: 3, hex: '#9CA3AF' }
            ],
            isNew: true,
            stock: 15
          },
          {
            id: 2,
            name: 'Camiseta Vintage',
            category: 'Retro',
            price: 449,
            originalPrice: 549,
            rating: 4.6,
            reviews: 89,
            images: ['/assets/images/no_image.png'],
            availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
            colorVariants: [
              { id: 1, hex: '#8B4513' },
              { id: 2, hex: '#2F4F4F' }
            ],
            stock: 8
          },
          {
            id: 3,
            name: 'Camiseta Premium',
            category: 'Premium',
            price: 599,
            rating: 4.9,
            reviews: 203,
            images: ['/assets/images/no_image.png'],
            availableSizes: ['S', 'M', 'L', 'XL'],
            colorVariants: [
              { id: 1, hex: '#1F2937' },
              { id: 2, hex: '#D4AF37' }
            ],
            stock: 12
          },
          {
            id: 4,
            name: 'Camiseta Casual',
            category: 'Casual',
            price: 349,
            originalPrice: 429,
            rating: 4.4,
            reviews: 67,
            images: ['/assets/images/no_image.png'],
            availableSizes: ['M', 'L', 'XL'],
            colorVariants: [
              { id: 1, hex: '#3B82F6' },
              { id: 2, hex: '#EF4444' }
            ],
            stock: 20
          }
        ];

        const mockBestsellerProducts = [
          {
            id: 5,
            name: 'Camiseta Bestseller',
            category: 'Populares',
            price: 379,
            rating: 4.7,
            reviews: 312,
            images: ['/assets/images/no_image.png'],
            availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
            colorVariants: [
              { id: 1, hex: '#000000' },
              { id: 2, hex: '#FFFFFF' }
            ],
            stock: 25
          },
          {
            id: 6,
            name: 'Camiseta Clásica',
            category: 'Clásicos',
            price: 329,
            originalPrice: 399,
            rating: 4.5,
            reviews: 189,
            images: ['/assets/images/no_image.png'],
            availableSizes: ['S', 'M', 'L', 'XL'],
            colorVariants: [
              { id: 1, hex: '#6B7280' }
            ],
            stock: 18
          }
        ];

        setFeaturedProducts(mockFeaturedProducts);
        setBestsellerProducts(mockBestsellerProducts);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching products:', error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleCartClick = () => {
    // Navigate to cart page
    window.location.href = '/shopping-cart';
  };

  const handleSearchClick = (isOpen) => {
    // Handle search functionality
    console.log('Search clicked:', isOpen);
  };

  const handleMenuToggle = (isOpen) => {
    // Handle mobile menu toggle
    console.log('Menu toggled:', isOpen);
  };

  const handleAddToCart = (product) => {
    setCartCount(prev => prev + 1);
    console.log('Added to cart:', product);
  };

  const handleToggleWishlist = (productId) => {
    console.log('Toggle wishlist for product:', productId);
  };

  return (
    <>
      <Helmet>
        <title>Lowkey Tees - Camisetas de Calidad Premium | México</title>
        <meta name="description" content="Descubre nuestra colección de camisetas premium con envío gratis en México. Diseños únicos, calidad superior y precios accesibles." />
        <meta name="keywords" content="camisetas, t-shirts, ropa casual, México, envío gratis, calidad premium" />
        <meta property="og:title" content="Lowkey Tees - Camisetas de Calidad Premium" />
        <meta property="og:description" content="Descubre nuestra colección de camisetas premium con envío gratis en México." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/homepage" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header
          cartCount={cartCount}
          onCartClick={handleCartClick}
          onSearchClick={handleSearchClick}
          onMenuToggle={handleMenuToggle}
        />

        <main className="pt-16 lg:pt-20">
          {/* Hero Section */}
          <HeroSection />

          {/* Featured Products Section */}
          <FeaturedProducts
            products={featuredProducts}
            loading={loading}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
          />

          {/* Bestseller Products Section */}
          <section className="py-12 lg:py-16 bg-muted/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-8 lg:mb-12">
                <h2 className="font-heading font-semibold text-2xl lg:text-3xl text-foreground mb-4">
                  Más Vendidos
                </h2>
                <p className="font-body text-muted-foreground max-w-2xl mx-auto">
                  Los favoritos de nuestros clientes. Camisetas que han conquistado corazones mexicanos.
                </p>
              </div>

              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {[...Array(4)]?.map((_, index) => (
                    <div key={index} className="bg-card border border-border rounded-lg overflow-hidden animate-pulse">
                      <div className="aspect-square bg-muted"></div>
                      <div className="p-4">
                        <div className="h-4 bg-muted rounded mb-2"></div>
                        <div className="h-3 bg-muted rounded w-1/2 mb-3"></div>
                        <div className="h-5 bg-muted rounded w-1/3"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {bestsellerProducts?.map((product) => (
                    <div key={product?.id} className="group bg-card border border-border rounded-lg overflow-hidden hover:shadow-md transition-all duration-300">
                      <Link to={`/product-detail?id=${product?.id}`} className="block">
                        <div className="relative aspect-square overflow-hidden bg-muted">
                          <img
                            src={product?.images?.[0]}
                            alt={product?.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          
                          {product?.originalPrice && (
                            <div className="absolute top-3 left-3 bg-destructive text-destructive-foreground text-xs font-data font-medium px-2 py-1 rounded">
                              -{Math.round(((product?.originalPrice - product?.price) / product?.originalPrice) * 100)}%
                            </div>
                          )}
                        </div>

                        <div className="p-4">
                          <h3 className="font-heading font-semibold text-foreground group-hover:text-accent transition-colors duration-200 truncate mb-1">
                            {product?.name}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-3">{product?.category}</p>

                          <div className="flex items-center space-x-2 mb-3">
                            <span className="font-heading font-semibold text-lg text-foreground">
                              ${product?.price?.toLocaleString('es-MX')} MXN
                            </span>
                            {product?.originalPrice && (
                              <span className="font-body text-sm text-muted-foreground line-through">
                                ${product?.originalPrice?.toLocaleString('es-MX')}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-1">
                              <span className="font-data text-sm text-foreground">★</span>
                              <span className="font-data text-sm text-foreground">{product?.rating}</span>
                              <span className="font-data text-xs text-muted-foreground">({product?.reviews})</span>
                            </div>
                            <span className="text-xs font-data text-muted-foreground">
                              {product?.availableSizes?.length} tallas
                            </span>
                          </div>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              )}

              <div className="text-center mt-8 lg:mt-12">
                <Link
                  to="/product-catalog"
                  className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md font-heading font-medium transition-colors duration-200"
                >
                  Ver Todos los Productos
                </Link>
              </div>
            </div>
          </section>

          {/* Trust Signals */}
          <TrustSignals />

          {/* Newsletter Section */}
          <Newsletter />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Homepage;