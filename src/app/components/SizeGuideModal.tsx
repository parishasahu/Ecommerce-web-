import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { useEffect } from 'react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SizeGuideModal({ isOpen, onClose }: SizeGuideModalProps) {
  
  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/80 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl bg-background border border-border shadow-2xl overflow-hidden"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8 md:p-12">
              <h2 className="font-serif text-3xl mb-2">Size Guide</h2>
              <p className="text-sm text-muted-foreground mb-10">Measurements are provided in centimeters. Fits may vary by style or personal preference.</p>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="py-4 font-medium uppercase tracking-widest text-[10px]">Size</th>
                      <th className="py-4 font-medium uppercase tracking-widest text-[10px]">UK</th>
                      <th className="py-4 font-medium uppercase tracking-widest text-[10px]">US</th>
                      <th className="py-4 font-medium uppercase tracking-widest text-[10px]">Bust</th>
                      <th className="py-4 font-medium uppercase tracking-widest text-[10px]">Waist</th>
                      <th className="py-4 font-medium uppercase tracking-widest text-[10px]">Hips</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50 text-muted-foreground">
                    <tr className="hover:bg-muted/30 transition-colors">
                      <td className="py-4 font-medium text-foreground">XS</td>
                      <td className="py-4">6</td>
                      <td className="py-4">2</td>
                      <td className="py-4">82</td>
                      <td className="py-4">64</td>
                      <td className="py-4">90</td>
                    </tr>
                    <tr className="hover:bg-muted/30 transition-colors">
                      <td className="py-4 font-medium text-foreground">S</td>
                      <td className="py-4">8</td>
                      <td className="py-4">4</td>
                      <td className="py-4">86</td>
                      <td className="py-4">68</td>
                      <td className="py-4">94</td>
                    </tr>
                    <tr className="hover:bg-muted/30 transition-colors">
                      <td className="py-4 font-medium text-foreground">M</td>
                      <td className="py-4">10</td>
                      <td className="py-4">6</td>
                      <td className="py-4">90</td>
                      <td className="py-4">72</td>
                      <td className="py-4">98</td>
                    </tr>
                    <tr className="hover:bg-muted/30 transition-colors">
                      <td className="py-4 font-medium text-foreground">L</td>
                      <td className="py-4">12</td>
                      <td className="py-4">8</td>
                      <td className="py-4">94</td>
                      <td className="py-4">76</td>
                      <td className="py-4">102</td>
                    </tr>
                    <tr className="hover:bg-muted/30 transition-colors">
                      <td className="py-4 font-medium text-foreground">XL</td>
                      <td className="py-4">14</td>
                      <td className="py-4">10</td>
                      <td className="py-4">98</td>
                      <td className="py-4">80</td>
                      <td className="py-4">106</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-12 pt-8 border-t border-border">
                <h3 className="text-[11px] uppercase tracking-widest font-medium mb-4">How to Measure</h3>
                <ul className="space-y-4 text-sm text-muted-foreground">
                  <li><strong className="text-foreground font-medium">Bust:</strong> Measure under your arms at the fullest part of your bust.</li>
                  <li><strong className="text-foreground font-medium">Waist:</strong> Measure around your natural waistline, keeping the tape comfortably loose.</li>
                  <li><strong className="text-foreground font-medium">Hips:</strong> Stand with your feet together and measure around the fullest part of your hips.</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
