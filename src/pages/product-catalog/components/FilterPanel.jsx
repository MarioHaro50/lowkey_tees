import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ 
  isOpen, 
  onClose, 
  filters, 
  onFilterChange, 
  onClearAll,
  isMobile = false 
}) => {
  const [expandedSections, setExpandedSections] = useState({
    size: true,
    color: true,
    price: true,
    category: true
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev?.[section]
    }));
  };

  const sizeOptions = [
    { id: 'xs', label: 'XS', count: 24 },
    { id: 's', label: 'S', count: 45 },
    { id: 'm', label: 'M', count: 67 },
    { id: 'l', label: 'L', count: 52 },
    { id: 'xl', label: 'XL', count: 38 },
    { id: 'xxl', label: 'XXL', count: 19 }
  ];

  const colorOptions = [
    { id: 'black', label: 'Negro', hex: '#000000', count: 89 },
    { id: 'white', label: 'Blanco', hex: '#FFFFFF', count: 76 },
    { id: 'gray', label: 'Gris', hex: '#6B7280', count: 54 },
    { id: 'navy', label: 'Azul Marino', hex: '#1E3A8A', count: 43 },
    { id: 'red', label: 'Rojo', hex: '#DC2626', count: 32 },
    { id: 'green', label: 'Verde', hex: '#059669', count: 28 }
  ];

  const priceRanges = [
    { id: 'under-200', label: 'Menos de $200', min: 0, max: 199, count: 23 },
    { id: '200-400', label: '$200 - $400', min: 200, max: 400, count: 67 },
    { id: '400-600', label: '$400 - $600', min: 400, max: 600, count: 45 },
    { id: '600-800', label: '$600 - $800', min: 600, max: 800, count: 32 },
    { id: 'over-800', label: 'Más de $800', min: 800, max: 9999, count: 18 }
  ];

  const categoryOptions = [
    { id: 'basic', label: 'Básicas', count: 89 },
    { id: 'graphic', label: 'Estampadas', count: 76 },
    { id: 'premium', label: 'Premium', count: 43 },
    { id: 'vintage', label: 'Vintage', count: 32 },
    { id: 'oversized', label: 'Oversized', count: 28 }
  ];

  const handleSizeChange = (sizeId, checked) => {
    const newSizes = checked 
      ? [...filters?.sizes, sizeId]
      : filters?.sizes?.filter(s => s !== sizeId);
    onFilterChange({ ...filters, sizes: newSizes });
  };

  const handleColorChange = (colorId, checked) => {
    const newColors = checked 
      ? [...filters?.colors, colorId]
      : filters?.colors?.filter(c => c !== colorId);
    onFilterChange({ ...filters, colors: newColors });
  };

  const handlePriceChange = (priceId, checked) => {
    const newPrices = checked 
      ? [...filters?.priceRanges, priceId]
      : filters?.priceRanges?.filter(p => p !== priceId);
    onFilterChange({ ...filters, priceRanges: newPrices });
  };

  const handleCategoryChange = (categoryId, checked) => {
    const newCategories = checked 
      ? [...filters?.categories, categoryId]
      : filters?.categories?.filter(c => c !== categoryId);
    onFilterChange({ ...filters, categories: newCategories });
  };

  const FilterSection = ({ title, isExpanded, onToggle, children }) => (
    <div className="border-b border-border pb-6 mb-6 last:border-b-0 last:pb-0 last:mb-0">
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full text-left mb-4 group"
      >
        <h3 className="font-heading font-semibold text-foreground group-hover:text-accent transition-colors duration-200">
          {title}
        </h3>
        <Icon 
          name={isExpanded ? "ChevronUp" : "ChevronDown"} 
          size={16} 
          className="text-muted-foreground group-hover:text-accent transition-colors duration-200" 
        />
      </button>
      {isExpanded && (
        <div className="space-y-3 animate-fade-in">
          {children}
        </div>
      )}
    </div>
  );

  const content = (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-border">
        <h2 className="font-heading font-semibold text-lg text-foreground">
          Filtros
        </h2>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearAll}
            className="text-muted-foreground hover:text-foreground"
          >
            Limpiar
          </Button>
          {isMobile && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground"
            >
              <Icon name="X" size={20} />
            </Button>
          )}
        </div>
      </div>

      {/* Filters Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {/* Size Filter */}
        <FilterSection
          title="Talla"
          isExpanded={expandedSections?.size}
          onToggle={() => toggleSection('size')}
        >
          <div className="grid grid-cols-3 gap-2">
            {sizeOptions?.map((size) => (
              <label
                key={size?.id}
                className={`flex items-center justify-center p-3 border rounded-md cursor-pointer transition-all duration-200 hover:border-accent ${
                  filters?.sizes?.includes(size?.id)
                    ? 'border-accent bg-accent/10 text-accent' :'border-border text-foreground hover:bg-muted'
                }`}
              >
                <input
                  type="checkbox"
                  checked={filters?.sizes?.includes(size?.id)}
                  onChange={(e) => handleSizeChange(size?.id, e?.target?.checked)}
                  className="sr-only"
                />
                <span className="font-body font-medium text-sm">{size?.label}</span>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Color Filter */}
        <FilterSection
          title="Color"
          isExpanded={expandedSections?.color}
          onToggle={() => toggleSection('color')}
        >
          <div className="space-y-2">
            {colorOptions?.map((color) => (
              <label
                key={color?.id}
                className="flex items-center space-x-3 p-2 rounded-md cursor-pointer hover:bg-muted transition-colors duration-200"
              >
                <div className="relative">
                  <div
                    className={`w-6 h-6 rounded-full border-2 ${
                      color?.hex === '#FFFFFF' ? 'border-border' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: color?.hex }}
                  />
                  {filters?.colors?.includes(color?.id) && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Icon 
                        name="Check" 
                        size={12} 
                        className={color?.hex === '#FFFFFF' ? 'text-foreground' : 'text-white'} 
                      />
                    </div>
                  )}
                </div>
                <input
                  type="checkbox"
                  checked={filters?.colors?.includes(color?.id)}
                  onChange={(e) => handleColorChange(color?.id, e?.target?.checked)}
                  className="sr-only"
                />
                <div className="flex-1 flex items-center justify-between">
                  <span className="font-body text-sm text-foreground">{color?.label}</span>
                  <span className="font-data text-xs text-muted-foreground">({color?.count})</span>
                </div>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Price Filter */}
        <FilterSection
          title="Precio"
          isExpanded={expandedSections?.price}
          onToggle={() => toggleSection('price')}
        >
          <div className="space-y-2">
            {priceRanges?.map((range) => (
              <Checkbox
                key={range?.id}
                label={
                  <div className="flex items-center justify-between w-full">
                    <span className="font-body text-sm text-foreground">{range?.label}</span>
                    <span className="font-data text-xs text-muted-foreground">({range?.count})</span>
                  </div>
                }
                checked={filters?.priceRanges?.includes(range?.id)}
                onChange={(e) => handlePriceChange(range?.id, e?.target?.checked)}
                className="w-full"
              />
            ))}
          </div>
        </FilterSection>

        {/* Category Filter */}
        <FilterSection
          title="Categoría"
          isExpanded={expandedSections?.category}
          onToggle={() => toggleSection('category')}
        >
          <div className="space-y-2">
            {categoryOptions?.map((category) => (
              <Checkbox
                key={category?.id}
                label={
                  <div className="flex items-center justify-between w-full">
                    <span className="font-body text-sm text-foreground">{category?.label}</span>
                    <span className="font-data text-xs text-muted-foreground">({category?.count})</span>
                  </div>
                }
                checked={filters?.categories?.includes(category?.id)}
                onChange={(e) => handleCategoryChange(category?.id, e?.target?.checked)}
                className="w-full"
              />
            ))}
          </div>
        </FilterSection>
      </div>

      {/* Mobile Apply Button */}
      {isMobile && (
        <div className="p-6 border-t border-border">
          <Button
            variant="default"
            className="w-full"
            onClick={onClose}
          >
            Aplicar Filtros
          </Button>
        </div>
      )}
    </div>
  );

  if (isMobile) {
    return (
      <>
        {/* Mobile Overlay */}
        {isOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose} />
            <div className="fixed top-0 left-0 h-full w-80 max-w-sm bg-card shadow-lg animate-slide-in">
              {content}
            </div>
          </div>
        )}
      </>
    );
  }

  // Desktop Sidebar
  return (
    <div className="hidden lg:block w-80 bg-card border-r border-border">
      {content}
    </div>
  );
};

export default FilterPanel;