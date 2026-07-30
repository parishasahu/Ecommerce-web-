import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  image: string;
  badge?: string;
}

export function ProductSections() {
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  const trendingProducts: Product[] = [
    {
      id: 1,
      name: 'Structured Wool Coat',
      brand: 'Outerwear',
      price: 1299,
      image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1974&auto=format&fit=crop',
      badge: 'New',
    },
    {
      id: 2,
      name: 'Minimalist Tote',
      brand: 'Accessories',
      price: 895,
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1983&auto=format&fit=crop',
    },
    {
      id: 3,
      name: 'Silk Evening Dress',
      brand: 'Evening',
      price: 1450,
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920&auto=format&fit=crop',
    },
    {
      id: 4,
      name: 'Leather Mules',
      brand: 'Footwear',
      price: 650,
      image: 'https://images.unsplash.com/photo-1550614000-4b95dd244030?q=80&w=1974&auto=format&fit=crop',
    },
  ];

  const ProductCard = ({ product }: { product: Product }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onMouseEnter={() => setHoveredProduct(product.id)}
      onMouseLeave={() => setHoveredProduct(null)}
      className="group relative cursor-pointer"
    >
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-muted mb-4">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover grayscale-[0.1] group-hover:scale-105 group-hover:grayscale-0 transition-all duration-[1s]"
        />

        {/* Badges */}
        {product.badge && (
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-background text-foreground text-xs uppercase tracking-widest font-medium">
              {product.badge}
            </span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="flex justify-between items-start">
        <div>
          <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] mb-1">{product.brand}</p>
          <h3 className="font-serif text-lg mb-1">{product.name}</h3>
          <span className="text-sm font-medium tracking-wide">${product.price}</span>
        </div>
        <button 
          className={`opacity-0 group-hover:opacity-100 transition-opacity border-b border-foreground text-xs uppercase tracking-widest pb-1 ${hoveredProduct === product.id ? 'opacity-100' : ''}`}
        >
          Add
        </button>
      </div>
    </motion.div>
  );

  return (
    <div className="py-32 bg-background border-t border-border">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 space-y-32">
        {/* Trending Now */}
        <section>
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 border-b border-border pb-8">
            <div>
              <p className="uppercase tracking-[0.2em] text-xs font-medium text-muted-foreground mb-4">Discover</p>
              <h2 className="font-serif text-4xl lg:text-5xl">
                New Arrivals
              </h2>
            </div>
            <button className="hidden md:flex items-center gap-4 uppercase tracking-widest text-xs font-medium hover:text-muted-foreground transition-colors pb-2">
              View Collection
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Editorial Banner */}
        <section className="relative h-[70vh] overflow-hidden">
          <div className="absolute inset-0 bg-muted">
             <img 
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop" 
              alt="Editorial Banner"
              className="w-full h-full object-cover grayscale-[0.2]"
            />
          </div>
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative h-full flex flex-col justify-end p-12 lg:p-24 text-white">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-5xl lg:text-7xl mb-6">
                Evening <span className="italic font-light">Elegance</span>
              </h2>
              <p className="text-lg text-white/80 max-w-md font-light mb-10 leading-relaxed">
                Refined silhouettes designed for the modern gala. An exploration of shape, movement, and light.
              </p>
              <button className="px-8 py-4 bg-white text-black uppercase tracking-widest text-xs font-medium hover:bg-black hover:text-white transition-colors">
                Explore The Edit
              </button>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
}
