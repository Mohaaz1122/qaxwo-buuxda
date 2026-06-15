import React, { useState, useEffect } from 'react';
import { fetchMenuItems } from '../services/geminiService';
import { MenuItem, MenuCategory, CartItem } from '../types';

interface MenuProps {
  onAddToCart: (item: MenuItem) => void;
  cart: CartItem[];
}

const Menu: React.FC<MenuProps> = ({ onAddToCart, cart }) => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('Dhammaan');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadMenu = async () => {
      setLoading(true);
      const items = await fetchMenuItems();
      if (items) {
        setMenuItems(items);
        setError(null);
      } else {
        setError('Menu-ga lama soo dejin karin. Fadlan page-ka refresh garee.');
      }
      setLoading(false);
    };
    loadMenu();
  }, []);

  const categories = ['Dhammaan', ...Object.values(MenuCategory)];

  const filteredItems = activeCategory === 'Dhammaan'
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory);

  const getCartQuantity = (itemId: number) => {
    const cartItem = cart.find(c => c.menuItem.id === itemId);
    return cartItem ? cartItem.quantity : 0;
  };

  return (
    <section id="menu" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16 space-y-4">
          <div className="inline-block px-3 py-1 bg-coffee-50 text-coffee-700 rounded-full text-sm font-semibold tracking-wide uppercase">
            Liiska Cuntooyinka & Cabitaanka
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-coffee-900">
            Dhadhan Kasta Waa Diyaar
          </h2>
          <p className="max-w-2xl mx-auto text-coffee-600 text-lg">
            Dooro cabitaanka aad jeceshahay ama cunto fudud oo la socota. Waxaan diyaarinay wax kasta oo kugu qancin kara.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-coffee-800 text-white shadow-md transform scale-105'
                  : 'bg-coffee-50 text-coffee-600 hover:bg-coffee-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="text-center space-y-4">
              <div className="w-12 h-12 border-4 border-coffee-200 border-t-coffee-800 rounded-full animate-spin mx-auto"></div>
              <p className="text-coffee-500">Menu-ga la soo dejinayaa...</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="text-center py-16">
            <div className="text-4xl mb-4">⚠️</div>
            <p className="text-coffee-600 text-lg">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 px-6 py-2 bg-coffee-800 text-white rounded-lg hover:bg-coffee-900 transition-colors"
            >
              Mar kale isku day
            </button>
          </div>
        )}

        {/* Menu Grid */}
        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredItems.map((item) => {
              const qty = getCartQuantity(item.id);
              return (
                <div
                  key={item.id}
                  className="bg-coffee-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full border border-coffee-100"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-coffee-900 font-bold text-sm shadow-sm">
                      {item.price_display}
                    </div>
                    {qty > 0 && (
                      <div className="absolute top-3 left-3 bg-accent text-white w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shadow-lg">
                        {qty}
                      </div>
                    )}
                  </div>
                  <div className="p-5 flex-grow flex flex-col">
                    <div className="text-xs font-semibold text-accent mb-2 uppercase tracking-wider">
                      {item.category}
                    </div>
                    <h3 className="text-xl font-bold text-coffee-900 mb-2 font-serif">
                      {item.name}
                    </h3>
                    <p className="text-coffee-600 text-sm flex-grow">
                      {item.description}
                    </p>
                    <button
                      onClick={() => onAddToCart(item)}
                      className={`mt-4 w-full py-2.5 rounded-lg font-semibold transition-all duration-300 transform active:scale-95 ${
                        qty > 0
                          ? 'bg-accent text-white hover:bg-accent-hover shadow-md'
                          : 'border-2 border-coffee-800 text-coffee-800 hover:bg-coffee-800 hover:text-white'
                      }`}
                    >
                      {qty > 0 ? `✓ Ku daray (${qty})` : 'Ku dar Dalabka'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};

export default Menu;