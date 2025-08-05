import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ cartCount = 0, isAuthenticated = false, onCartClick, onSearchClick, onMenuToggle }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { label: 'Inicio', path: '/homepage', icon: 'Home' },
    { label: 'Catálogo', path: '/product-catalog', icon: 'Grid3X3' },
  ];

  const secondaryItems = [
    { label: 'Acerca de', path: '/about', icon: 'Info' },
    { label: 'Contacto', path: '/contact', icon: 'Mail' },
    { label: 'Términos', path: '/terms', icon: 'FileText' },
    { label: 'Privacidad', path: '/privacy', icon: 'Shield' },
  ];

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    onMenuToggle?.(!isMobileMenuOpen);
  };

  const handleSearchToggle = () => {
    setIsSearchOpen(!isSearchOpen);
    onSearchClick?.(!isSearchOpen);
  };

  const handleCartClick = () => {
    onCartClick?.();
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    onMenuToggle?.(false);
  };

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const isActivePath = (path) => location.pathname === path;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link 
              to="/homepage" 
              className="flex items-center space-x-2 transition-opacity duration-200 hover:opacity-80"
              onClick={closeMobileMenu}
            >
              <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
                <span className="text-primary-foreground font-heading font-semibold text-sm">LT</span>
              </div>
              <span className="font-heading font-semibold text-xl text-foreground hidden sm:block">
                Lowkey Tees
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navigationItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  className={`font-body font-medium text-sm transition-colors duration-200 hover:text-accent ${
                    isActivePath(item?.path) 
                      ? 'text-accent' :'text-muted-foreground'
                  }`}
                >
                  {item?.label}
                </Link>
              ))}
            </nav>

            {/* Utility Icons */}
            <div className="flex items-center space-x-3">
              {/* Search */}
              <Button
                variant="ghost"
                size="icon"
                onClick={handleSearchToggle}
                className="text-muted-foreground hover:text-foreground"
                aria-label="Buscar productos"
              >
                <Icon name="Search" size={20} />
              </Button>

              {/* Cart */}
              <Button
                variant="ghost"
                size="icon"
                onClick={handleCartClick}
                className="relative text-muted-foreground hover:text-foreground"
                aria-label={`Carrito de compras (${cartCount} artículos)`}
              >
                <Icon name="ShoppingBag" size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs font-data font-medium rounded-full w-5 h-5 flex items-center justify-center animate-scale-in">
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
              </Button>

              {/* Mobile Menu Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={handleMobileMenuToggle}
                className="md:hidden text-muted-foreground hover:text-foreground"
                aria-label="Menú"
              >
                <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={20} />
              </Button>

              {/* Desktop Account */}
              <div className="hidden md:block">
                {isAuthenticated ? (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-muted-foreground hover:text-foreground"
                    aria-label="Mi cuenta"
                  >
                    <Icon name="User" size={20} />
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    className="font-body font-medium"
                  >
                    Iniciar Sesión
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Search Overlay */}
        {isSearchOpen && (
          <div className="absolute top-full left-0 right-0 bg-card border-b border-border shadow-md animate-fade-in">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="relative">
                <Icon 
                  name="Search" 
                  size={20} 
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
                />
                <input
                  type="text"
                  placeholder="Buscar camisetas..."
                  className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent font-body"
                  autoFocus
                />
              </div>
            </div>
          </div>
        )}
      </header>
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="fixed inset-0 bg-black bg-opacity-50" onClick={closeMobileMenu} />
          <div className="fixed top-0 right-0 h-full w-80 max-w-sm bg-card shadow-lg animate-slide-in">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-border">
                <span className="font-heading font-semibold text-lg text-foreground">
                  Menú
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={closeMobileMenu}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <Icon name="X" size={20} />
                </Button>
              </div>

              {/* Navigation */}
              <div className="flex-1 overflow-y-auto">
                <nav className="p-6 space-y-6">
                  {/* Primary Navigation */}
                  <div>
                    <h3 className="font-heading font-medium text-sm text-muted-foreground uppercase tracking-wide mb-3">
                      Navegación
                    </h3>
                    <div className="space-y-2">
                      {navigationItems?.map((item) => (
                        <Link
                          key={item?.path}
                          to={item?.path}
                          onClick={closeMobileMenu}
                          className={`flex items-center space-x-3 px-3 py-2 rounded-md transition-colors duration-200 ${
                            isActivePath(item?.path)
                              ? 'bg-accent/10 text-accent' :'text-foreground hover:bg-muted'
                          }`}
                        >
                          <Icon name={item?.icon} size={18} />
                          <span className="font-body font-medium">{item?.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Secondary Navigation */}
                  <div>
                    <h3 className="font-heading font-medium text-sm text-muted-foreground uppercase tracking-wide mb-3">
                      Información
                    </h3>
                    <div className="space-y-2">
                      {secondaryItems?.map((item) => (
                        <Link
                          key={item?.path}
                          to={item?.path}
                          onClick={closeMobileMenu}
                          className="flex items-center space-x-3 px-3 py-2 rounded-md text-foreground hover:bg-muted transition-colors duration-200"
                        >
                          <Icon name={item?.icon} size={18} />
                          <span className="font-body font-medium">{item?.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </nav>
              </div>

              {/* Footer */}
              <div className="p-6 border-t border-border">
                {isAuthenticated ? (
                  <div className="space-y-3">
                    <Button
                      variant="ghost"
                      className="w-full justify-start"
                      onClick={closeMobileMenu}
                    >
                      <Icon name="User" size={18} className="mr-3" />
                      Mi Cuenta
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full justify-start text-destructive hover:text-destructive"
                      onClick={closeMobileMenu}
                    >
                      <Icon name="LogOut" size={18} className="mr-3" />
                      Cerrar Sesión
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Button
                      variant="default"
                      className="w-full"
                      onClick={closeMobileMenu}
                    >
                      Iniciar Sesión
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={closeMobileMenu}
                    >
                      Crear Cuenta
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;