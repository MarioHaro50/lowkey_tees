import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import FilterPanel from './components/FilterPanel';
import SortingControls from './components/SortingControls';
import FilterChips from './components/FilterChips';
import ProductGrid from './components/ProductGrid';
import Pagination from './components/Pagination';

const ProductCatalog = () => {
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('popularity');
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [filters, setFilters] = useState({
    sizes: [],
    colors: [],
    priceRanges: [],
    categories: []
  });

  const productsPerPage = 20;

  // Mock product data
  const mockProducts = [
    {
      id: 1,
      name: "Camiseta Básica Premium",
      category: "Básicas",
      price: 299,
      originalPrice: 399,
      images: [
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
        "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400&h=400&fit=crop"
      ],
      rating: 4.5,
      reviews: 128,
      availableSizes: ["XS", "S", "M", "L", "XL"],
      colorVariants: [
        { id: "black", hex: "#000000" },
        { id: "white", hex: "#FFFFFF" },
        { id: "gray", hex: "#6B7280" }
      ],
      stock: 45,
      isNew: false
    },
    {
      id: 2,
      name: "Camiseta Estampada Vintage",
      category: "Estampadas",
      price: 449,
      originalPrice: null,
      images: [
        "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=400&fit=crop",
        "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400&h=400&fit=crop"
      ],
      rating: 4.8,
      reviews: 89,
      availableSizes: ["S", "M", "L", "XL", "XXL"],
      colorVariants: [
        { id: "navy", hex: "#1E3A8A" },
        { id: "red", hex: "#DC2626" }
      ],
      stock: 23,
      isNew: true
    },
    {
      id: 3,
      name: "Camiseta Oversized Minimalista",
      category: "Oversized",
      price: 549,
      originalPrice: 649,
      images: [
        "https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=400&h=400&fit=crop",
        "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&h=400&fit=crop"
      ],
      rating: 4.3,
      reviews: 67,
      availableSizes: ["M", "L", "XL", "XXL"],
      colorVariants: [
        { id: "black", hex: "#000000" },
        { id: "white", hex: "#FFFFFF" },
        { id: "green", hex: "#059669" }
      ],
      stock: 12,
      isNew: false
    },
    {
      id: 4,
      name: "Camiseta Premium Algodón Orgánico",
      category: "Premium",
      price: 699,
      originalPrice: null,
      images: [
        "https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=400&h=400&fit=crop",
        "https://images.unsplash.com/photo-1622445275576-721325763afe?w=400&h=400&fit=crop"
      ],
      rating: 4.9,
      reviews: 156,
      availableSizes: ["XS", "S", "M", "L", "XL", "XXL"],
      colorVariants: [
        { id: "white", hex: "#FFFFFF" },
        { id: "gray", hex: "#6B7280" },
        { id: "navy", hex: "#1E3A8A" }
      ],
      stock: 34,
      isNew: true
    },
    {
      id: 5,
      name: "Camiseta Retro Vintage",
      category: "Vintage",
      price: 399,
      originalPrice: 499,
      images: [
        "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&h=400&fit=crop",
        "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop"
      ],
      rating: 4.2,
      reviews: 94,
      availableSizes: ["S", "M", "L", "XL"],
      colorVariants: [
        { id: "red", hex: "#DC2626" },
        { id: "navy", hex: "#1E3A8A" }
      ],
      stock: 8,
      isNew: false
    },
    {
      id: 6,
      name: "Camiseta Básica Esencial",
      category: "Básicas",
      price: 249,
      originalPrice: null,
      images: [
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
        "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400&h=400&fit=crop"
      ],
      rating: 4.4,
      reviews: 203,
      availableSizes: ["XS", "S", "M", "L", "XL", "XXL"],
      colorVariants: [
        { id: "black", hex: "#000000" },
        { id: "white", hex: "#FFFFFF" },
        { id: "gray", hex: "#6B7280" },
        { id: "navy", hex: "#1E3A8A" }
      ],
      stock: 67,
      isNew: false
    }
  ];

  // Duplicate products to simulate larger catalog
  const allProducts = [...Array(10)]?.flatMap((_, index) => 
    mockProducts?.map(product => ({
      ...product,
      id: product?.id + (index * mockProducts?.length),
      name: `${product?.name} ${index > 0 ? `- Variante ${index + 1}` : ''}`?.trim()
    }))
  );

  const [filteredProducts, setFilteredProducts] = useState(allProducts);

  useEffect(() => {
    applyFiltersAndSort();
  }, [filters, sortBy]);

  const applyFiltersAndSort = () => {
    setLoading(true);
    
    setTimeout(() => {
      let filtered = [...allProducts];

      // Apply size filter
      if (filters?.sizes?.length > 0) {
        filtered = filtered?.filter(product =>
          filters?.sizes?.some(size => 
            product?.availableSizes?.includes(size?.toUpperCase())
          )
        );
      }

      // Apply color filter
      if (filters?.colors?.length > 0) {
        filtered = filtered?.filter(product =>
          filters?.colors?.some(color =>
            product?.colorVariants?.some(variant => variant?.id === color)
          )
        );
      }

      // Apply price range filter
      if (filters?.priceRanges?.length > 0) {
        filtered = filtered?.filter(product => {
          return filters?.priceRanges?.some(range => {
            switch (range) {
              case 'under-200':
                return product?.price < 200;
              case '200-400':
                return product?.price >= 200 && product?.price <= 400;
              case '400-600':
                return product?.price >= 400 && product?.price <= 600;
              case '600-800':
                return product?.price >= 600 && product?.price <= 800;
              case 'over-800':
                return product?.price > 800;
              default:
                return true;
            }
          });
        });
      }

      // Apply category filter
      if (filters?.categories?.length > 0) {
        const categoryMap = {
          basic: 'Básicas',
          graphic: 'Estampadas',
          premium: 'Premium',
          vintage: 'Vintage',
          oversized: 'Oversized'
        };
        
        filtered = filtered?.filter(product =>
          filters?.categories?.some(category =>
            product?.category === categoryMap?.[category]
          )
        );
      }

      // Apply sorting
      filtered?.sort((a, b) => {
        switch (sortBy) {
          case 'price-low':
            return a?.price - b?.price;
          case 'price-high':
            return b?.price - a?.price;
          case 'rating':
            return b?.rating - a?.rating;
          case 'newest':
            return b?.isNew - a?.isNew;
          case 'name':
            return a?.name?.localeCompare(b?.name);
          case 'popularity':
          default:
            return b?.reviews - a?.reviews;
        }
      });

      setFilteredProducts(filtered);
      setCurrentPage(1);
      setLoading(false);
    }, 300);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearAllFilters = () => {
    setFilters({
      sizes: [],
      colors: [],
      priceRanges: [],
      categories: []
    });
  };

  const handleAddToCart = (product) => {
    setCartItems(prev => {
      const existingItem = prev?.find(item => 
        item?.id === product?.id && item?.selectedSize === product?.selectedSize
      );
      
      if (existingItem) {
        return prev?.map(item =>
          item?.id === product?.id && item?.selectedSize === product?.selectedSize
            ? { ...item, quantity: item?.quantity + 1 }
            : item
        );
      }
      
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleToggleWishlist = (productId) => {
    setWishlistItems(prev =>
      prev?.includes(productId)
        ? prev?.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const totalPages = Math.ceil(filteredProducts?.length / productsPerPage);
  const currentProducts = filteredProducts?.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  const cartCount = cartItems?.reduce((sum, item) => sum + item?.quantity, 0);

  return (
    <>
      <Helmet>
        <title>Catálogo de Productos - Lowkey Tees</title>
        <meta name="description" content="Descubre nuestra colección completa de camisetas premium. Filtra por talla, color, precio y categoría para encontrar tu estilo perfecto." />
        <meta name="keywords" content="camisetas, t-shirts, ropa, moda, básicas, estampadas, premium, vintage, oversized" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header 
          cartCount={cartCount}
          onCartClick={() => console.log('Open cart')}
          onSearchClick={() => console.log('Open search')}
        />

        <div className="pt-16 lg:pt-20">
          <div className="flex">
            {/* Desktop Filter Panel */}
            <FilterPanel
              isOpen={isFilterPanelOpen}
              onClose={() => setIsFilterPanelOpen(false)}
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearAll={handleClearAllFilters}
              isMobile={false}
            />

            {/* Main Content */}
            <div className="flex-1 min-w-0">
              {/* Mobile Filter Button */}
              <div className="lg:hidden p-4 border-b border-border bg-card">
                <Button
                  variant="outline"
                  onClick={() => setIsFilterPanelOpen(true)}
                  className="w-full justify-center"
                >
                  <Icon name="Filter" size={16} className="mr-2" />
                  Filtros
                  {(filters?.sizes?.length + filters?.colors?.length + filters?.priceRanges?.length + filters?.categories?.length) > 0 && (
                    <span className="ml-2 bg-accent text-accent-foreground text-xs font-data font-medium rounded-full w-5 h-5 flex items-center justify-center">
                      {filters?.sizes?.length + filters?.colors?.length + filters?.priceRanges?.length + filters?.categories?.length}
                    </span>
                  )}
                </Button>
              </div>

              {/* Sorting Controls */}
              <SortingControls
                sortBy={sortBy}
                onSortChange={setSortBy}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                totalProducts={filteredProducts?.length}
                currentPage={currentPage}
                productsPerPage={productsPerPage}
              />

              {/* Filter Chips */}
              <FilterChips
                filters={filters}
                onRemoveFilter={handleFilterChange}
                onClearAll={handleClearAllFilters}
              />

              {/* Product Grid */}
              <ProductGrid
                products={currentProducts}
                viewMode={viewMode}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                wishlistItems={wishlistItems}
                loading={loading}
              />

              {/* Pagination */}
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
                totalProducts={filteredProducts?.length}
                productsPerPage={productsPerPage}
              />
            </div>
          </div>

          {/* Mobile Filter Panel */}
          <FilterPanel
            isOpen={isFilterPanelOpen}
            onClose={() => setIsFilterPanelOpen(false)}
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearAll={handleClearAllFilters}
            isMobile={true}
          />
        </div>
      </div>
    </>
  );
};

export default ProductCatalog;