import { motion } from 'motion/react';

interface FloatingAITriggerProps {
  onClick: () => void;
}

export function FloatingAITrigger({ onClick }: FloatingAITriggerProps) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.5 }}
      onClick={onClick}
      className="fixed bottom-10 right-10 z-40 bg-[#111111] text-white rounded-full px-6 py-3.5 flex items-center gap-2 hover:bg-black transition-colors shadow-2xl group"
    >
      <span className="text-[10px] font-medium tracking-[0.15em]">STYLE ASSISTANT</span>
      <span className="text-[12px]">✦</span>
    </motion.button>
  );
}
