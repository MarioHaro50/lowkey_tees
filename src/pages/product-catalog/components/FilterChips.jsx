import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FilterChips = ({ filters, onRemoveFilter, onClearAll }) => {
  const getActiveFilters = () => {
    const activeFilters = [];

    // Size filters
    filters?.sizes?.forEach(size => {
      activeFilters?.push({
        type: 'size',
        value: size,
        label: `Talla: ${size?.toUpperCase()}`,
        id: `size-${size}`
      });
    });

    // Color filters
    filters?.colors?.forEach(color => {
      const colorLabels = {
        black: 'Negro',
        white: 'Blanco',
        gray: 'Gris',
        navy: 'Azul Marino',
        red: 'Rojo',
        green: 'Verde'
      };
      activeFilters?.push({
        type: 'color',
        value: color,
        label: `Color: ${colorLabels?.[color] || color}`,
        id: `color-${color}`
      });
    });

    // Price range filters
    filters?.priceRanges?.forEach(range => {
      const priceLabels = {
        'under-200': 'Menos de $200',
        '200-400': '$200 - $400',
        '400-600': '$400 - $600',
        '600-800': '$600 - $800',
        'over-800': 'Más de $800'
      };
      activeFilters?.push({
        type: 'priceRange',
        value: range,
        label: `Precio: ${priceLabels?.[range] || range}`,
        id: `price-${range}`
      });
    });

    // Category filters
    filters?.categories?.forEach(category => {
      const categoryLabels = {
        basic: 'Básicas',
        graphic: 'Estampadas',
        premium: 'Premium',
        vintage: 'Vintage',
        oversized: 'Oversized'
      };
      activeFilters?.push({
        type: 'category',
        value: category,
        label: `Categoría: ${categoryLabels?.[category] || category}`,
        id: `category-${category}`
      });
    });

    return activeFilters;
  };

  const activeFilters = getActiveFilters();

  if (activeFilters?.length === 0) {
    return null;
  }

  const handleRemoveFilter = (filter) => {
    const newFilters = { ...filters };
    
    switch (filter?.type) {
      case 'size':
        newFilters.sizes = filters?.sizes?.filter(s => s !== filter?.value);
        break;
      case 'color':
        newFilters.colors = filters?.colors?.filter(c => c !== filter?.value);
        break;
      case 'priceRange':
        newFilters.priceRanges = filters?.priceRanges?.filter(p => p !== filter?.value);
        break;
      case 'category':
        newFilters.categories = filters?.categories?.filter(c => c !== filter?.value);
        break;
      default:
        break;
    }
    
    onRemoveFilter(newFilters);
  };

  return (
    <div className="flex flex-wrap items-center gap-2 p-4 bg-muted/30 border-b border-border">
      <span className="font-body text-sm text-muted-foreground mr-2">
        Filtros activos:
      </span>
      {activeFilters?.map((filter) => (
        <div
          key={filter?.id}
          className="flex items-center space-x-2 bg-card border border-border rounded-full px-3 py-1 text-sm animate-scale-in"
        >
          <span className="font-body text-foreground">{filter?.label}</span>
          <button
            onClick={() => handleRemoveFilter(filter)}
            className="text-muted-foreground hover:text-destructive transition-colors duration-200"
            aria-label={`Remover filtro ${filter?.label}`}
          >
            <Icon name="X" size={14} />
          </button>
        </div>
      ))}
      {activeFilters?.length > 1 && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearAll}
          className="text-muted-foreground hover:text-destructive ml-2"
        >
          <Icon name="X" size={14} className="mr-1" />
          Limpiar todo
        </Button>
      )}
    </div>
  );
};

export default FilterChips;