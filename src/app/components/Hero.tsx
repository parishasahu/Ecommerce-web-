import { motion } from 'motion/react';

interface HeroProps {
  onOpenAIChat: () => void;
}

export function Hero({ onOpenAIChat }: HeroProps) {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      
      {/* Background Image */}
      <div className="absolute inset-0 bg-[#e5e0d8]">
        <img 
          src="https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2071&auto=format&fit=crop" 
          alt="Garments on wooden hangers" 
          className="w-full h-full object-cover object-center"
          style={{ filter: 'saturate(0.65) brightness(1.15) contrast(0.95)' }}
        />
      </div>

      {/* Soft Editorial Fade Overlay */}
      <div className="absolute inset-0 bg-[#d8d5d0] opacity-20 mix-blend-multiply pointer-events-none" />
      <div className="absolute inset-0 bg-[#fafaf8] opacity-10 pointer-events-none" />

      {/* Dark Luxury Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.35) 35%, rgba(0,0,0,0.20) 65%, rgba(0,0,0,0.08) 100%)'
        }}
      />

      {/* Hero Content */}
      <div className="relative z-10 w-full h-full flex items-center px-8 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          {/* Eyebrow */}
          <div className="mb-6 uppercase tracking-[0.25em] text-[11px] font-medium text-white">
            FALL / WINTER COLLECTION
          </div>

          {/* Heading */}
          <h1 className="font-serif text-white mb-6" style={{ fontSize: 'clamp(72px, 9vw, 140px)', fontWeight: 300, lineHeight: 0.9 }}>
            The New<br />
            Elegance.
          </h1>

          {/* Description */}
          <p className="text-[17px] font-light mb-10 leading-relaxed max-w-[520px]" style={{ color: 'rgba(255,255,255,0.85)' }}>
            Redefining luxury with curated editorials and an intelligent style companion.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 bg-[#111111] text-white text-[11px] font-medium tracking-[0.15em] uppercase hover:bg-black transition-colors">
              Explore Collection
            </button>
            <button 
              onClick={onOpenAIChat}
              className="px-8 py-4 bg-transparent border border-white text-white text-[11px] font-medium tracking-[0.15em] uppercase hover:bg-white hover:text-black transition-colors"
            >
              Consult Stylist
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Right Badge */}
      <div className="absolute bottom-12 right-12 z-10 text-right text-white hidden md:block">
        <div className="text-xs font-bold tracking-[0.2em] mb-1">PARIS</div>
        <div className="text-[11px] opacity-70 font-light">Creative Studio</div>
      </div>

    </div>
  );
}
