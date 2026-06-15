import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcrypt';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, 'qaxwa.db');

const db = new Database(dbPath);

// Enable WAL mode for better performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// ──────────────────────────────────────────────
// Create Tables
// ──────────────────────────────────────────────

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    phone TEXT,
    role TEXT DEFAULT 'customer' CHECK(role IN ('admin', 'customer')),
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS menu_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    price REAL NOT NULL,
    price_display TEXT NOT NULL,
    category TEXT NOT NULL CHECK(category IN ('Cabitaanka Kulul', 'Cabitaanka Qabow', 'Cuntooyinka Fudud')),
    image_url TEXT NOT NULL,
    is_available INTEGER DEFAULT 1,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'preparing', 'ready', 'delivered', 'cancelled')),
    total_price REAL NOT NULL DEFAULT 0,
    note TEXT,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
  );

  CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    menu_item_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 1,
    price REAL NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (menu_item_id) REFERENCES menu_items(id)
  );

  CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    subscribed_at TEXT DEFAULT (datetime('now')),
    is_active INTEGER DEFAULT 1
  );
`);

// If order table already existed without user_id, add it (safe to fail if already exists)
try {
  db.exec('ALTER TABLE orders ADD COLUMN user_id INTEGER REFERENCES users(id) ON DELETE SET NULL');
} catch (e) {
  // Column already exists, ignore
}

// ──────────────────────────────────────────────
// Seed Data
// ──────────────────────────────────────────────

// 1. Seed Admin User
const adminCount = db.prepare("SELECT COUNT(*) as count FROM users WHERE role = 'admin'").get();
if (adminCount.count === 0) {
  const hashedPassword = bcrypt.hashSync('admin123', 10);
  db.prepare(`
    INSERT INTO users (name, email, password, role)
    VALUES ('Admin', 'admin@qaxwacasri.com', ?, 'admin')
  `).run(hashedPassword);
  console.log('✅ Default Admin user seeded');
}

// 2. Seed Menu Items (if table is empty)
const menuCount = db.prepare('SELECT COUNT(*) as count FROM menu_items').get();
if (menuCount.count === 0) {
  const insertMenu = db.prepare(`
    INSERT INTO menu_items (name, description, price, price_display, category, image_url)
    VALUES (@name, @description, @price, @price_display, @category, @image_url)
  `);

  const seedData = [
    {
      name: 'Qaxwa Soomaali',
      description: 'Qaxwo dhaqameed lagu daray sinjibiil iyo heyl, dhadhan gaar ah leh.',
      price: 3.00,
      price_display: '$3.00',
      category: 'Cabitaanka Kulul',
      image_url: 'https://picsum.photos/400/300?random=1'
    },
    {
      name: 'Shaax Caddeys',
      description: 'Shaah Soomaali caano iyo xawaashyo lagu kariyay.',
      price: 2.50,
      price_display: '$2.50',
      category: 'Cabitaanka Kulul',
      image_url: 'https://picsum.photos/400/300?random=2'
    },
    {
      name: 'Espresso Casri ah',
      description: 'Qaxwo talyaani ah oo awood badan.',
      price: 3.50,
      price_display: '$3.50',
      category: 'Cabitaanka Kulul',
      image_url: 'https://picsum.photos/400/300?random=3'
    },
    {
      name: 'Iced Latte',
      description: 'Qaxwo qabow oo caano lagu daray, kuleylka xagaaga u fiican.',
      price: 4.50,
      price_display: '$4.50',
      category: 'Cabitaanka Qabow',
      image_url: 'https://picsum.photos/400/300?random=4'
    },
    {
      name: 'Frappuccino Macaan',
      description: 'Cabitaan qabow oo la shiiday, labeen iyo karamel leh.',
      price: 5.00,
      price_display: '$5.00',
      category: 'Cabitaanka Qabow',
      image_url: 'https://picsum.photos/400/300?random=5'
    },
    {
      name: 'KacKac Soomaali',
      description: 'Buskud dhaqameed macaan oo qaxwada lagu cabo.',
      price: 2.00,
      price_display: '$2.00',
      category: 'Cuntooyinka Fudud',
      image_url: 'https://picsum.photos/400/300?random=6'
    },
    {
      name: 'Sambuus Hilib',
      description: 'Sambuus kulul oo hilib shiidan iyo xawaash leh.',
      price: 1.50,
      price_display: '$1.50',
      category: 'Cuntooyinka Fudud',
      image_url: 'https://picsum.photos/400/300?random=7'
    },
    {
      name: 'Bur Macaan',
      description: 'Rooti macaan oo jilicsan.',
      price: 1.00,
      price_display: '$1.00',
      category: 'Cuntooyinka Fudud',
      image_url: 'https://picsum.photos/400/300?random=8'
    }
  ];

  const insertMany = db.transaction((items) => {
    for (const item of items) {
      insertMenu.run(item);
    }
  });

  insertMany(seedData);
  console.log('✅ Menu items seeded successfully (8 items)');
}

export default db;
