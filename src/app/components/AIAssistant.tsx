import { motion } from 'motion/react';
import { Sparkles, MessageCircle, Camera, Mic, Send } from 'lucide-react';
import { useState } from 'react';

export function AIAssistant() {
  const [message, setMessage] = useState('');

  const suggestions = [
    { icon: '👗', text: 'Outfit for a wedding', color: 'from-[#e8d5d0] to-[#d4a59a]' },
    { icon: '💼', text: 'Professional work attire', color: 'from-[#6b5b95] to-[#d4a59a]' },
    { icon: '🌴', text: 'Summer vacation looks', color: 'from-[#d4c5b9] to-[#e8d5d0]' },
    { icon: '💄', text: 'Evening makeup guide', color: 'from-[#d4a59a] to-[#6b5b95]' },
  ];

  const aiResponses = [
    {
      type: 'outfit',
      title: 'Elegant Wedding Guest Outfit',
      items: ['Silk Maxi Dress - Rose Gold', 'Heeled Sandals - Nude', 'Pearl Drop Earrings', 'Clutch - Ivory'],
      image: 'from-[#e8d5d0] to-[#d4a59a]',
    },
  ];

  return (
    <div className="py-24 bg-gradient-to-b from-white to-[#fafaf8]">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#d4a59a]/10 to-[#6b5b95]/10 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-[#6b5b95]" />
            <span className="text-sm font-medium">Meet Your AI Fashion Assistant</span>
          </div>
          <h2
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-5xl lg:text-6xl font-bold mb-6 tracking-tight"
          >
            Intelligent Style,
            <br />
            <span className="bg-gradient-to-r from-[#d4a59a] to-[#6b5b95] bg-clip-text text-transparent">
              Personalized for You
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Chat with our AI stylist to discover perfect outfits, get personalized recommendations, and complete your look with matching accessories and beauty products.
          </p>
        </motion.div>

        {/* AI Interface */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Chat Interface */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/60 backdrop-blur-xl rounded-3xl border border-border p-8 shadow-2xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-[#d4a59a] to-[#6b5b95] rounded-2xl flex items-center justify-center shadow-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">AURA AI Stylist</h3>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-sm text-gray-500">Online & Ready</span>
                </div>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="space-y-4 mb-6 h-80 overflow-y-auto">
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-[#d4a59a] to-[#6b5b95] rounded-full flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div className="bg-[#f5f3ef] rounded-2xl rounded-tl-none px-4 py-3 max-w-md">
                  <p className="text-sm">
                    Hello! I'm your personal AI fashion stylist. I can help you find the perfect outfit for any occasion. What are you looking for today?
                  </p>
                </div>
              </div>

              <div className="flex gap-3 justify-end">
                <div className="bg-gradient-to-r from-[#d4a59a] to-[#6b5b95] text-white rounded-2xl rounded-tr-none px-4 py-3 max-w-md">
                  <p className="text-sm">I need an outfit for a wedding next week</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-[#d4a59a] to-[#6b5b95] rounded-full flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div className="bg-[#f5f3ef] rounded-2xl rounded-tl-none px-4 py-3 max-w-md">
                  <p className="text-sm mb-3">
                    Perfect! I've curated an elegant wedding guest look for you. Here's a complete outfit suggestion:
                  </p>
                  <div className="space-y-2">
                    {aiResponses[0].items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-[#d4a59a] rounded-full" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Suggestions */}
            <div className="mb-6">
              <p className="text-sm text-gray-500 mb-3">Quick suggestions:</p>
              <div className="grid grid-cols-2 gap-3">
                {suggestions.map((suggestion, idx) => (
                  <button
                    key={idx}
                    className="flex items-center gap-2 px-4 py-3 bg-white rounded-xl border border-border hover:shadow-lg hover:scale-105 transition-all text-left"
                  >
                    <span className="text-xl">{suggestion.icon}</span>
                    <span className="text-sm">{suggestion.text}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Input Area */}
            <div className="flex items-center gap-3">
              <button className="p-3 hover:bg-[#f5f3ef] rounded-xl transition-colors">
                <Camera className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-3 hover:bg-[#f5f3ef] rounded-xl transition-colors">
                <Mic className="w-5 h-5 text-gray-600" />
              </button>
              <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-[#f5f3ef] rounded-2xl">
                <input
                  type="text"
                  placeholder="Ask me anything about fashion..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="flex-1 bg-transparent focus:outline-none text-sm"
                />
                <button className="p-2 bg-gradient-to-r from-[#d4a59a] to-[#6b5b95] rounded-xl hover:shadow-lg transition-all">
                  <Send className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* AI Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-[#e8d5d0] to-[#f5f3ef] rounded-3xl p-8 shadow-xl">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                <MessageCircle className="w-7 h-7 text-[#6b5b95]" />
              </div>
              <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                Smart Conversations
              </h3>
              <p className="text-gray-600">
                Chat naturally with AI that understands your style preferences, body type, and occasion needs to suggest perfect outfits.
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#d4a59a] to-[#6b5b95] rounded-3xl p-8 shadow-xl text-white">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4">
                <Camera className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                Visual Search
              </h3>
              <p className="text-white/90">
                Upload photos or screenshots and let AI find similar items or help you recreate celebrity-inspired looks instantly.
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#6b5b95] to-[#d4c5b9] rounded-3xl p-8 shadow-xl text-white">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                Complete The Look
              </h3>
              <p className="text-white/90">
                Get AI-powered suggestions for matching accessories, shoes, jewelry, and makeup to complete your perfect look.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
