import { motion, AnimatePresence } from 'motion/react';
import { X, Send, User } from 'lucide-react';
import { useState } from 'react';

interface AIPopupChatProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AIPopupChat({ isOpen, onClose }: AIPopupChatProps) {
  const [message, setMessage] = useState('');

  const suggestions = [
    'Bespoke Tailoring',
    'Evening Wear Advice',
    'Private Viewing Request',
    'Gift Concierge',
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-md z-50"
          />

          {/* Chat Popup */}
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 w-full md:w-[500px] h-full bg-background border-l border-border z-50 flex flex-col"
          >
            {/* Header */}
            <div className="border-b border-border p-8 flex justify-between items-start">
              <div>
                <h3 className="font-serif text-3xl mb-2">
                  Concierge
                </h3>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">
                  Personal Styling Service
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-8 overflow-y-auto bg-muted/30">
              <div className="space-y-8">
                {/* AI Message */}
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-foreground flex items-center justify-center flex-shrink-0 text-background">
                    <span className="font-serif italic text-sm">C</span>
                  </div>
                  <div className="max-w-[80%] pt-1">
                    <p className="text-sm leading-relaxed mb-4">
                      Welcome to the Aura Concierge. I am your dedicated styling advisor.
                    </p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Whether you require assistance curating a seasonal wardrobe, locating a specific piece, or booking a private viewing, I am at your service.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Suggestions */}
            <div className="p-8 border-t border-border bg-background">
              <div className="flex flex-wrap gap-2 mb-6">
                {suggestions.map((suggestion, idx) => (
                  <button
                    key={idx}
                    className="px-4 py-2 border border-border text-[10px] uppercase tracking-widest hover:border-foreground hover:bg-foreground hover:text-background transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>

              {/* Input Area */}
              <div className="flex items-center gap-4 border-b border-foreground pb-2">
                <input
                  type="text"
                  placeholder="MESSAGE CONCIERGE..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="flex-1 bg-transparent focus:outline-none text-xs uppercase tracking-widest placeholder:text-muted-foreground"
                />
                <button className="text-foreground hover:text-muted-foreground transition-colors">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
