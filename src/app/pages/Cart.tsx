import { motion } from 'motion/react';
import { X, Minus, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Cart() {
  const cartItems = [
    {
      id: 1,
      name: 'Cashmere Blend Overcoat',
      price: '₹42,000',
      color: 'Camel',
      size: 'M',
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=1974&auto=format&fit=crop',
    },
    {
      id: 2,
      name: 'Ribbed Silk Turtleneck',
      price: '₹12,500',
      color: 'Ivory',
      size: 'S',
      quantity: 2,
      image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1964&auto=format&fit=crop',
    }
  ];

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 border-b border-border pb-8"
        >
          <h1 className="font-serif text-4xl lg:text-5xl mb-4">Shopping Bag</h1>
          <p className="text-sm text-muted-foreground uppercase tracking-widest">{cartItems.length} Items</p>
        </motion.div>

        {cartItems.length > 0 ? (
          <div className="grid lg:grid-cols-12 gap-16">
            
            {/* Items List */}
            <div className="lg:col-span-8 space-y-10">
              {cartItems.map((item, idx) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-8 group"
                >
                  <div className="w-32 md:w-48 aspect-[3/4] bg-muted flex-shrink-0">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover grayscale-[0.2]"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between py-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-[11px] uppercase tracking-widest font-medium mb-3">{item.name}</h3>
                        <div className="space-y-1 text-xs text-muted-foreground uppercase tracking-wider">
                          <p>Color: {item.color}</p>
                          <p>Size: {item.size}</p>
                        </div>
                      </div>
                      <button className="p-2 text-muted-foreground hover:text-foreground transition-colors">
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex justify-between items-end mt-6">
                      <div className="flex items-center border border-border">
                        <button className="p-3 hover:bg-muted transition-colors">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-12 text-center text-xs">{item.quantity}</span>
                        <button className="p-3 hover:bg-muted transition-colors">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <p className="font-serif text-lg">{item.price}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Order Summary */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-4"
            >
              <div className="bg-[#fafaf8] p-8 border border-border sticky top-32">
                <h2 className="text-[11px] uppercase tracking-widest font-medium mb-8">Order Summary</h2>
                
                <div className="space-y-4 text-sm mb-8 border-b border-border pb-8">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-serif">₹67,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-[11px] uppercase tracking-wider">Complimentary</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Taxes</span>
                    <span className="font-serif">Calculated at checkout</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-8">
                  <span className="text-[11px] uppercase tracking-widest font-medium">Total</span>
                  <span className="font-serif text-2xl">₹67,000</span>
                </div>

                <Link to="/checkout" className="w-full py-5 bg-foreground text-background text-[11px] uppercase tracking-widest hover:bg-black transition-colors mb-6 flex items-center justify-center">
                  Proceed to Checkout
                </Link>

                <div className="text-center text-[10px] uppercase tracking-[0.2em] text-muted-foreground space-y-2">
                  <p>Secure Checkout</p>
                  <p>Free Returns within 30 days</p>
                </div>
              </div>
            </motion.div>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <p className="font-serif text-2xl mb-8">Your bag is currently empty.</p>
            <button className="px-8 py-4 bg-foreground text-background text-[11px] uppercase tracking-widest hover:bg-black transition-colors">
              Explore Collection
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
