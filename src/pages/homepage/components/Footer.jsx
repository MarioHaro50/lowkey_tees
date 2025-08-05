import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const Footer = () => {
  const footerSections = [
    {
      title: 'Tienda',
      links: [
        { label: 'Catálogo', href: '/product-catalog' },
        { label: 'Novedades', href: '/product-catalog?category=new' },
        { label: 'Ofertas', href: '/product-catalog?sale=true' },
        { label: 'Tallas', href: '/size-guide' }
      ]
    },
    {
      title: 'Ayuda',
      links: [
        { label: 'Centro de Ayuda', href: '/help' },
        { label: 'Envíos', href: '/shipping' },
        { label: 'Devoluciones', href: '/returns' },
        { label: 'Contacto', href: '/contact' }
      ]
    },
    {
      title: 'Empresa',
      links: [
        { label: 'Acerca de', href: '/about' },
        { label: 'Careers', href: '/careers' },
        { label: 'Prensa', href: '/press' },
        { label: 'Sostenibilidad', href: '/sustainability' }
      ]
    },
    {
      title: 'Legal',
      links: [
        { label: 'Términos', href: '/terms' },
        { label: 'Privacidad', href: '/privacy' },
        { label: 'Cookies', href: '/cookies' },
        { label: 'Accesibilidad', href: '/accessibility' }
      ]
    }
  ];

  const socialLinks = [
    { name: 'Instagram', icon: 'Instagram', href: '#' },
    { name: 'Facebook', icon: 'Facebook', href: '#' },
    { name: 'Twitter', icon: 'Twitter', href: '#' },
    { name: 'YouTube', icon: 'Youtube', href: '#' }
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-2 space-y-6">
              <Link to="/homepage" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-accent rounded-sm flex items-center justify-center">
                  <span className="text-accent-foreground font-heading font-semibold text-sm">LT</span>
                </div>
                <span className="font-heading font-semibold text-xl">
                  Lowkey Tees
                </span>
              </Link>
              
              <p className="font-body text-primary-foreground/80 max-w-sm">
                Camisetas premium que definen tu estilo. Diseñadas para la vida moderna mexicana con calidad internacional.
              </p>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-primary-foreground/60">
                  <Icon name="MapPin" size={16} />
                  <span className="font-body text-sm">Ciudad de México, México</span>
                </div>
                <div className="flex items-center space-x-2 text-primary-foreground/60">
                  <Icon name="Mail" size={16} />
                  <a href="mailto:hola@lowkeytees.mx" className="font-body text-sm hover:text-accent transition-colors duration-200">
                    hola@lowkeytees.mx
                  </a>
                </div>
                <div className="flex items-center space-x-2 text-primary-foreground/60">
                  <Icon name="Phone" size={16} />
                  <a href="tel:+525555555555" className="font-body text-sm hover:text-accent transition-colors duration-200">
                    +52 55 5555 5555
                  </a>
                </div>
              </div>
            </div>

            {/* Footer Links */}
            {footerSections?.map((section, index) => (
              <div key={index} className="space-y-4">
                <h3 className="font-heading font-semibold text-primary-foreground">
                  {section?.title}
                </h3>
                <ul className="space-y-2">
                  {section?.links?.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link
                        to={link?.href}
                        className="font-body text-sm text-primary-foreground/80 hover:text-accent transition-colors duration-200"
                      >
                        {link?.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-primary-foreground/20 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            {/* Copyright */}
            <div className="text-center sm:text-left">
              <p className="font-body text-sm text-primary-foreground/60">
                © 2025 Lowkey Tees. Todos los derechos reservados.
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks?.map((social, index) => (
                <a
                  key={index}
                  href={social?.href}
                  className="w-8 h-8 bg-primary-foreground/10 hover:bg-accent/20 rounded-full flex items-center justify-center text-primary-foreground/60 hover:text-accent transition-all duration-200 group"
                  aria-label={`Seguir en ${social?.name}`}
                >
                  <Icon 
                    name={social?.icon} 
                    size={14} 
                    className="group-hover:scale-110 transition-transform duration-200" 
                  />
                </a>
              ))}
            </div>

            {/* Payment Methods */}
            <div className="flex items-center space-x-2">
              <span className="font-body text-xs text-primary-foreground/40 mr-2">
                Aceptamos:
              </span>
              {['CreditCard', 'Store', 'Building2']?.map((icon, index) => (
                <div
                  key={index}
                  className="w-6 h-6 bg-primary-foreground/10 rounded flex items-center justify-center"
                >
                  <Icon name={icon} size={12} className="text-primary-foreground/40" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;