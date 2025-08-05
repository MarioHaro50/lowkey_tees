import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SortingControls = ({ 
  sortBy, 
  onSortChange, 
  viewMode, 
  onViewModeChange, 
  totalProducts,
  currentPage,
  productsPerPage 
}) => {
  const sortOptions = [
    { value: 'popularity', label: 'Más Popular', icon: 'TrendingUp' },
    { value: 'price-low', label: 'Precio: Menor a Mayor', icon: 'ArrowUp' },
    { value: 'price-high', label: 'Precio: Mayor a Menor', icon: 'ArrowDown' },
    { value: 'newest', label: 'Más Recientes', icon: 'Clock' },
    { value: 'rating', label: 'Mejor Calificados', icon: 'Star' },
    { value: 'name', label: 'Nombre A-Z', icon: 'Type' }
  ];

  const getCurrentSortLabel = () => {
    const option = sortOptions?.find(opt => opt?.value === sortBy);
    return option ? option?.label : 'Ordenar por';
  };

  const getResultsText = () => {
    const start = (currentPage - 1) * productsPerPage + 1;
    const end = Math.min(currentPage * productsPerPage, totalProducts);
    return `Mostrando ${start}-${end} de ${totalProducts} productos`;
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 bg-card border-b border-border">
      {/* Results Count */}
      <div className="flex items-center space-x-4">
        <span className="font-body text-sm text-muted-foreground">
          {getResultsText()}
        </span>
      </div>
      {/* Controls */}
      <div className="flex items-center space-x-3">
        {/* Sort Dropdown */}
        <div className="relative group">
          <Button
            variant="outline"
            className="flex items-center space-x-2 min-w-[180px] justify-between"
          >
            <span className="font-body text-sm">{getCurrentSortLabel()}</span>
            <Icon name="ChevronDown" size={16} />
          </Button>
          
          {/* Dropdown Menu */}
          <div className="absolute right-0 top-full mt-1 w-56 bg-card border border-border rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
            <div className="py-2">
              {sortOptions?.map((option) => (
                <button
                  key={option?.value}
                  onClick={() => onSortChange(option?.value)}
                  className={`w-full flex items-center space-x-3 px-4 py-2 text-left hover:bg-muted transition-colors duration-200 ${
                    sortBy === option?.value 
                      ? 'text-accent bg-accent/10' :'text-foreground'
                  }`}
                >
                  <Icon name={option?.icon} size={16} />
                  <span className="font-body text-sm">{option?.label}</span>
                  {sortBy === option?.value && (
                    <Icon name="Check" size={14} className="ml-auto" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center border border-border rounded-md overflow-hidden">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onViewModeChange('grid')}
            className="rounded-none border-0"
          >
            <Icon name="Grid3X3" size={16} />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onViewModeChange('list')}
            className="rounded-none border-0"
          >
            <Icon name="List" size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SortingControls;