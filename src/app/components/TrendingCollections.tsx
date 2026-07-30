import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function TrendingCollections() {
  const collections = [
    {
      title: 'Modern Evening',
      subtitle: 'The Gala Edit',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920&auto=format&fit=crop',
    },
    {
      title: 'Pure Cashmere',
      subtitle: 'Essential Knitwear',
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2071&auto=format&fit=crop',
    },
    {
      title: 'Architectural',
      subtitle: 'Structured Accessories',
      image: 'https://images.unsplash.com/photo-1550614000-4b95dd244030?q=80&w=1974&auto=format&fit=crop',
    },
  ];

  return (
    <div className="py-32 bg-background">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-end justify-between mb-20 border-b border-border pb-8"
        >
          <div>
            <p className="uppercase tracking-[0.2em] text-xs font-medium text-muted-foreground mb-4">Curated</p>
            <h2 className="font-serif text-4xl lg:text-5xl">
              Featured Collections
            </h2>
          </div>
          <button className="hidden md:flex items-center gap-4 uppercase tracking-widest text-xs font-medium hover:text-muted-foreground transition-colors pb-2">
            Explore All
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Collections Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {collections.map((collection, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-muted mb-6">
                <img 
                  src={collection.image} 
                  alt={collection.title}
                  className="w-full h-full object-cover grayscale-[0.2] group-hover:scale-105 group-hover:grayscale-0 transition-all duration-[1.5s]"
                />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-serif text-2xl mb-2">{collection.title}</h3>
                  <p className="text-muted-foreground text-sm tracking-wide">{collection.subtitle}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
