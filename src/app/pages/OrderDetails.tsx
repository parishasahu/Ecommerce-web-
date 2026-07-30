import { useEffect } from 'react';
import { motion } from 'motion/react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Check, ArrowLeft, Download } from 'lucide-react';
import { getOrderById } from '../data/orders';

export function OrderDetails() {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const order = getOrderById(orderId || '');

  if (!order) {
    return (
      <div className="min-h-screen bg-background pt-40 pb-24 flex flex-col items-center justify-center">
        <h1 className="font-serif text-3xl mb-4">Order Not Found</h1>
        <p className="text-muted-foreground mb-8 text-sm">We couldn't locate the order you're looking for.</p>
        <button onClick={() => navigate('/profile')} className="px-8 py-4 border border-border text-[11px] uppercase tracking-widest hover:border-foreground transition-colors">
          Return to Profile
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <div className="mb-16">
          <Link to="/profile" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors mb-8">
            <ArrowLeft className="w-3 h-3" /> Back to Orders
          </Link>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
              <h1 className="font-serif text-4xl mb-2">Order {order.id}</h1>
              <p className="text-sm text-muted-foreground">Placed on {order.date}</p>
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-3 border border-border text-[10px] uppercase tracking-widest hover:border-foreground transition-colors flex items-center gap-2">
                <Download className="w-3 h-3" /> Invoice
              </button>
            </div>
          </div>
        </div>

        {/* Tracking Timeline */}
        <div className="mb-20 max-w-4xl mx-auto">
          <div className="flex justify-between items-center relative">
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-border -z-10 -translate-y-1/2" />
            
            <div className="flex flex-col items-center gap-3 bg-background px-4">
              <div className={`w-4 h-4 rounded-full flex items-center justify-center ${order.timeline.placed ? 'bg-foreground text-background' : 'border border-border bg-background'}`}>
                {order.timeline.placed && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
              </div>
              <span className={`text-[9px] uppercase tracking-widest ${order.timeline.placed ? 'font-medium' : 'text-muted-foreground opacity-50'}`}>Order Placed</span>
            </div>
            
            <div className="flex flex-col items-center gap-3 bg-background px-4">
              <div className={`w-4 h-4 rounded-full flex items-center justify-center ${order.timeline.processing ? 'bg-foreground text-background' : 'border border-border bg-background'}`}>
                {order.timeline.processing && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
              </div>
              <span className={`text-[9px] uppercase tracking-widest ${order.timeline.processing ? 'font-medium' : 'text-muted-foreground opacity-50'}`}>Processing</span>
            </div>
            
            <div className="flex flex-col items-center gap-3 bg-background px-4 hidden sm:flex">
              <div className={`w-4 h-4 rounded-full flex items-center justify-center ${order.timeline.shipped ? 'bg-foreground text-background' : 'border border-border bg-background'}`}>
                {order.timeline.shipped && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
              </div>
              <span className={`text-[9px] uppercase tracking-widest ${order.timeline.shipped ? 'font-medium' : 'text-muted-foreground opacity-50'}`}>Shipped</span>
            </div>
            
            <div className="flex flex-col items-center gap-3 bg-background px-4 hidden sm:flex">
              <div className={`w-4 h-4 rounded-full flex items-center justify-center ${order.timeline.outForDelivery ? 'bg-foreground text-background' : 'border border-border bg-background'}`}>
                {order.timeline.outForDelivery && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
              </div>
              <span className={`text-[9px] uppercase tracking-widest ${order.timeline.outForDelivery ? 'font-medium' : 'text-muted-foreground opacity-50'}`}>Out for Delivery</span>
            </div>
            
            <div className="flex flex-col items-center gap-3 bg-background px-4">
              <div className={`w-4 h-4 rounded-full flex items-center justify-center ${order.timeline.delivered ? 'bg-foreground text-background' : 'border border-border bg-background'}`}>
                {order.timeline.delivered && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
              </div>
              <span className={`text-[9px] uppercase tracking-widest ${order.timeline.delivered ? 'font-medium' : 'text-muted-foreground opacity-50'}`}>Delivered</span>
            </div>
          </div>
        </div>

        {/* Detailed Summary Split-Pane */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 border-t border-border pt-16 mb-20">
          
          {/* Left: Order Information Cards */}
          <div className="lg:col-span-5 space-y-12 order-2 lg:order-1">
            <div>
              <p className="text-[9px] uppercase tracking-widest text-muted-foreground mb-2">Estimated Delivery Date</p>
              <p className="font-serif text-xl">{order.estimatedDelivery}</p>
            </div>

            <div className="space-y-6">
              <div>
                <p className="text-[9px] uppercase tracking-widest text-muted-foreground mb-3 flex justify-between">
                  Shipping Address
                  {/* Only allow editing if not shipped */}
                  {!order.timeline.shipped && (
                    <button className="underline hover:text-foreground transition-colors">Edit Address</button>
                  )}
                </p>
                <div className="p-6 border border-border text-sm leading-relaxed">
                  <p className="font-medium mb-1">{order.shippingAddress.name}</p>
                  <p className="text-muted-foreground">{order.shippingAddress.phone}</p>
                  <p className="text-muted-foreground mt-2">{order.shippingAddress.addressLine1}</p>
                  {order.shippingAddress.addressLine2 && <p className="text-muted-foreground">{order.shippingAddress.addressLine2}</p>}
                  <p className="text-muted-foreground">{order.shippingAddress.city}, {order.shippingAddress.state}</p>
                  <p className="text-muted-foreground">{order.shippingAddress.zip}, {order.shippingAddress.country}</p>
                </div>
              </div>

              <div>
                <p className="text-[9px] uppercase tracking-widest text-muted-foreground mb-3">Payment Method</p>
                <div className="p-6 border border-border text-sm flex items-center gap-4">
                  <span className="text-muted-foreground">{order.paymentMethod}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Itemized Summary */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <h2 className="font-serif text-2xl mb-8">Order Summary</h2>
            
            <div className="space-y-6 mb-8 border-b border-border pb-8">
              {order.items.map((item) => (
                <div key={item.id} className="flex gap-6 group">
                  <div className="w-24 h-32 bg-muted flex-shrink-0">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover grayscale-[0.2]" />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-sm uppercase tracking-widest font-medium">{item.product.name}</h3>
                      <span className="font-serif text-lg">{item.price}</span>
                    </div>
                    <div className="space-y-1 text-xs text-muted-foreground">
                      <p>Color: {item.color}</p>
                      <p>Size: {item.size}</p>
                      <p>Quantity: {item.quantity}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4 text-sm mb-8 border-b border-border pb-8">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>₹{order.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span>{order.shipping === 0 ? 'Complimentary' : `₹${order.shipping.toLocaleString()}`}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Taxes</span>
                <span>{order.taxes === 0 ? 'Included' : `₹${order.taxes.toLocaleString()}`}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Discount</span>
                <span>{order.discount === 0 ? '-' : `-₹${order.discount.toLocaleString()}`}</span>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-[11px] uppercase tracking-widest font-medium">Grand Total</span>
              <span className="font-serif text-3xl">₹{order.total.toLocaleString()}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
