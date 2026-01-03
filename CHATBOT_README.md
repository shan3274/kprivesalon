# K Privé Salon AI Chatbot 🤖✨

## Overview
Smart, sexy, and intelligent chatbot assistant for K Privé Salon website. Helps customers with bookings, service info, locations, and more.

## Features

### 🎯 Smart Capabilities
- **Intelligent Responses**: Understands natural language queries in English/Hinglish
- **Context-Aware**: Recognizes user intent and provides relevant information
- **Multi-Intent Handling**: Can understand combined queries (e.g., "bridal package price in Bandra")
- **Quick Actions**: Pre-defined buttons for common queries

### 💬 What It Can Help With

1. **Booking Appointments** 📅
   - Book appointments across all branches
   - Check availability
   - Get contact details for specific branches

2. **Service Information** 💇
   - Detailed info about all services
   - Pricing and duration
   - Benefits and what to expect

3. **Branch Locations** 📍
   - All 5 Mumbai locations with addresses
   - Phone numbers and landmarks
   - Opening hours

4. **Current Offers** 🎁
   - Active promotions and deals
   - Package combos
   - Seasonal offers

5. **Bridal Packages** 💕
   - Complete bridal service details
   - Trial session info
   - Destination wedding services

6. **Contact Information** 📞
   - Concierge number
   - Email addresses
   - WhatsApp booking

### 🎨 Design Features
- **Luxurious UI**: Matches K Privé's premium aesthetic
- **Gradient Buttons**: Gold-themed gradient design
- **Smooth Animations**: Framer Motion powered interactions
- **Dark Mode Support**: Automatically adapts to theme
- **Mobile Responsive**: Perfect on all screen sizes

### 🚀 Technical Implementation

**Components:**
- `ChatBot.tsx` - Main chatbot component
- `ClientLayout.tsx` - Client-side wrapper for layout
- `chatbotKnowledge.ts` - Knowledge base and smart response logic

**Technologies Used:**
- Next.js 14 (App Router)
- TypeScript
- Framer Motion (animations)
- Lucide React (icons)
- Tailwind CSS

### 📊 Knowledge Base

The chatbot has comprehensive knowledge about:
- ✅ All 6 service categories with pricing
- ✅ All 5 branch locations with contact details
- ✅ Current offers and promotions
- ✅ Operating hours and policies
- ✅ Payment methods
- ✅ FAQ responses
- ✅ Booking procedures

### 🎭 User Experience

**Floating Button:**
- Positioned bottom-right
- Animated entrance
- Notification badge
- Hover effects

**Chat Interface:**
- Clean, modern design
- Quick action chips
- Typing indicators
- Timestamp on messages
- Smooth message animations

**Message Types:**
- User messages: Gold gradient background
- Bot messages: White/dark background with border
- System messages: Info cards

### 🔮 Future Enhancements (Optional)

1. **AI Integration**
   - Connect to OpenAI/Anthropic API
   - Natural language understanding
   - Context memory across sessions

2. **Booking Integration**
   - Direct booking from chat
   - Real-time availability
   - Confirmation messages

3. **Multilingual Support**
   - Hindi language support
   - Other regional languages

4. **Analytics**
   - Track popular queries
   - User behavior insights
   - Conversion tracking

5. **Live Chat Handoff**
   - Connect to human agent
   - Business hours detection
   - Queue management

### 💡 Usage Tips

**For Users:**
- Use quick action buttons for faster responses
- Ask questions naturally
- Combine queries (e.g., "hair color price in Colaba")

**For Developers:**
- Responses are in `getBotResponse()` function
- Knowledge base in `chatbotKnowledge.ts`
- Styling via Tailwind classes
- Easy to extend with more intents

### 🎯 Smart Query Examples

The chatbot understands various ways of asking:

**Booking:**
- "I want to book an appointment"
- "Book me a slot"
- "How do I make a reservation?"

**Services:**
- "Tell me about your services"
- "What treatments do you offer?"
- "Hair services price"

**Location:**
- "Where are you located?"
- "Bandra branch address"
- "Nearest branch"

**Bridal:**
- "Bridal package details"
- "Wedding makeup price"
- "Do you do destination weddings?"

### 🛠️ Customization

**To Add New Responses:**
1. Add keywords to `keywordMap` in `chatbotKnowledge.ts`
2. Update `getBotResponse()` in `ChatBot.tsx`
3. Add to knowledge base if needed

**To Modify Styling:**
1. Update Tailwind classes in `ChatBot.tsx`
2. Adjust colors to match brand
3. Modify animations in Framer Motion props

### 📱 Responsive Behavior

- **Desktop**: Full-width chat window (380px)
- **Mobile**: Optimized for small screens
- **Tablet**: Adaptive layout

### ♿ Accessibility

- Keyboard navigation support
- ARIA labels for screen readers
- Focus management
- Color contrast compliance

---

## Installation

Already integrated! The chatbot appears on every page automatically via `ClientLayout`.

## Support

For issues or enhancements, update the knowledge base or modify response logic as needed.

**Built with 💛 for K Privé Salon**
