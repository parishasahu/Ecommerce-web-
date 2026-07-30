import { useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Check, Package, ShoppingBag, Download } from 'lucide-react';
import { productsData } from '../data/products';

export function OrderSuccess() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Mock Order Details for the Success Page
  const orderNumber = `AURA-2026-${Math.floor(Math.random() * 9000) + 1000}`;
  
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 3);
  const formattedDate = deliveryDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  const todayDate = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  const cartItems = productsData.slice(0, 2);
  const subtotal = 54499;
  const shipping = 0;
  const taxes = 0;
  const total = 54499;

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      
      {/* 1. Success Animation & Messaging */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex flex-col items-center text-center max-w-2xl mx-auto px-6 mb-16"
      >
        <motion.div 
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 20 }}
          className="w-16 h-16 rounded-full bg-foreground text-background flex items-center justify-center mb-8"
        >
          <Check className="w-8 h-8" strokeWidth={2} />
        </motion.div>
        <h1 className="font-serif text-4xl md:text-5xl mb-6">Order Confirmed</h1>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-md mx-auto mb-4">
          Thank you for your order. Your curated pieces are being prepared for dispatch.
        </p>
        <p className="text-[10px] uppercase tracking-widest text-muted-foreground/70">
          A confirmation email has been sent to your registered email address.
        </p>
      </motion.div>

      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        
        {/* 2. Tracking Timeline */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mb-16 max-w-4xl mx-auto">
          <div className="flex justify-between items-center relative">
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-border -z-10 -translate-y-1/2" />
            
            <div className="flex flex-col items-center gap-3 bg-background px-4">
              <div className="w-4 h-4 rounded-full bg-foreground text-background flex items-center justify-center">
                <Check className="w-2.5 h-2.5" strokeWidth={3} />
              </div>
              <span className="text-[9px] uppercase tracking-widest font-medium">Order Placed</span>
            </div>
            
            <div className="flex flex-col items-center gap-3 bg-background px-4">
              <div className="w-4 h-4 rounded-full border border-foreground bg-background" />
              <span className="text-[9px] uppercase tracking-widest text-muted-foreground">Processing</span>
            </div>
            
            <div className="flex flex-col items-center gap-3 bg-background px-4 hidden sm:flex">
              <div className="w-4 h-4 rounded-full border border-border bg-background" />
              <span className="text-[9px] uppercase tracking-widest text-muted-foreground opacity-50">Shipped</span>
            </div>
            
            <div className="flex flex-col items-center gap-3 bg-background px-4 hidden sm:flex">
              <div className="w-4 h-4 rounded-full border border-border bg-background" />
              <span className="text-[9px] uppercase tracking-widest text-muted-foreground opacity-50">Out for Delivery</span>
            </div>
            
            <div className="flex flex-col items-center gap-3 bg-background px-4">
              <div className="w-4 h-4 rounded-full border border-border bg-background" />
              <span className="text-[9px] uppercase tracking-widest text-muted-foreground opacity-50">Delivered</span>
            </div>
          </div>
        </motion.div>

        {/* 3. Detailed Summary Split-Pane */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 border-t border-border pt-16 mb-20">
          
          {/* Left: Order Information Cards */}
          <div className="lg:col-span-5 space-y-12 order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-[9px] uppercase tracking-widest text-muted-foreground mb-2">Order Number</p>
                <p className="font-serif text-lg">{orderNumber}</p>
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-widest text-muted-foreground mb-2">Order Date</p>
                <p className="font-serif text-lg">{todayDate}</p>
              </div>
            </div>

            <div>
              <p className="text-[9px] uppercase tracking-widest text-muted-foreground mb-2">Estimated Delivery Date</p>
              <p className="font-serif text-xl">{formattedDate}</p>
            </div>

            <div className="space-y-6">
              <div>
                <p className="text-[9px] uppercase tracking-widest text-muted-foreground mb-3 flex justify-between">
                  Shipping Address
                  <button className="underline hover:text-foreground transition-colors">Edit</button>
                </p>
                <div className="p-6 border border-border text-sm leading-relaxed">
                  <p className="font-medium mb-1">Eleanor Vance</p>
                  <p className="text-muted-foreground">+44 7700 900077</p>
                  <p className="text-muted-foreground mt-2">142 Knightsbridge</p>
                  <p className="text-muted-foreground">London, Greater London</p>
                  <p className="text-muted-foreground">SW1X 7PA, United Kingdom</p>
                </div>
              </div>

              <div>
                <p className="text-[9px] uppercase tracking-widest text-muted-foreground mb-3">Payment Method</p>
                <div className="p-6 border border-border text-sm flex items-center gap-4">
                  <div className="w-12 h-8 bg-muted flex items-center justify-center text-[9px] uppercase font-medium">Visa</div>
                  <span className="text-muted-foreground">Ending in 4242</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Itemized Summary */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <h2 className="font-serif text-2xl mb-8">Order Summary</h2>
            
            <div className="space-y-6 mb-8 border-b border-border pb-8">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-6 group">
                  <div className="w-24 h-32 bg-muted flex-shrink-0">
                    <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover grayscale-[0.2]" />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-sm uppercase tracking-widest font-medium">{item.name}</h3>
                      <span className="font-serif text-lg">{item.price}</span>
                    </div>
                    <div className="space-y-1 text-xs text-muted-foreground">
                      <p>Color: Beige</p>
                      <p>Size: Medium</p>
                      <p>Quantity: 1</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4 text-sm mb-8 border-b border-border pb-8">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span>Complimentary</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Taxes</span>
                <span>Included</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Discount</span>
                <span>-</span>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-[11px] uppercase tracking-widest font-medium">Grand Total</span>
              <span className="font-serif text-3xl">₹{total.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* 4. Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-32 max-w-3xl mx-auto">
          <Link to="/profile" className="w-full sm:w-auto px-8 py-4 bg-foreground text-background text-[11px] uppercase tracking-widest hover:bg-black transition-colors flex items-center justify-center gap-3">
            <Package className="w-4 h-4" /> View My Orders
          </Link>
          <Link to="/" className="w-full sm:w-auto px-8 py-4 border border-border text-[11px] uppercase tracking-widest hover:border-foreground transition-colors flex items-center justify-center gap-3">
            <ShoppingBag className="w-4 h-4" /> Continue Shopping
          </Link>
          <button className="w-full sm:w-auto px-8 py-4 border border-border text-muted-foreground text-[11px] uppercase tracking-widest hover:border-foreground hover:text-foreground transition-colors flex items-center justify-center gap-3">
            <Download className="w-4 h-4" /> Invoice
          </button>
        </div>

        {/* 5. Recommended Products Carousel */}
        <div className="border-t border-border pt-16">
          <div className="flex justify-between items-end mb-8">
            <h2 className="font-serif text-3xl">You May Also Like</h2>
            <Link to="/search" className="text-[10px] uppercase tracking-[0.2em] hover:text-muted-foreground transition-colors border-b border-foreground pb-1">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {productsData.slice(4, 8).map((item) => (
              <Link to={`/product/${item.id}`} key={item.id} className="group cursor-pointer block">
                <div className="aspect-[3/4] overflow-hidden bg-muted mb-4 relative">
                  <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out grayscale-[0.2]" />
                </div>
                <h4 className="text-[11px] uppercase tracking-widest mb-1 truncate">{item.name}</h4>
                <p className="text-xs text-muted-foreground font-serif">{item.price}</p>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
