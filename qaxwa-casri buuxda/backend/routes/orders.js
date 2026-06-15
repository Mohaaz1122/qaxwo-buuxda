import express from 'express';
import db from '../database.js';
import { optionalAuth, requireAuth, requireAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// POST /api/orders — Dalbo cusub samee
router.post('/', optionalAuth, (req, res) => {
  try {
    const { customer_name, customer_phone, items, note } = req.body;
    const userId = req.user ? req.user.id : null;

    // Validation
    if (!customer_name || !customer_phone || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Fadlan geli magacaaga, telefoonkaaga, iyo ugu yaraan hal shay.'
      });
    }

    // Phone validation (Somali format)
    const phoneRegex = /^(\+?252|0)?[1-9]\d{7,8}$/;
    if (!phoneRegex.test(customer_phone.replace(/[\s-]/g, ''))) {
      return res.status(400).json({
        success: false,
        message: 'Lambarka telefoonka saxda ma aha. Tusaale: +252 61 234 5678'
      });
    }

    // Calculate total price
    let totalPrice = 0;
    const menuItemIds = items.map(item => item.menu_item_id);
    const placeholders = menuItemIds.map(() => '?').join(',');
    const menuItems = db.prepare(`SELECT id, price FROM menu_items WHERE id IN (${placeholders})`).all(...menuItemIds);

    const menuPriceMap = {};
    for (const mi of menuItems) {
      menuPriceMap[mi.id] = mi.price;
    }

    for (const item of items) {
      const price = menuPriceMap[item.menu_item_id];
      if (!price) {
        return res.status(400).json({
          success: false,
          message: `Menu item ID ${item.menu_item_id} lama helin.`
        });
      }
      totalPrice += price * (item.quantity || 1);
    }

    // Insert order
    const insertOrder = db.prepare(`
      INSERT INTO orders (user_id, customer_name, customer_phone, total_price, note)
      VALUES (?, ?, ?, ?, ?)
    `);

    const insertOrderItem = db.prepare(`
      INSERT INTO order_items (order_id, menu_item_id, quantity, price)
      VALUES (?, ?, ?, ?)
    `);

    const createOrder = db.transaction(() => {
      const result = insertOrder.run(userId, customer_name.trim(), customer_phone.trim(), totalPrice, note || null);
      const orderId = result.lastInsertRowid;

      for (const item of items) {
        const price = menuPriceMap[item.menu_item_id];
        insertOrderItem.run(orderId, item.menu_item_id, item.quantity || 1, price);
      }

      return orderId;
    });

    const orderId = createOrder();

    res.status(201).json({
      success: true,
      message: 'Dalabkaaga waa la diiwaan geliyey! Mahadsanid.',
      data: {
        order_id: orderId,
        total_price: totalPrice,
        status: 'pending'
      }
    });
  } catch (error) {
    console.error('Order creation error:', error);
    res.status(500).json({ success: false, message: 'Cillad ayaa dhacday. Fadlan mar kale isku day.' });
  }
});

// GET /api/orders/me — Dalbooyinka user-ka login-ka ah
router.get('/me', requireAuth, (req, res) => {
  try {
    let query = `
      SELECT o.*,
        json_group_array(json_object(
          'id', oi.id,
          'menu_item_id', oi.menu_item_id,
          'item_name', mi.name,
          'quantity', oi.quantity,
          'price', oi.price,
          'image_url', mi.image_url
        )) as items
      FROM orders o
      LEFT JOIN order_items oi ON o.id = oi.order_id
      LEFT JOIN menu_items mi ON oi.menu_item_id = mi.id
      WHERE o.user_id = ?
      GROUP BY o.id ORDER BY o.created_at DESC
    `;

    const orders = db.prepare(query).all(req.user.id);

    const parsed = orders.map(order => ({
      ...order,
      items: JSON.parse(order.items)
    }));

    res.json({ success: true, data: parsed });
  } catch (error) {
    console.error('Customer orders fetch error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// GET /api/admin/orders — Admin: dhammaan dalbooyinka
router.get('/admin', requireAdmin, (req, res) => {
  try {
    const { status } = req.query;

    let query = `
      SELECT o.*,
        json_group_array(json_object(
          'id', oi.id,
          'menu_item_id', oi.menu_item_id,
          'item_name', mi.name,
          'quantity', oi.quantity,
          'price', oi.price
        )) as items
      FROM orders o
      LEFT JOIN order_items oi ON o.id = oi.order_id
      LEFT JOIN menu_items mi ON oi.menu_item_id = mi.id
    `;

    const params = [];
    if (status) {
      query += ' WHERE o.status = ?';
      params.push(status);
    }

    query += ' GROUP BY o.id ORDER BY o.created_at DESC';

    const orders = db.prepare(query).all(...params);

    const parsed = orders.map(order => ({
      ...order,
      items: JSON.parse(order.items)
    }));

    res.json({ success: true, data: parsed });
  } catch (error) {
    console.error('Admin orders fetch error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// PATCH /api/admin/orders/:id — Admin: status u beddel
router.patch('/admin/:id', requireAdmin, (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['pending', 'preparing', 'ready', 'delivered', 'cancelled'];
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Status saxda ma aha. Waa inuu ahaadaa: ${validStatuses.join(', ')}`
      });
    }

    const result = db.prepare(`
      UPDATE orders SET status = ?, updated_at = datetime('now') WHERE id = ?
    `).run(status, id);

    if (result.changes === 0) {
      return res.status(404).json({ success: false, message: 'Dalabka lama helin.' });
    }

    res.json({ success: true, message: `Dalabka #${id} status-kiisa waa la bedelay: ${status}` });
  } catch (error) {
    console.error('Order update error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

export default router;
