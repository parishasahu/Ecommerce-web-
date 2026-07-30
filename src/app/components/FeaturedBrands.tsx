import { motion } from 'motion/react';

export function FeaturedBrands() {
  const brands = [
    'CHANEL', 'GUCCI', 'PRADA', 'DIOR', 'VERSACE', 'BURBERRY', 'HERMÈS', 'BALENCIAGA', 'CELINE', 'SAINT LAURENT'
  ];

  return (
    <div className="py-24 bg-muted border-y border-border overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Curated Selection</p>
          <h3 className="font-serif text-3xl text-foreground">
            The Houses
          </h3>
        </motion.div>

        {/* Scrolling Brands */}
        <div className="relative">
          <div className="flex gap-24 animate-scroll whitespace-nowrap items-center">
            {[...brands, ...brands, ...brands].map((brand, idx) => (
              <motion.div
                key={idx}
                className="flex-shrink-0 group cursor-pointer"
              >
                <span
                  className="text-2xl tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {brand}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.33%);
          }
        }

        .animate-scroll {
          animation: scroll 40s linear infinite;
        }

        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
