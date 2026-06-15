import React, { useState, useEffect } from 'react';
import { SVGS } from '../constants';

interface NavbarProps {
  cartItemCount: number;
  onCartClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartItemCount, onCartClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Xarunta', href: '#home' },
    { name: 'Yaan Nahay', href: '#about' },
    { name: 'Liiska', href: '#menu' },
    { name: 'Weydii AI', href: '#ai-barista' },
    { name: 'Xiriir', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-40 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-full ${isScrolled ? 'bg-coffee-800 text-white' : 'bg-white text-coffee-800'}`}>
              {SVGS.CoffeeCup}
            </div>
            <span className={`font-serif font-bold text-xl tracking-wide ${isScrolled ? 'text-coffee-900' : 'text-coffee-900 drop-shadow-sm'}`}>
              Qaxwa Casri
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-accent ${isScrolled ? 'text-coffee-800' : 'text-coffee-900'}`}
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={onCartClick}
              className="relative bg-accent hover:bg-accent-hover text-white px-5 py-2 rounded-full text-sm font-semibold transition-colors shadow-lg"
            >
              🛒 Dalbo Hadda
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-coffee-900 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold animate-bounce">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={onCartClick}
              className="relative p-2 text-coffee-900"
            >
              <span className="text-xl">🛒</span>
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartItemCount}
                </span>
              )}
            </button>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-md ${isScrolled ? 'text-coffee-900' : 'text-coffee-900'}`}
            >
              {isMobileMenuOpen ? SVGS.Close : SVGS.Menu}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-coffee-100">
          <div className="px-4 pt-2 pb-6 space-y-1 flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-3 text-base font-medium text-coffee-800 hover:bg-coffee-50 rounded-md"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4">
              <button 
                onClick={() => { setIsMobileMenuOpen(false); onCartClick(); }}
                className="block w-full text-center bg-coffee-800 hover:bg-coffee-900 text-white px-5 py-3 rounded-md text-base font-semibold transition-colors"
              >
                🛒 Dalbo Hadda {cartItemCount > 0 ? `(${cartItemCount})` : ''}
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;