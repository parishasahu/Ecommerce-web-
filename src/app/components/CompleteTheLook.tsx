import { motion } from 'motion/react';
import { Plus, ArrowRight } from 'lucide-react';

export function CompleteTheLook() {
  const outfitItems = [
    {
      id: 1,
      name: 'Cashmere Turtleneck',
      price: 850,
      category: 'Knitwear',
      image: 'https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?q=80&w=1974&auto=format&fit=crop',
    },
    {
      id: 2,
      name: 'Wide-Leg Trousers',
      price: 1100,
      category: 'Tailoring',
      image: 'https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?q=80&w=2000&auto=format&fit=crop',
    },
    {
      id: 3,
      name: 'Structured Tote',
      price: 2400,
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1983&auto=format&fit=crop',
    },
  ];

  return (
    <div className="py-32 bg-muted">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <p className="uppercase tracking-[0.2em] text-xs font-medium text-muted-foreground mb-6">Concierge Curation</p>
          <h2 className="font-serif text-5xl lg:text-6xl mb-6">
            Curated Ensembles
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Our styling concierge has selected perfectly harmonious pieces to build an effortless, cohesive wardrobe.
          </p>
        </motion.div>

        {/* Outfit Builder */}
        <div className="grid lg:grid-cols-4 gap-12 items-center">
          {/* Outfit Items */}
          {outfitItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="relative group"
            >
              <div className="bg-background p-6 hover:shadow-2xl transition-all duration-500 cursor-pointer">
                {/* Product Image */}
                <div className="relative mb-6">
                  <div className={`aspect-[4/5] overflow-hidden`}>
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover grayscale-[0.2] group-hover:scale-105 group-hover:grayscale-0 transition-all duration-[1s]"
                    />
                  </div>
                </div>

                {/* Product Info */}
                <div className="text-center mb-6">
                  <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] mb-2">{item.category}</p>
                  <h4 className="font-serif text-lg mb-2">{item.name}</h4>
                  <p className="font-medium tracking-wide">${item.price}</p>
                </div>

                {/* Replace Button */}
                <div className="flex justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <button className="border-b border-foreground pb-1 text-xs uppercase tracking-widest">
                     Swap Piece
                   </button>
                </div>
              </div>

              {/* Plus Icon */}
              {idx < outfitItems.length - 1 && (
                <div className="hidden lg:flex absolute top-1/2 -right-6 -translate-y-1/2 w-12 h-12 bg-background border border-border rounded-full items-center justify-center z-10 text-muted-foreground">
                  <Plus className="w-4 h-4" />
                </div>
              )}
            </motion.div>
          ))}

          {/* Total & CTA */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-foreground text-background p-12 h-full flex flex-col justify-center"
          >
            <div className="mb-12">
              <p className="text-[10px] uppercase tracking-[0.2em] mb-4 opacity-70">Complete Look</p>
              <h3 className="font-serif text-4xl mb-4">
                $4,350
              </h3>
              <p className="text-xs opacity-70 leading-relaxed">
                Includes complimentary shipping and bespoke tailoring service.
              </p>
            </div>

            <button className="w-full py-5 bg-background text-foreground uppercase tracking-widest text-xs font-medium hover:bg-muted transition-colors flex items-center justify-center gap-4 group">
              Acquire Ensemble
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </button>
            
            <button className="w-full py-4 mt-4 border border-background/20 text-xs uppercase tracking-widest hover:bg-background/10 transition-colors">
              Consult Stylist
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
