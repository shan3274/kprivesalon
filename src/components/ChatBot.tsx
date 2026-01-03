'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sparkles, MessageCircle } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface QuickAction {
  label: string;
  message: string;
}

const quickActions: QuickAction[] = [
  { label: '📅 Book Appointment', message: 'I want to book an appointment' },
  { label: '💇 Services & Prices', message: 'Tell me about your services' },
  { label: '📍 Branch Locations', message: 'Where are your branches?' },
  { label: '🎁 Current Offers', message: 'What offers do you have?' },
  { label: '💄 Bridal Packages', message: 'Tell me about bridal packages' },
  { label: '📞 Contact Info', message: 'How can I contact you?' },
];

const salonData = {
  services: [
    { name: 'Hair Couture', description: 'Premium cuts, colors, and styling', price: 'Starting ₹2,500' },
    { name: 'Skincare Rituals', description: 'Advanced facials and treatments', price: 'Starting ₹3,500' },
    { name: 'Nail Artistry', description: 'Manicures, pedicures, nail art', price: 'Starting ₹1,500' },
    { name: 'Bridal Studio', description: 'Complete bridal packages', price: 'Starting ₹25,000' },
    { name: 'Keratin Treatment', description: 'Hair smoothing and repair', price: 'Starting ₹8,000' },
    { name: 'Permanent Makeup', description: 'Microblading, lip blush, etc.', price: 'Starting ₹15,000' },
  ],
  branches: [
    { name: 'Colaba', address: 'Ground Floor, Cusrow Baug, Colaba Causeway', phone: '+91 22 2281 1020' },
    { name: 'Breach Candy', address: 'Warden Road, Breach Candy', phone: '+91 22 2367 2848' },
    { name: 'Worli', address: 'Annie Besant Road, Worli', phone: '+91 22 2493 2277' },
    { name: 'Bandra', address: 'Hill Road, Bandra West', phone: '+91 22 2640 2550' },
    { name: 'Kemps Corner', address: 'August Kranti Marg, Kemps Corner', phone: '+91 22 2380 0755' },
  ],
  hours: 'Open daily, 10:00 AM – 8:00 PM',
  concierge: '+91 91361 26644',
  email: 'kprive.mumbai@gmail.com',
};

