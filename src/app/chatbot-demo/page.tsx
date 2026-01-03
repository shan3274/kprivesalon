'use client';

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { MessageCircle, Sparkles, Zap, Users, Clock, Globe } from "lucide-react";

const features = [
  {
    icon: <Sparkles className="w-8 h-8" />,
    title: "Smart Responses",
    description: "Intelligent AI that understands your queries in natural language"
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Instant Answers",
    description: "Get immediate responses about services, pricing, and bookings"
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Personalized Help",
    description: "Tailored recommendations based on your preferences"
  },
  {
    icon: <Clock className="w-8 h-8" />,
    title: "24/7 Available",
    description: "Chat assistant available round the clock"
  },
  {
    icon: <Globe className="w-8 h-8" />,
    title: "Multi-Branch Info",
    description: "Details about all 5 K Privé locations"
  },
  {
    icon: <MessageCircle className="w-8 h-8" />,
    title: "Easy Booking",
    description: "Quick access to booking and contact information"
  }
];

const sampleQueries = [
  "Tell me about your bridal packages",
  "What are your hair coloring prices?",
  "Where is your Bandra branch?",
  "Do you have any offers?",
  "How can I book an appointment?",
  "What skincare treatments do you offer?"
];

export default function ChatbotDemo() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[var(--bg)] via-[var(--surface)] to-[var(--bg)]">
      <Header navLinks={[]} />

      <main className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 bg-gradient-to-r from-[#c9a24d]/10 to-[#e6c97a]/10 rounded-full border border-[#c9a24d]/20">
              <MessageCircle className="w-5 h-5 text-[#c9a24d]" />
              <span className="text-sm font-bold tracking-wider text-[#c9a24d]">AI CHATBOT</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-display font-bold text-[var(--ink)] mb-6">
              Meet Your Beauty
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#c9a24d] to-[#e6c97a]">
                Assistant
              </span>
            </h1>

            <p className="text-xl text-[var(--ink-soft)] max-w-3xl mx-auto mb-12">
              Intelligent chatbot that helps you explore services, book appointments, 
              and get instant answers about K Privé Salon
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-[#c9a24d] to-[#e6c97a] text-white rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                Open Chat (Bottom Right →)
              </button>
              <button className="px-8 py-4 bg-[var(--surface-elevated)] border-2 border-[var(--border)] text-[var(--ink)] rounded-2xl font-bold text-lg hover:border-[#c9a24d] transition-all duration-300">
                Learn More
              </button>
            </div>
          </motion.div>

          {/* Features Grid */}
          <div className="mb-20">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-display font-bold text-center text-[var(--ink)] mb-12"
            >
              Smart Features
            </motion.h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="p-8 rounded-3xl bg-gradient-to-br from-[var(--surface-elevated)] to-[var(--surface)] border-2 border-[var(--border)] hover:border-[#c9a24d]/30 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="mb-4 text-[#c9a24d]">{feature.icon}</div>
                  <h3 className="text-xl font-bold text-[var(--ink)] mb-2">{feature.title}</h3>
                  <p className="text-[var(--ink-soft)]">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Sample Queries */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center text-[var(--ink)] mb-8">
              Try Asking...
            </h2>
            <div className="flex flex-wrap gap-4 justify-center max-w-4xl mx-auto">
              {sampleQueries.map((query, idx) => (
                <motion.button
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-[var(--surface-elevated)] border-2 border-[var(--border)] rounded-2xl text-[var(--ink)] hover:border-[#c9a24d] hover:text-[#c9a24d] transition-all duration-300 text-sm font-medium"
                >
                  "{query}"
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center p-12 rounded-3xl bg-gradient-to-br from-[#c9a24d] via-[#d4af65] to-[#e6c97a] text-white shadow-2xl"
          >
            <MessageCircle className="w-16 h-16 mx-auto mb-6 animate-bounce" />
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Start Chatting Now
            </h2>
            <p className="text-xl mb-8 text-white/90">
              Click the chat icon in the bottom-right corner to begin
            </p>
            <div className="flex items-center justify-center gap-2 text-sm">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span>AI Assistant Online</span>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer quickLinks={[
        { label: 'Home', href: '/' },
        { label: 'Services', href: '/services' },
        { label: 'Branches', href: '/our-branches' },
        { label: 'Contact', href: '/contact' },
      ]} />
    </div>
  );
}
