import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import AIBarista from './components/AIBarista';
import Footer from './components/Footer';
import OrderModal from './components/OrderModal';
import AdminDashboard from './components/AdminDashboard';
import { MenuItem, CartItem } from './types';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<'main' | 'admin'>('main');

  // Hash-based routing for admin
  useEffect(() => {
    const handleHash = () => {
      setCurrentPage(window.location.hash === '#admin' ? 'admin' : 'main');
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(c => c.menuItem.id === item.id);
      if (existing) {
        return prev.map(c =>
          c.menuItem.id === item.id
            ? { ...c, quantity: c.quantity + 1 }
            : c
        );
      }
      return [...prev, { menuItem: item, quantity: 1 }];
    });
  };

  const updateQuantity = (menuItemId: number, quantity: number) => {
    if (quantity <= 0) {
      setCart(prev => prev.filter(c => c.menuItem.id !== menuItemId));
    } else {
      setCart(prev =>
        prev.map(c =>
          c.menuItem.id === menuItemId ? { ...c, quantity } : c
        )
      );
    }
  };

  const clearCart = () => setCart([]);

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (currentPage === 'admin') {
    return <AdminDashboard />;
  }

  return (
    <div className="min-h-screen bg-coffee-50 font-sans text-coffee-900 selection:bg-accent selection:text-white">
      <Navbar cartItemCount={totalCartItems} onCartClick={() => setIsCartOpen(true)} />
      <main>
        <Hero />
        <About />
        <Menu onAddToCart={addToCart} cart={cart} />
        <AIBarista />
      </main>
      <Footer />

      {/* Cart/Order Modal */}
      <OrderModal
        cart={cart}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={updateQuantity}
        onClearCart={clearCart}
      />
    </div>
  );
};

export default App;