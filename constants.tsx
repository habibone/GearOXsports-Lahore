
import React from 'react';
import { Product, Review } from './types';

export const WHATSAPP_NUMBER = "+92 317 4494443";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER.replace(/\s+/g, '')}`;

// INTEGRATED GOOGLE SHEET URL
export const GOOGLE_SHEET_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbwrpQxxG_85c0_pWCesTsfqM6teQncD_VEqZCn4cngPkXmtxARZWVoyRkziwIrV6v_Z/exec"; 

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Air Jordan 1 Retro High',
    brand: 'Nike',
    category: 'Shoes',
    price: 8500,
    condition: '9.5/10',
    image: 'https://images.localbossmarketing.com/wp-content/uploads/2026/01/1.jpeg',
    description: 'Near perfect condition. Iconic colorway. OG box included. 100% Guaranteed Authentic Branded Used Stock. Price reflects 50% discount from retail.'
  },
  {
    id: '2',
    name: 'Vintage Yankees Strapback',
    brand: 'New Era',
    category: 'Caps',
    price: 2200,
    condition: '8.5/10',
    image: 'https://images.localbossmarketing.com/wp-content/uploads/2026/01/2.jpeg',
    description: 'Clean vintage piece. No sweat stains. Adjustable fit. Genuine branded used cap. 50% off original price.'
  },
  {
    id: '3',
    name: 'Yeezy Boost 350 V2',
    brand: 'Adidas',
    category: 'Shoes',
    price: 12000,
    condition: '9/10',
    image: 'https://images.localbossmarketing.com/wp-content/uploads/2026/01/3.jpeg',
    description: 'Ultra boost comfort. Authenticity guaranteed. Lightly worn branded shoes. Huge savings - 50% discount applied.'
  },
  {
    id: '4',
    name: 'Classic Logo Beanie',
    brand: 'Puma',
    category: 'Caps',
    price: 1500,
    condition: '10/10',
    image: 'https://images.localbossmarketing.com/wp-content/uploads/2026/01/4.jpeg',
    description: 'Like new condition. Perfect for winter streetwear. Used branded stock. 50% Discounted price.'
  },
  {
    id: '5',
    name: 'Nike Dunk Low Panda',
    brand: 'Nike',
    category: 'Shoes',
    price: 7500,
    condition: '9/10',
    image: 'https://images.localbossmarketing.com/wp-content/uploads/2026/01/5.jpeg',
    description: 'Essential streetwear staple. Lightly used, excellent sole condition. Verified original branded stock.'
  },
  {
    id: '6',
    name: 'LA Dodgers A-Frame',
    brand: 'New Era',
    category: 'Caps',
    price: 2500,
    condition: '9.5/10',
    image: 'https://images.localbossmarketing.com/wp-content/uploads/2026/01/6.jpeg',
    description: 'Premium A-frame silhouette. Crisp structure. Genuine imported used stock.'
  },
  {
    id: '7',
    name: 'NB 550 White Grey',
    brand: 'New Balance',
    category: 'Shoes',
    price: 9000,
    condition: '8.5/10',
    image: 'https://images.localbossmarketing.com/wp-content/uploads/2026/01/7.jpeg',
    description: 'Retro basketball vibes. Comfortable and stylish. Cleaned and sanitized used branded footwear.'
  },
  {
    id: '8',
    name: 'Jumpman Heritage Cap',
    brand: 'Jordan',
    category: 'Caps',
    price: 1800,
    condition: '9/10',
    image: 'https://images.localbossmarketing.com/wp-content/uploads/2026/01/8.jpeg',
    description: 'Classic Jordan comfort. Breathable fabric. Used branded authentic cap.'
  },
  {
    id: '9',
    name: 'Forum Low Classic',
    brand: 'Adidas',
    category: 'Shoes',
    price: 6800,
    condition: '9/10',
    image: 'https://images.localbossmarketing.com/wp-content/uploads/2026/01/9.jpeg',
    description: 'Strap detail forum lows. Great grip. Authentic pre-loved Adidas stock.'
  },
  {
    id: '10',
    name: 'Trucker Mesh Cap',
    brand: 'Von Dutch',
    category: 'Caps',
    price: 3500,
    condition: '9/10',
    image: 'https://images.localbossmarketing.com/wp-content/uploads/2026/01/10.jpeg',
    description: 'Y2K fashion staple. Rare used branded find. High quality mesh back.'
  },
  {
    id: '11',
    name: 'Cortez Leather White',
    brand: 'Nike',
    category: 'Shoes',
    price: 5500,
    condition: '8/10',
    image: 'https://images.localbossmarketing.com/wp-content/uploads/2026/01/11.jpeg',
    description: 'The classic runner. Durable leather. Used but well maintained.'
  },
  {
    id: '12',
    name: 'Vans Old Skool',
    brand: 'Vans',
    category: 'Shoes',
    price: 4200,
    condition: '8.5/10',
    image: 'https://images.localbossmarketing.com/wp-content/uploads/2026/01/12.jpeg',
    description: 'Skate ready classics. Authentic canvas and suede. Used branded deal.'
  }
];

export const REVIEWS: Review[] = [
  { id: '1', user: 'Ahsan K.', comment: 'Quality bilkul original thi, used hone k bawajood condition top thi.', rating: 5 },
  { id: '2', user: 'Zaid Malik', comment: '50% discount pe original branded shoes mil gaye, best deal in Pakistan.', rating: 5 },
  { id: '3', user: 'Umer Khan', comment: 'Video dekhi thi WhatsApp pe, bilkul wahi cheez mili. Recommended.', rating: 4 },
];
