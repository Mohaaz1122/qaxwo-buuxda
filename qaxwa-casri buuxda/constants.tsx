import { MenuCategory, MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Qaxwa Soomaali',
    description: 'Qaxwo dhaqameed lagu daray sinjibiil iyo heyl, dhadhan gaar ah leh.',
    price: '$3.00',
    category: MenuCategory.HOT_DRINKS,
    imageUrl: 'https://picsum.photos/400/300?random=1'
  },
  {
    id: '2',
    name: 'Shaax Caddeys',
    description: 'Shaah Soomaali caano iyo xawaashyo lagu kariyay.',
    price: '$2.50',
    category: MenuCategory.HOT_DRINKS,
    imageUrl: 'https://picsum.photos/400/300?random=2'
  },
  {
    id: '3',
    name: 'Espresso Casri ah',
    description: 'Qaxwo talyaani ah oo awood badan.',
    price: '$3.50',
    category: MenuCategory.HOT_DRINKS,
    imageUrl: 'https://picsum.photos/400/300?random=3'
  },
  {
    id: '4',
    name: 'Iced Latte',
    description: 'Qaxwo qabow oo caano lagu daray, kuleylka xagaaga u fiican.',
    price: '$4.50',
    category: MenuCategory.COLD_DRINKS,
    imageUrl: 'https://picsum.photos/400/300?random=4'
  },
  {
    id: '5',
    name: 'Frappuccino Macaan',
    description: 'Cabitaan qabow oo la shiiday, labeen iyo karamel leh.',
    price: '$5.00',
    category: MenuCategory.COLD_DRINKS,
    imageUrl: 'https://picsum.photos/400/300?random=5'
  },
  {
    id: '6',
    name: 'KacKac Soomaali',
    description: 'Buskud dhaqameed macaan oo qaxwada lagu cabo.',
    price: '$2.00',
    category: MenuCategory.PASTRIES,
    imageUrl: 'https://picsum.photos/400/300?random=6'
  },
  {
    id: '7',
    name: 'Sambuus Hilib',
    description: 'Sambuus kulul oo hilib shiidan iyo xawaash leh.',
    price: '$1.50',
    category: MenuCategory.PASTRIES,
    imageUrl: 'https://picsum.photos/400/300?random=7'
  },
  {
    id: '8',
    name: 'Bur Macaan',
    description: 'Rooti macaan oo jilicsan.',
    price: '$1.00',
    category: MenuCategory.PASTRIES,
    imageUrl: 'https://picsum.photos/400/300?random=8'
  }
];

export const SVGS = {
  CoffeeCup: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 8h1a4 4 0 1 1 0 8h-1"/>
      <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/>
      <line x1="6" y1="2" x2="6" y2="4"/>
      <line x1="10" y1="2" x2="10" y2="4"/>
      <line x1="14" y1="2" x2="14" y2="4"/>
    </svg>
  ),
  Menu: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>
    </svg>
  ),
  Close: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/>
    </svg>
  ),
  Bot: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>
    </svg>
  ),
  Send: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>
    </svg>
  ),
  MapPin: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  Clock: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
  ),
  Phone: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  )
};