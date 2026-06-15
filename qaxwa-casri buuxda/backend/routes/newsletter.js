import express from 'express';
import db from '../database.js';

const router = express.Router();

// POST /api/newsletter — Email cusub diiwaan geli
router.post('/', (req, res) => {
  try {
    const { email } = req.body;

    if (!email || !email.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Fadlan email-kaaga geli.'
      });
    }

    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: 'Email-ka saxda ma aha. Tusaale: magacaaga@email.com'
      });
    }

    // Check for duplicate
    const existing = db.prepare('SELECT id FROM newsletter_subscribers WHERE email = ?').get(email.trim().toLowerCase());
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'Email-kan horey ayaa loo diiwaan geliyey!'
      });
    }

    db.prepare('INSERT INTO newsletter_subscribers (email) VALUES (?)').run(email.trim().toLowerCase());

    res.status(201).json({
      success: true,
      message: 'Mahadsanid! Email-kaaga waa la diiwaan geliyey. Waxaan kuu soo diri doonaa xogta ugu dambeysa.'
    });
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    res.status(500).json({ success: false, message: 'Cillad ayaa dhacday. Fadlan mar kale isku day.' });
  }
});

export default router;
