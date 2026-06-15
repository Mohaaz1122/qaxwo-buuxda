import React, { useState, useEffect } from 'react';
import { fetchOrders, updateOrderStatus } from '../services/geminiService';
import { Order, OrderStatus } from '../types';

const STATUS_LABELS: Record<OrderStatus, { label: string; color: string; bg: string }> = {
  pending: { label: 'Sugaya', color: 'text-yellow-700', bg: 'bg-yellow-100' },
  preparing: { label: 'La diyaarinayo', color: 'text-blue-700', bg: 'bg-blue-100' },
  ready: { label: 'Diyaar', color: 'text-green-700', bg: 'bg-green-100' },
  delivered: { label: 'La geeyay', color: 'text-gray-600', bg: 'bg-gray-100' },
  cancelled: { label: 'La burinay', color: 'text-red-700', bg: 'bg-red-100' },
};

const NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  pending: 'preparing',
  preparing: 'ready',
  ready: 'delivered',
};

const AdminDashboard: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('');
  const [updating, setUpdating] = useState<number | null>(null);

  const loadOrders = async () => {
    setLoading(true);
    const data = await fetchOrders(filter || undefined);
    if (data) setOrders(data);
    setLoading(false);
  };

  useEffect(() => {
    loadOrders();
    // Auto-refresh every 15 seconds
    const interval = setInterval(loadOrders, 15000);
    return () => clearInterval(interval);
  }, [filter]);

  const handleStatusChange = async (orderId: number, newStatus: string) => {
    setUpdating(orderId);
    const result = await updateOrderStatus(orderId, newStatus);
    if (result.success) {
      await loadOrders();
    }
    setUpdating(null);
  };

  const activeOrders = orders.filter(o => !['delivered', 'cancelled'].includes(o.status));
  const completedOrders = orders.filter(o => ['delivered', 'cancelled'].includes(o.status));

  return (
    <div className="min-h-screen bg-coffee-50 pt-20">
      {/* Header */}
      <div className="bg-coffee-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-serif font-bold">Admin Dashboard ☕</h1>
              <p className="text-coffee-200 mt-1">Dalbooyinka maqaaxida</p>
            </div>
            <div className="flex items-center gap-3">
              <a href="#home" className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-sm transition-colors">
                ← Ku noqo Website-ka
              </a>
              <button
                onClick={loadOrders}
                className="px-4 py-2 bg-accent hover:bg-accent-hover rounded-lg text-sm font-semibold transition-colors"
              >
                🔄 Cusbooneysii
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Wadarta', count: orders.length, color: 'bg-coffee-800' },
            { label: 'Sugaya', count: orders.filter(o => o.status === 'pending').length, color: 'bg-yellow-500' },
            { label: 'La diyaarinayo', count: orders.filter(o => o.status === 'preparing').length, color: 'bg-blue-500' },
            { label: 'Diyaar', count: orders.filter(o => o.status === 'ready').length, color: 'bg-green-500' },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-xl p-4 shadow-sm border border-coffee-100">
              <div className={`w-3 h-3 rounded-full ${stat.color} mb-2`}></div>
              <p className="text-2xl font-bold text-coffee-900">{stat.count}</p>
              <p className="text-sm text-coffee-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          {[
            { value: '', label: 'Dhammaan' },
            { value: 'pending', label: 'Sugaya' },
            { value: 'preparing', label: 'La diyaarinayo' },
            { value: 'ready', label: 'Diyaar' },
            { value: 'delivered', label: 'La geeyay' },
            { value: 'cancelled', label: 'La burinay' },
          ].map(f => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === f.value
                  ? 'bg-coffee-800 text-white shadow-md'
                  : 'bg-white text-coffee-600 hover:bg-coffee-100 border border-coffee-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-3 border-coffee-200 border-t-coffee-800 rounded-full animate-spin"></div>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20 text-coffee-400">
            <div className="text-5xl mb-4">📋</div>
            <p className="text-lg">Dalbo kasta lama helin</p>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Active Orders */}
            {activeOrders.length > 0 && (
              <div>
                <h2 className="text-xl font-serif font-bold text-coffee-900 mb-4">
                  Dalbooyinka Firfircoon ({activeOrders.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {activeOrders.map(order => (
                    <OrderCard
                      key={order.id}
                      order={order}
                      updating={updating === order.id}
                      onStatusChange={handleStatusChange}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Completed Orders */}
            {completedOrders.length > 0 && (
              <div>
                <h2 className="text-xl font-serif font-bold text-coffee-500 mb-4">
                  Dalbooyinka Dhammaatay ({completedOrders.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {completedOrders.map(order => (
                    <OrderCard
                      key={order.id}
                      order={order}
                      updating={updating === order.id}
                      onStatusChange={handleStatusChange}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// ── Order Card Component ──────────────────
interface OrderCardProps {
  order: Order;
  updating: boolean;
  onStatusChange: (orderId: number, status: string) => void;
}

const OrderCard: React.FC<OrderCardProps> = ({ order, updating, onStatusChange }) => {
  const statusInfo = STATUS_LABELS[order.status] || STATUS_LABELS.pending;
  const nextStatus = NEXT_STATUS[order.status];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-coffee-100 overflow-hidden hover:shadow-md transition-shadow">
      {/* Card Header */}
      <div className="p-4 border-b border-coffee-100 flex items-center justify-between">
        <div>
          <span className="text-sm text-coffee-500">Dalabka</span>
          <span className="font-bold text-coffee-900 ml-1">#{order.id}</span>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusInfo.bg} ${statusInfo.color}`}>
          {statusInfo.label}
        </span>
      </div>

      {/* Customer Info */}
      <div className="p-4 space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-coffee-500 text-sm">👤</span>
          <span className="font-medium text-coffee-900 text-sm">{order.customer_name}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-coffee-500 text-sm">📱</span>
          <span className="text-coffee-700 text-sm">{order.customer_phone}</span>
        </div>
        {order.note && (
          <div className="flex items-start gap-2">
            <span className="text-coffee-500 text-sm">📝</span>
            <span className="text-coffee-600 text-sm italic">{order.note}</span>
          </div>
        )}
      </div>

      {/* Items */}
      <div className="px-4 pb-3 space-y-1">
        {order.items.map((item, idx) => (
          <div key={idx} className="flex justify-between text-sm">
            <span className="text-coffee-700">
              {item.quantity}x {item.item_name}
            </span>
            <span className="text-coffee-500 font-medium">${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="border-t border-coffee-100 p-4 flex items-center justify-between bg-coffee-50/50">
        <div>
          <span className="text-sm text-coffee-500">Wadarta: </span>
          <span className="font-bold text-coffee-900">${order.total_price.toFixed(2)}</span>
        </div>
        <div className="flex gap-2">
          {order.status !== 'cancelled' && order.status !== 'delivered' && (
            <button
              onClick={() => onStatusChange(order.id, 'cancelled')}
              disabled={updating}
              className="px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 rounded-lg border border-red-200 transition-colors disabled:opacity-50"
            >
              Buri
            </button>
          )}
          {nextStatus && (
            <button
              onClick={() => onStatusChange(order.id, nextStatus)}
              disabled={updating}
              className="px-3 py-1.5 text-xs font-semibold text-white bg-coffee-800 hover:bg-coffee-900 rounded-lg transition-colors disabled:opacity-50 flex items-center gap-1"
            >
              {updating && <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>}
              {STATUS_LABELS[nextStatus].label} →
            </button>
          )}
        </div>
      </div>

      {/* Time */}
      <div className="px-4 py-2 text-xs text-coffee-400 bg-coffee-50/30">
        {new Date(order.created_at + 'Z').toLocaleString('so-SO')}
      </div>
    </div>
  );
};

export default AdminDashboard;
