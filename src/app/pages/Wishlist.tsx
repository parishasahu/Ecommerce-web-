import { motion } from 'motion/react';
import { X, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { productsData } from '../data/products';

export function Wishlist() {
  // Use the first 3 items from productsData as mock wishlist items
  const wishlistItems = productsData.slice(0, 3);

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="font-serif text-4xl lg:text-5xl mb-4">Your Curated Selection</h1>
          <p className="text-sm text-muted-foreground uppercase tracking-widest">{wishlistItems.length} Items</p>
        </motion.div>

        {/* Grid */}
        {wishlistItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
            {wishlistItems.map((item, idx) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group relative"
              >
                {/* Remove Button */}
                <button className="absolute top-4 right-4 z-10 w-8 h-8 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background">
                  <X className="w-4 h-4" />
                </button>

                <div className="aspect-[3/4] overflow-hidden bg-muted mb-6 block">
                  <Link to={`/product/${item.id}`} className="absolute inset-0 z-0">
                    <img 
                      src={item.images[0]} 
                      alt={item.name} 
                      className="w-full h-full object-cover grayscale-[0.2] group-hover:scale-105 transition-transform duration-700"
                    />
                  </Link>
                </div>

                <div className="flex flex-col items-center text-center">
                  <Link to={`/product/${item.id}`} className="block">
                    <h3 className="text-[11px] uppercase tracking-widest font-medium mb-2">{item.name}</h3>
                    <p className="text-xs text-muted-foreground font-serif mb-4">{item.price}</p>
                  </Link>
                  
                  <button className="w-full py-3 border border-border text-[10px] uppercase tracking-widest hover:border-foreground hover:bg-foreground hover:text-background transition-all flex items-center justify-center gap-2 relative z-10">
                    <ShoppingBag className="w-3 h-3" />
                    Move to Bag
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <p className="font-serif text-2xl mb-8">Your wishlist is currently empty.</p>
            <button className="px-8 py-4 bg-foreground text-background text-[11px] uppercase tracking-widest hover:bg-black transition-colors">
              Explore Collection
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