function getBotResponse(userMessage: string): string {
  const msg = userMessage.toLowerCase();

  // Booking
  if (msg.includes('book') || msg.includes('appointment') || msg.includes('reservation')) {
    return `I'd love to help you book an appointment! 📅\n\nYou can:\n• Call our concierge: ${salonData.concierge}\n• Visit our booking page: /book-a-visit\n• WhatsApp us directly\n\nWhat service are you interested in?`;
  }

  // Services
  if (msg.includes('service') || msg.includes('price') || msg.includes('cost') || msg.includes('menu')) {
    const serviceList = salonData.services
      .map(s => `• ${s.name}: ${s.description} (${s.price})`)
      .join('\n');
    return `Here are our signature services: ✨\n\n${serviceList}\n\nWould you like to know more about any specific service?`;
  }

  // Bridal
  if (msg.includes('bridal') || msg.includes('wedding') || msg.includes('bride')) {
    return `Our Luxury Bridal Studio offers complete packages! 💕\n\n• Bridal Makeup & Hair\n• Pre-bridal Treatments\n• Trial Sessions\n• Destination Wedding Services\n• Starting from ₹25,000\n\nWe recommend booking 3-6 months in advance. Call ${salonData.concierge} for a consultation!`;
  }

  // Locations
  if (msg.includes('location') || msg.includes('branch') || msg.includes('where') || msg.includes('address')) {
    const branchList = salonData.branches
      .map(b => `📍 ${b.name}\n   ${b.address}\n   ${b.phone}`)
      .join('\n\n');
    return `We have 5 luxury locations across South Mumbai:\n\n${branchList}\n\n${salonData.hours}`;
  }

  // Offers
  if (msg.includes('offer') || msg.includes('deal') || msg.includes('discount') || msg.includes('promo')) {
    return `Current offers and packages: 🎁\n\n• Glow-Up Bumper Deals\n• Bridal Package Discounts\n• Service Bundle Offers\n• Seasonal Promotions\n\nVisit our Offers page for details or call ${salonData.concierge} to learn more!`;
  }

  // Contact
  if (msg.includes('contact') || msg.includes('call') || msg.includes('phone') || msg.includes('email')) {
    return `Contact our concierge team: 📞\n\n• Phone: ${salonData.concierge}\n• Email: ${salonData.email}\n• Hours: ${salonData.hours}\n\nWe're here to help with bookings, inquiries, and special requests!`;
  }

  // Hair specific
  if (msg.includes('hair') || msg.includes('cut') || msg.includes('color') || msg.includes('keratin')) {
    return `Our Hair Couture services include: 💇\n\n• Premium Cuts & Styling\n• Color & Highlights\n• Keratin Treatments (from ₹8,000)\n• Hair Spa & Treatments\n• Texture Services\n\nOur international stylists use premium products. Book a consultation!`;
  }

  // Skincare
  if (msg.includes('facial') || msg.includes('skin') || msg.includes('treatment')) {
    return `Skincare Rituals at K Privé: ✨\n\n• Advanced Facials (from ₹3,500)\n• Chemical Peels\n• Hydrafacial\n• Anti-aging Treatments\n• Customized Skin Analysis\n\nOur experts use medical-grade products. Schedule your session today!`;
  }

  // Hours
  if (msg.includes('time') || msg.includes('hour') || msg.includes('open') || msg.includes('close')) {
    return `We're open daily from 10:00 AM to 8:00 PM! ⏰\n\nPrivate suites and special appointments available on request. Call ${salonData.concierge} to reserve your slot.`;
  }

  // Greetings
  if (msg.includes('hi') || msg.includes('hello') || msg.includes('hey') || msg.includes('namaste')) {
    return `Hello! Welcome to K Privé Salon! ✨\n\nI'm here to help you with:\n• Booking appointments\n• Service information\n• Branch locations\n• Current offers\n• Bridal packages\n\nWhat would you like to know?`;
  }

  // Thank you
  if (msg.includes('thank') || msg.includes('thanks')) {
    return `You're welcome! 💫 Feel free to ask anything else or call us at ${salonData.concierge} for personalized assistance!`;
  }

  // Default
  return `I'd be happy to help! I can assist you with:\n\n📅 Booking appointments\n💇 Services & pricing\n📍 Branch locations\n🎁 Current offers\n💄 Bridal packages\n📞 Contact information\n\nWhat would you like to know?`;
}

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Welcome to K Privé Salon! ✨ How can I assist you today?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const botResponse = getBotResponse(text);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 800);
  };

  const handleQuickAction = (action: QuickAction) => {
    handleSendMessage(action.message);
  };

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#c9a24d] to-[#e6c97a] text-white shadow-2xl hover:shadow-[0_10px_40px_rgba(201,162,77,0.4)] transition-shadow"
          >
            <MessageCircle size={28} />
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold">
              1
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed bottom-6 right-6 z-50 flex h-[600px] w-[380px] flex-col overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-[#0a0a0a] border-2 border-[#e5e3df] dark:border-[#262626]"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-gradient-to-r from-[#c9a24d] to-[#e6c97a] px-6 py-4 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur">
                  <Sparkles size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">K Privé Assistant</h3>
                  <p className="text-xs text-white/90">Always here to help ✨</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-full p-2 transition hover:bg-white/20"
              >
                <X size={20} />
              </button>
            </div>

            {/* Quick Actions */}
            <div className="border-b border-[#e5e3df] dark:border-[#262626] bg-[#f9f7f3] dark:bg-[#141414] px-4 py-3">
              <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                {quickActions.map((action, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleQuickAction(action)}
                    className="whitespace-nowrap rounded-full bg-white dark:bg-[#1a1a1a] px-4 py-2 text-xs font-medium text-[#111111] dark:text-[#f5f5f5] shadow-sm transition hover:bg-[#c9a24d] hover:text-white border border-[#e5e3df] dark:border-[#262626]"
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-4 overflow-y-auto bg-[#fefefe] dark:bg-[#080808] p-4 scrollbar-hide">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                      message.sender === 'user'
                        ? 'bg-gradient-to-r from-[#c9a24d] to-[#e6c97a] text-white'
                        : 'bg-white dark:bg-[#141414] text-[#111111] dark:text-[#f5f5f5] border border-[#e5e3df] dark:border-[#262626]'
                    }`}
                  >
                    <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.text}</p>
                    <span className={`mt-1 block text-[10px] ${
                      message.sender === 'user' ? 'text-white/70' : 'text-[#5f5f5f] dark:text-[#a1a1a1]'
                    }`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="rounded-2xl bg-white dark:bg-[#141414] border border-[#e5e3df] dark:border-[#262626] px-4 py-3">
                    <div className="flex gap-1">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-[#c9a24d]" style={{ animationDelay: '0ms' }} />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-[#c9a24d]" style={{ animationDelay: '150ms' }} />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-[#c9a24d]" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="border-t border-[#e5e3df] dark:border-[#262626] bg-white dark:bg-[#0a0a0a] p-4">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(inputValue);
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 rounded-xl border-2 border-[#e5e3df] dark:border-[#262626] bg-[#f9f7f3] dark:bg-[#141414] px-4 py-3 text-sm text-[#111111] dark:text-[#f5f5f5] placeholder-[#5f5f5f] dark:placeholder-[#a1a1a1] focus:border-[#c9a24d] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim()}
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-[#c9a24d] to-[#e6c97a] text-white shadow-lg transition hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={18} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
