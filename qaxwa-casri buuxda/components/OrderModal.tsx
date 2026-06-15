import React, { useState } from 'react';
import { CartItem } from '../types';
import { submitOrder } from '../services/geminiService';
import { SVGS } from '../constants';

interface OrderModalProps {
  cart: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onUpdateQuantity: (menuItemId: number, quantity: number) => void;
  onClearCart: () => void;
}

const OrderModal: React.FC<OrderModalProps> = ({ cart, isOpen, onClose, onUpdateQuantity, onClearCart }) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderResult, setOrderResult] = useState<{ success: boolean; message: string; orderId?: number } | null>(null);

  const totalPrice = cart.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0 || isSubmitting) return;

    setIsSubmitting(true);
    setOrderResult(null);

    const result = await submitOrder({
      customer_name: customerName,
      customer_phone: customerPhone,
      items: cart.map(item => ({
        menu_item_id: item.menuItem.id,
        quantity: item.quantity
      })),
      note: note || undefined
    });

    setIsSubmitting(false);
    setOrderResult({
      success: result.success,
      message: result.message,
      orderId: result.data?.order_id
    });

    if (result.success) {
      setTimeout(() => {
        onClearCart();
        setCustomerName('');
        setCustomerPhone('');
        setNote('');
        setOrderResult(null);
        onClose();
      }, 3000);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity"
        onClick={onClose}
      />

      {/* Modal Panel */}
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col animate-slide-in-right overflow-hidden">

        {/* Header */}
        <div className="bg-coffee-900 text-white p-6 flex items-center justify-between shrink-0">
          <div>
            <h2 className="text-xl font-serif font-bold">Dalabkaaga ☕</h2>
            <p className="text-coffee-200 text-sm mt-1">
              {totalItems > 0 ? `${totalItems} shay${totalItems > 1 ? 'ood' : ''} — $${totalPrice.toFixed(2)}` : 'Waxba kuma jiraan'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            {SVGS.Close}
          </button>
        </div>

        {/* Success Message */}
        {orderResult?.success && (
          <div className="bg-green-50 border-b border-green-200 p-4 flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-xl">✓</div>
            <div>
              <p className="font-semibold text-green-800">{orderResult.message}</p>
              <p className="text-sm text-green-600">Dalabka #{orderResult.orderId}</p>
            </div>
          </div>
        )}

        {/* Error Message */}
        {orderResult && !orderResult.success && (
          <div className="bg-red-50 border-b border-red-200 p-4 shrink-0">
            <p className="text-red-700 text-sm">{orderResult.message}</p>
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-coffee-400 py-12">
              <div className="text-5xl mb-4">🛒</div>
              <p className="text-lg font-medium">Liistadu waa madhan tahay</p>
              <p className="text-sm mt-1">Menu-ga wax ka dooro</p>
            </div>
          ) : (
            <>
              {cart.map((item) => (
                <div key={item.menuItem.id} className="flex items-center gap-3 bg-coffee-50 rounded-xl p-3 border border-coffee-100">
                  <img
                    src={item.menuItem.image_url}
                    alt={item.menuItem.name}
                    className="w-16 h-16 rounded-lg object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-coffee-900 text-sm truncate">{item.menuItem.name}</h4>
                    <p className="text-accent font-bold text-sm">{item.menuItem.price_display}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => onUpdateQuantity(item.menuItem.id, item.quantity - 1)}
                      className="w-7 h-7 flex items-center justify-center rounded-full bg-coffee-200 hover:bg-coffee-300 text-coffee-800 text-sm font-bold transition-colors"
                    >
                      −
                    </button>
                    <span className="w-6 text-center text-sm font-bold text-coffee-900">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(item.menuItem.id, item.quantity + 1)}
                      className="w-7 h-7 flex items-center justify-center rounded-full bg-coffee-800 hover:bg-coffee-900 text-white text-sm font-bold transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}

              {/* Order Form */}
              <div className="border-t border-coffee-200 pt-4 mt-4 space-y-3">
                <h3 className="font-serif font-bold text-coffee-900">Xogtaada</h3>
                <input
                  type="text"
                  placeholder="Magacaaga *"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-coffee-50 border border-coffee-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-coffee-500 focus:ring-1 focus:ring-coffee-500 text-coffee-900 placeholder-coffee-400"
                  required
                />
                <input
                  type="tel"
                  placeholder="Telefoon *  (Tusaale: 061...)"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full bg-coffee-50 border border-coffee-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-coffee-500 focus:ring-1 focus:ring-coffee-500 text-coffee-900 placeholder-coffee-400"
                  required
                />
                <textarea
                  placeholder="Farriin dheeraad ah (ikhtiyaari)..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={2}
                  className="w-full bg-coffee-50 border border-coffee-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-coffee-500 focus:ring-1 focus:ring-coffee-500 text-coffee-900 placeholder-coffee-400 resize-none"
                />
              </div>
            </>
          )}
        </div>

        {/* Footer with Total & Submit */}
        {cart.length > 0 && (
          <div className="border-t border-coffee-200 p-4 bg-white shrink-0 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-coffee-600 font-medium">Wadarta:</span>
              <span className="text-2xl font-bold text-coffee-900">${totalPrice.toFixed(2)}</span>
            </div>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting || !customerName.trim() || !customerPhone.trim() || orderResult?.success}
              className="w-full py-3.5 bg-accent hover:bg-accent-hover disabled:bg-coffee-300 text-white rounded-xl font-bold text-base transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg disabled:shadow-none disabled:transform-none"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  Dalabka la dirayo...
                </span>
              ) : orderResult?.success ? (
                'Waa la diray! ✓'
              ) : (
                `Dalbo — $${totalPrice.toFixed(2)}`
              )}
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default OrderModal;
