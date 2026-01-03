// Chatbot knowledge base and intelligent response system

export interface ServiceInfo {
  name: string;
  description: string;
  price: string;
  duration?: string;
  benefits?: string[];
}

export interface BranchInfo {
  name: string;
  address: string;
  phone: string;
  landmarks?: string;
}

export const servicesKnowledge: ServiceInfo[] = [
  {
    name: 'Hair Couture',
    description: 'Premium cuts, colors, and styling by international experts',
    price: 'Starting ₹2,500',
    duration: '1-3 hours',
    benefits: ['Expert styling', 'Premium products', 'Personalized consultation']
  },
  {
    name: 'Skincare Rituals',
    description: 'Advanced facials and treatments using medical-grade products',
    price: 'Starting ₹3,500',
    duration: '60-90 minutes',
    benefits: ['Deep cleansing', 'Anti-aging', 'Customized treatments']
  },
  {
    name: 'Nail Artistry',
    description: 'Manicures, pedicures, and intricate nail art',
    price: 'Starting ₹1,500',
    duration: '45-90 minutes',
    benefits: ['Long-lasting', 'Hygienic', 'Creative designs']
  },
  {
    name: 'Luxury Bridal Studio',
    description: 'Complete bridal packages with trials and consultation',
    price: 'Starting ₹25,000',
    duration: '3-5 hours',
    benefits: ['Trial sessions', 'Premium products', 'Expert team', 'Destination services']
  },
  {
    name: 'Keratin Treatment',
    description: 'Hair smoothing, repair, and strengthening',
    price: 'Starting ₹8,000',
    duration: '2-4 hours',
    benefits: ['Frizz-free hair', 'Long-lasting', 'Natural look', 'Hair health improvement']
  },
  {
    name: 'Permanent Makeup',
    description: 'Microblading, lip blush, and eyeliner tattooing',
    price: 'Starting ₹15,000',
    duration: '2-3 hours',
    benefits: ['Long-lasting', 'Natural look', 'Time-saving', 'Expert artists']
  },
];

export const branchesKnowledge: BranchInfo[] = [
  {
    name: 'Colaba',
    address: 'Ground Floor, Cusrow Baug, Colaba Causeway, Mumbai 400005',
    phone: '+91 22 2281 1020',
    landmarks: 'Near Regal Cinema and Gateway of India'
  },
  {
    name: 'Breach Candy',
    address: 'Warden Road, Breach Candy, Mumbai 400026',
    phone: '+91 22 2367 2848',
    landmarks: 'Near Breach Candy Hospital'
  },
  {
    name: 'Worli',
    address: 'Annie Besant Road, Worli, Mumbai 400018',
    phone: '+91 22 2493 2277',
    landmarks: 'Near Worli Sea Face'
  },
  {
    name: 'Bandra',
    address: 'Hill Road, Bandra West, Mumbai 400050',
    phone: '+91 22 2640 2550',
    landmarks: 'Near Lilavati Hospital'
  },
  {
    name: 'Kemps Corner',
    address: 'August Kranti Marg, Kemps Corner, Mumbai 400036',
    phone: '+91 22 2380 0755',
    landmarks: 'Near Haji Ali'
  },
];

export const offersKnowledge = {
  current: [
    { name: 'Bridal Package Deal', discount: 'Up to 20% off', validity: 'Limited time' },
    { name: 'Keratin + Color Combo', discount: '₹3,000 off', validity: 'Valid till month end' },
    { name: 'New Client Special', discount: '15% off first visit', validity: 'All services' },
    { name: 'Referral Bonus', discount: '₹1,000 credit', validity: 'For you and friend' },
  ],
  seasonal: [
    { name: 'Festive Glow Package', discount: 'Special pricing', validity: 'Festival season' },
    { name: 'Wedding Season Deals', discount: 'Bundle offers', validity: 'Wedding season' },
  ],
};

export const faqKnowledge = [
  {
    question: 'Do I need to book in advance?',
    answer: 'Yes, we recommend booking in advance, especially for bridal services, keratin treatments, and weekend appointments. Walk-ins are welcome subject to availability.'
  },
  {
    question: 'What products do you use?',
    answer: 'We use premium international brands including Kerastase, Olaplex, Schwarzkopf, Dermalogica, and more. All products are authentic and suitable for Indian hair and skin.'
  },
  {
    question: 'Do you offer home services?',
    answer: 'Yes! Our concierge can arrange at-home services for bridal makeup, hair styling, and special occasions. Call us for details and pricing.'
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept cash, all major credit/debit cards, UPI, and digital wallets. We also offer gift vouchers.'
  },
  {
    question: 'Do you have parking?',
    answer: 'Most of our branches have parking arrangements. Please check with the specific branch when booking.'
  },
];

export const contactInfo = {
  concierge: '+91 91361 26644',
  email: 'kprive.mumbai@gmail.com',
  hours: 'Open daily, 10:00 AM – 8:00 PM',
  whatsapp: '+91 91361 26644',
  instagram: '@kprivesalon',
  website: 'https://kprivesalon.com',
};

// Smart keyword matching for better responses
export const keywordMap = {
  booking: ['book', 'appointment', 'reservation', 'reserve', 'schedule', 'slot'],
  services: ['service', 'treatment', 'procedure', 'what do you offer', 'menu', 'offerings'],
  pricing: ['price', 'cost', 'charge', 'fee', 'rate', 'how much', 'expensive'],
  location: ['location', 'branch', 'where', 'address', 'area', 'nearest'],
  bridal: ['bridal', 'wedding', 'bride', 'shaadi', 'marriage'],
  hair: ['hair', 'cut', 'color', 'style', 'haircut', 'hairstyle'],
  skin: ['facial', 'skin', 'skincare', 'face', 'treatment'],
  nails: ['nail', 'manicure', 'pedicure', 'mani', 'pedi'],
  keratin: ['keratin', 'smoothing', 'straightening', 'frizz'],
  offers: ['offer', 'deal', 'discount', 'promo', 'package', 'combo'],
  contact: ['contact', 'call', 'phone', 'email', 'reach', 'connect'],
  hours: ['time', 'hour', 'open', 'close', 'timing', 'when'],
  payment: ['payment', 'pay', 'card', 'cash', 'upi', 'wallet'],
  products: ['product', 'brand', 'use', 'apply'],
};

export function getSmartResponse(message: string): string {
  const msg = message.toLowerCase();
  
  // Check for multiple intents
  const intents: string[] = [];
  Object.entries(keywordMap).forEach(([intent, keywords]) => {
    if (keywords.some(keyword => msg.includes(keyword))) {
      intents.push(intent);
    }
  });

  // Handle combined queries
  if (intents.length > 1) {
    if (intents.includes('pricing') && intents.includes('bridal')) {
      return `Bridal Packages at K Privé: 💕\n\n${servicesKnowledge[3].description}\n\nPrice: ${servicesKnowledge[3].price}\nDuration: ${servicesKnowledge[3].duration}\n\nIncludes trial sessions, premium products, and expert team. Book a consultation!`;
    }
    if (intents.includes('location') && intents.includes('booking')) {
      return `Choose your preferred branch:\n\n${branchesKnowledge.map(b => `📍 ${b.name}: ${b.phone}`).join('\n')}\n\nCall any branch to book your appointment!`;
    }
  }

  return '';
}
