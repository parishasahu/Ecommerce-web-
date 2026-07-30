import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate, Link } from 'react-router-dom';
import { productsData } from '../data/products';
import { ChevronDown, Lock, CreditCard, Wallet, Truck, Check } from 'lucide-react';

export function Checkout() {
  const navigate = useNavigate();
  const [activePaymentMethod, setActivePaymentMethod] = useState('card');
  const [deliveryMethod, setDeliveryMethod] = useState('standard');
  const [isPromoOpen, setIsPromoOpen] = useState(false);

  // Mock Cart Data
  const cartItems = productsData.slice(0, 2);
  const subtotal = 54499;
  const shipping = deliveryMethod === 'express' ? 1500 : 0;
  const taxes = 0; // Included in subtotal for luxury display usually, or calculated at checkout.
  const total = subtotal + shipping + taxes;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call and validation
    navigate('/order-success');
  };

  const inputClass = "w-full bg-transparent border-b border-border py-4 focus:outline-none focus:border-foreground transition-colors text-sm placeholder:text-muted-foreground/50";
  const labelClass = "block text-[9px] uppercase tracking-widest text-muted-foreground mb-1";

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      
      {/* Checkout Header Progress */}
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 mb-16">
        <div className="flex justify-center items-center gap-4 md:gap-8 text-[10px] uppercase tracking-[0.2em]">
          <Link to="/cart" className="text-muted-foreground hover:text-foreground transition-colors">Bag</Link>
          <span className="w-8 h-[1px] bg-border"></span>
          <span className="font-medium">Checkout</span>
          <span className="w-8 h-[1px] bg-border"></span>
          <span className="text-muted-foreground">Confirmation</span>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <form onSubmit={handlePlaceOrder} className="grid lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* Left Column: Forms */}
          <div className="lg:col-span-7 space-y-20">
            
            {/* Section 1: Shipping Address */}
            <section>
              <h2 className="font-serif text-2xl mb-8 border-b border-border pb-4 flex items-center justify-between">
                1. Shipping Address
                <button type="button" className="text-[10px] uppercase tracking-widest text-muted-foreground underline hover:text-foreground">Use Saved Address</button>
              </h2>
              
              <div className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className={labelClass}>First Name</label>
                    <input type="text" required placeholder="Eleanor" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Last Name</label>
                    <input type="text" required placeholder="Vance" className={inputClass} />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className={labelClass}>Email Address</label>
                    <input type="email" required placeholder="eleanor@example.com" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Phone Number</label>
                    <input type="tel" required placeholder="+44 7700 900077" className={inputClass} />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Address Line 1</label>
                  <input type="text" required placeholder="142 Knightsbridge" className={inputClass} />
                </div>
                
                <div>
                  <label className={labelClass}>Address Line 2 (Optional)</label>
                  <input type="text" placeholder="Apartment, suite, etc." className={inputClass} />
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                  <div>
                    <label className={labelClass}>City</label>
                    <input type="text" required placeholder="London" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>State / Province</label>
                    <input type="text" required placeholder="Greater London" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Postal Code</label>
                    <input type="text" required placeholder="SW1X 7PA" className={inputClass} />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Country</label>
                  <input type="text" required defaultValue="United Kingdom" className={inputClass} />
                </div>

                <label className="flex items-center gap-3 cursor-pointer group mt-4">
                  <div className="w-4 h-4 border border-border group-hover:border-foreground transition-colors flex items-center justify-center">
                    <Check className="w-3 h-3 text-transparent" />
                  </div>
                  <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">Save this address for future purchases</span>
                </label>
              </div>
            </section>

            {/* Section 2: Delivery Method */}
            <section>
              <h2 className="font-serif text-2xl mb-8 border-b border-border pb-4">2. Delivery Method</h2>
              <div className="space-y-4">
                
                <label className={`block border p-6 cursor-pointer transition-colors ${deliveryMethod === 'standard' ? 'border-foreground bg-muted/20' : 'border-border hover:border-foreground/50'}`}>
                  <div className="flex items-start gap-4">
                    <div className="mt-1 w-4 h-4 rounded-full border border-foreground flex items-center justify-center flex-shrink-0">
                      {deliveryMethod === 'standard' && <div className="w-2 h-2 rounded-full bg-foreground" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[11px] uppercase tracking-widest font-medium">Standard Delivery</span>
                        <span className="font-serif">Complimentary</span>
                      </div>
                      <p className="text-xs text-muted-foreground">3–5 Business Days</p>
                    </div>
                    <input type="radio" name="delivery" value="standard" checked={deliveryMethod === 'standard'} onChange={() => setDeliveryMethod('standard')} className="hidden" />
                  </div>
                </label>

                <label className={`block border p-6 cursor-pointer transition-colors ${deliveryMethod === 'express' ? 'border-foreground bg-muted/20' : 'border-border hover:border-foreground/50'}`}>
                  <div className="flex items-start gap-4">
                    <div className="mt-1 w-4 h-4 rounded-full border border-foreground flex items-center justify-center flex-shrink-0">
                      {deliveryMethod === 'express' && <div className="w-2 h-2 rounded-full bg-foreground" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[11px] uppercase tracking-widest font-medium">Express Delivery</span>
                        <span className="font-serif">₹1,500</span>
                      </div>
                      <p className="text-xs text-muted-foreground">1–2 Business Days</p>
                    </div>
                    <input type="radio" name="delivery" value="express" checked={deliveryMethod === 'express'} onChange={() => setDeliveryMethod('express')} className="hidden" />
                  </div>
                </label>

              </div>
            </section>

            {/* Section 3: Payment Method */}
            <section>
              <h2 className="font-serif text-2xl mb-8 border-b border-border pb-4 flex justify-between items-end">
                3. Payment
                <span className="flex items-center gap-1 text-[9px] uppercase tracking-widest text-muted-foreground">
                  <Lock className="w-3 h-3" /> Secure Encrypted
                </span>
              </h2>

              <div className="border border-border">
                
                {/* Card Payment */}
                <div className="border-b border-border last:border-0">
                  <button 
                    type="button"
                    onClick={() => setActivePaymentMethod('card')}
                    className="w-full p-6 flex items-center gap-4 text-left transition-colors hover:bg-muted/30"
                  >
                    <div className="w-4 h-4 rounded-full border border-foreground flex items-center justify-center flex-shrink-0">
                      {activePaymentMethod === 'card' && <div className="w-2 h-2 rounded-full bg-foreground" />}
                    </div>
                    <CreditCard className="w-5 h-5 text-muted-foreground" strokeWidth={1.5} />
                    <span className="text-[11px] uppercase tracking-widest font-medium">Credit / Debit Card</span>
                  </button>
                  <AnimatePresence>
                    {activePaymentMethod === 'card' && (
                      <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                        <div className="p-6 pt-0 space-y-6">
                          <div>
                            <label className={labelClass}>Cardholder Name</label>
                            <input type="text" placeholder="Eleanor Vance" className={inputClass} />
                          </div>
                          <div>
                            <label className={labelClass}>Card Number</label>
                            <input type="text" placeholder="0000 0000 0000 0000" className={inputClass} />
                          </div>
                          <div className="grid grid-cols-2 gap-8">
                            <div>
                              <label className={labelClass}>Expiry Date</label>
                              <input type="text" placeholder="MM/YY" className={inputClass} />
                            </div>
                            <div>
                              <label className={labelClass}>CVV</label>
                              <input type="password" placeholder="•••" className={inputClass} />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* UPI Payment */}
                <div className="border-b border-border last:border-0">
                  <button 
                    type="button"
                    onClick={() => setActivePaymentMethod('upi')}
                    className="w-full p-6 flex items-center gap-4 text-left transition-colors hover:bg-muted/30"
                  >
                    <div className="w-4 h-4 rounded-full border border-foreground flex items-center justify-center flex-shrink-0">
                      {activePaymentMethod === 'upi' && <div className="w-2 h-2 rounded-full bg-foreground" />}
                    </div>
                    <span className="font-serif text-lg italic text-muted-foreground leading-none">UPI</span>
                    <span className="text-[11px] uppercase tracking-widest font-medium">Google Pay, PhonePe, Paytm</span>
                  </button>
                  <AnimatePresence>
                    {activePaymentMethod === 'upi' && (
                      <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                        <div className="p-6 pt-0">
                          <label className={labelClass}>Enter UPI ID</label>
                          <input type="text" placeholder="username@upi" className={inputClass} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* COD */}
                <div className="border-b border-border last:border-0">
                  <button 
                    type="button"
                    onClick={() => setActivePaymentMethod('cod')}
                    className="w-full p-6 flex items-center gap-4 text-left transition-colors hover:bg-muted/30"
                  >
                    <div className="w-4 h-4 rounded-full border border-foreground flex items-center justify-center flex-shrink-0">
                      {activePaymentMethod === 'cod' && <div className="w-2 h-2 rounded-full bg-foreground" />}
                    </div>
                    <Truck className="w-5 h-5 text-muted-foreground" strokeWidth={1.5} />
                    <span className="text-[11px] uppercase tracking-widest font-medium">Cash on Delivery</span>
                  </button>
                </div>

              </div>
            </section>
          </div>

          {/* Right Column: Order Summary (Sticky) */}
          <div className="lg:col-span-5">
            <div className="sticky top-32 bg-[#fafaf8] p-8 border border-border">
              <h2 className="font-serif text-2xl mb-8">Order Summary</h2>
              
              {/* Items */}
              <div className="space-y-6 mb-8 border-b border-border pb-8">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-20 bg-muted flex-shrink-0">
                      <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover grayscale-[0.2]" />
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                      <h3 className="text-[10px] uppercase tracking-widest font-medium mb-1 line-clamp-1">{item.name}</h3>
                      <p className="text-[9px] uppercase tracking-widest text-muted-foreground mb-2">Color: {item.color} / Size: M / Qty: 1</p>
                      <p className="font-serif text-sm">{item.price}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo Code */}
              <div className="mb-8 border-b border-border pb-8">
                <button 
                  type="button" 
                  onClick={() => setIsPromoOpen(!isPromoOpen)}
                  className="w-full flex justify-between items-center text-[10px] uppercase tracking-widest font-medium"
                >
                  Promo Code / Gift Card
                  <ChevronDown className={`w-4 h-4 transition-transform ${isPromoOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {isPromoOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <div className="pt-4 flex gap-4">
                        <input type="text" placeholder="Enter code" className={`${inputClass} !py-2`} />
                        <button type="button" className="text-[10px] uppercase tracking-widest border-b border-foreground hover:text-muted-foreground hover:border-muted-foreground transition-colors flex-shrink-0">Apply</button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Subtotals */}
              <div className="space-y-4 text-sm mb-8 border-b border-border pb-8">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-serif">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-serif">{shipping === 0 ? 'Complimentary' : `₹${shipping.toLocaleString()}`}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Taxes</span>
                  <span className="font-serif">Included</span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center mb-10">
                <span className="text-[11px] uppercase tracking-widest font-medium">Total</span>
                <span className="font-serif text-3xl">₹{total.toLocaleString()}</span>
              </div>

              {/* Extras */}
              <div className="mb-8 flex items-center gap-3">
                <input type="checkbox" className="w-4 h-4 border-border rounded-none accent-foreground" />
                <span className="text-[10px] uppercase tracking-widest">Add luxury gift wrapping (Complimentary)</span>
              </div>

              {/* Submit CTA */}
              <button type="submit" className="w-full py-5 bg-foreground text-background text-[11px] uppercase tracking-widest hover:bg-black transition-colors mb-6 flex items-center justify-center gap-2">
                <Lock className="w-3 h-3" /> Place Order
              </button>

              <p className="text-center text-[9px] uppercase tracking-[0.2em] text-muted-foreground leading-relaxed">
                By placing your order you agree to our Terms & Conditions and Privacy Policy.
              </p>
            </div>
          </div>

        </form>
      </div>

    </div>
  );
}
