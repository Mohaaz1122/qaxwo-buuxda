import express from 'express';
import db from '../database.js';
import { requireAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// GET /api/menu — Dhammaan menu items
router.get('/', (req, res) => {
  try {
    // Return all items if admin query is true, else only available ones
    const isAdmin = req.query.admin === 'true';
    const query = isAdmin 
      ? 'SELECT * FROM menu_items ORDER BY category, id'
      : 'SELECT * FROM menu_items WHERE is_available = 1 ORDER BY category, id';
      
    const items = db.prepare(query).all();
    res.json({ success: true, data: items });
  } catch (error) {
    console.error('Menu fetch error:', error);
    res.status(500).json({ success: false, message: 'Server error - menu items lama heli karin' });
  }
});

// GET /api/menu/:category — Filter by category
router.get('/:category', (req, res) => {
  try {
    const { category } = req.params;
    const items = db.prepare('SELECT * FROM menu_items WHERE category = ? AND is_available = 1 ORDER BY id').all(category);
    res.json({ success: true, data: items });
  } catch (error) {
    console.error('Menu category fetch error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// POST /api/menu — Admin: Add new menu item
router.post('/', requireAdmin, (req, res) => {
  try {
    const { name, description, price, price_display, category, image_url, is_available } = req.body;

    if (!name || !description || !price || !price_display || !category || !image_url) {
      return res.status(400).json({ success: false, message: 'Fadlan buuxi dhammaan xogta' });
    }

    const insert = db.prepare(`
      INSERT INTO menu_items (name, description, price, price_display, category, image_url, is_available)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    const result = insert.run(name, description, price, price_display, category, image_url, is_available !== undefined ? is_available : 1);
    
    res.status(201).json({ success: true, message: 'Item cusub waa lagu daray', id: result.lastInsertRowid });
  } catch (error) {
    console.error('Create menu item error:', error);
    res.status(500).json({ success: false, message: 'Cillad ayaa dhacday' });
  }
});

// PUT /api/menu/:id — Admin: Edit menu item
router.put('/:id', requireAdmin, (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, price_display, category, image_url, is_available } = req.body;

    const update = db.prepare(`
      UPDATE menu_items 
      SET name = ?, description = ?, price = ?, price_display = ?, category = ?, image_url = ?, is_available = ?
      WHERE id = ?
    `);

    const result = update.run(name, description, price, price_display, category, image_url, is_available, id);

    if (result.changes === 0) {
      return res.status(404).json({ success: false, message: 'Item lama helin' });
    }

    res.json({ success: true, message: 'Item waa la bedelay' });
  } catch (error) {
    console.error('Update menu item error:', error);
    res.status(500).json({ success: false, message: 'Cillad ayaa dhacday' });
  }
});

// DELETE /api/menu/:id — Admin: Delete menu item
router.delete('/:id', requireAdmin, (req, res) => {
  try {
    const { id } = req.params;
    
    const result = db.prepare('DELETE FROM menu_items WHERE id = ?').run(id);
    
    if (result.changes === 0) {
      return res.status(404).json({ success: false, message: 'Item lama helin' });
    }

    res.json({ success: true, message: 'Item waa la tirtiray' });
  } catch (error) {
    console.error('Delete menu item error:', error);
    res.status(500).json({ success: false, message: 'Cillad ayaa dhacday' });
  }
});

export default router;
