import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  User, Package, Heart, MapPin, CreditCard, Star, Clock, 
  Bell, Settings, LogOut, ChevronRight, Edit2, Plus, X 
} from 'lucide-react';
import { productsData } from '../data/products';
import { ordersData } from '../data/orders';

// --- DUMMY DATA ---
const userProfile = {
  firstName: 'Eleanor',
  lastName: 'Vance',
  email: 'eleanor.vance@example.com',
  phone: '+44 7700 900077',
  gender: 'Female',
  dob: '1992-05-14',
  memberSince: 'October 2024',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop'
};

const addresses = [
  { id: 1, name: 'Eleanor Vance', type: 'Home', address: '142 Knightsbridge', city: 'London', state: 'Greater London', zip: 'SW1X 7PA', phone: '+44 7700 900077' },
  { id: 2, name: 'Eleanor Vance', type: 'Work', address: 'The Shard, 32 London Bridge St', city: 'London', state: 'Greater London', zip: 'SE1 9SG', phone: '+44 7700 900077' }
];

const paymentMethods = [
  { id: 1, type: 'Visa', last4: '4242', expiry: '12/28', isDefault: true },
  { id: 2, type: 'Amex', last4: '1005', expiry: '05/26', isDefault: false }
];

const notifications = [
  { id: 1, title: 'Order Delivered', desc: 'Your order ORD-8923-451 has been delivered.', date: 'Oct 14, 2025' },
  { id: 2, title: 'New Arrival', desc: 'The Fall/Winter cashmere collection is now live.', date: 'Oct 10, 2025' },
];

// --- SIDEBAR TABS ---
const TABS = [
  { id: 'profile', label: 'My Profile', icon: User },
  { id: 'orders', label: 'Orders', icon: Package },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
  { id: 'payments', label: 'Payment Methods', icon: CreditCard },
  { id: 'reviews', label: 'Reviews & Ratings', icon: Star },
  { id: 'recently-viewed', label: 'Recently Viewed', icon: Clock },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function Profile() {
  const [activeTab, setActiveTab] = useState('profile');
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab]);

  const handleLogout = () => {
    setIsLogoutModalOpen(false);
    navigate('/');
  };

  const renderDashboardCards = () => (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
      <div className="border border-border p-6 flex flex-col items-center justify-center text-center">
        <span className="font-serif text-3xl mb-1">{ordersData.length}</span>
        <span className="text-[9px] uppercase tracking-widest text-muted-foreground">Orders</span>
      </div>
      <div className="border border-border p-6 flex flex-col items-center justify-center text-center">
        <span className="font-serif text-3xl mb-1">12</span>
        <span className="text-[9px] uppercase tracking-widest text-muted-foreground">Wishlist</span>
      </div>
      <div className="border border-border p-6 flex flex-col items-center justify-center text-center">
        <span className="font-serif text-3xl mb-1">{addresses.length}</span>
        <span className="text-[9px] uppercase tracking-widest text-muted-foreground">Addresses</span>
      </div>
      <div className="border border-border p-6 flex flex-col items-center justify-center text-center">
        <span className="font-serif text-3xl mb-1">4</span>
        <span className="text-[9px] uppercase tracking-widest text-muted-foreground">Reviews</span>
      </div>
    </div>
  );

  const renderContent = () => {
    switch(activeTab) {
      case 'profile':
        return (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {renderDashboardCards()}
            <div className="flex justify-between items-end mb-8 border-b border-border pb-4">
              <h2 className="font-serif text-2xl">Personal Information</h2>
              <button className="text-[10px] uppercase tracking-widest flex items-center gap-2 hover:text-muted-foreground transition-colors">
                <Edit2 className="w-3 h-3" /> Edit
              </button>
            </div>
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
              <div>
                <label className="block text-[9px] uppercase tracking-widest text-muted-foreground mb-2">First Name</label>
                <input type="text" defaultValue={userProfile.firstName} readOnly className="w-full bg-transparent border-b border-border py-2 focus:outline-none" />
              </div>
              <div>
                <label className="block text-[9px] uppercase tracking-widest text-muted-foreground mb-2">Last Name</label>
                <input type="text" defaultValue={userProfile.lastName} readOnly className="w-full bg-transparent border-b border-border py-2 focus:outline-none" />
              </div>
              <div>
                <label className="block text-[9px] uppercase tracking-widest text-muted-foreground mb-2">Email Address</label>
                <input type="email" defaultValue={userProfile.email} readOnly className="w-full bg-transparent border-b border-border py-2 focus:outline-none" />
              </div>
              <div>
                <label className="block text-[9px] uppercase tracking-widest text-muted-foreground mb-2">Mobile Number</label>
                <input type="tel" defaultValue={userProfile.phone} readOnly className="w-full bg-transparent border-b border-border py-2 focus:outline-none" />
              </div>
              <div>
                <label className="block text-[9px] uppercase tracking-widest text-muted-foreground mb-2">Gender</label>
                <input type="text" defaultValue={userProfile.gender} readOnly className="w-full bg-transparent border-b border-border py-2 focus:outline-none" />
              </div>
              <div>
                <label className="block text-[9px] uppercase tracking-widest text-muted-foreground mb-2">Date of Birth</label>
                <input type="date" defaultValue={userProfile.dob} readOnly className="w-full bg-transparent border-b border-border py-2 focus:outline-none" />
              </div>
            </div>
          </motion.div>
        );
      case 'orders':
        return (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="font-serif text-2xl mb-8 border-b border-border pb-4">Order History</h2>
            <div className="space-y-6">
              {ordersData.map(order => (
                <div key={order.id} className="border border-border p-6 flex flex-col md:flex-row gap-6 items-start md:items-center">
                  <div className="w-24 h-32 bg-muted flex-shrink-0">
                    <img src={order.items[0].product.images[0]} alt={order.items[0].product.name} className="w-full h-full object-cover grayscale-[0.2]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-[9px] uppercase tracking-widest text-muted-foreground mb-1">{order.id}</p>
                        <h3 className="text-sm uppercase tracking-wider font-medium">{order.items[0].product.name} {order.items.length > 1 ? `+ ${order.items.length - 1} more` : ''}</h3>
                      </div>
                      <span className={`text-[9px] uppercase tracking-widest px-2 py-1 ${order.status === 'Delivered' ? 'bg-foreground text-background' : 'border border-border'}`}>
                        {order.status}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mb-4">Placed on {order.date}</p>
                    <p className="font-serif text-lg">₹{order.total.toLocaleString()}</p>
                  </div>
                  <div className="flex flex-col gap-3 w-full md:w-auto">
                    <Link to={`/profile/orders/${order.id}`} className="px-6 py-3 bg-foreground text-background text-[10px] uppercase tracking-widest hover:bg-black transition-colors w-full text-center">
                      View Details
                    </Link>
                    <button className="px-6 py-3 border border-border text-[10px] uppercase tracking-widest hover:border-foreground transition-colors w-full text-center">
                      Reorder
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );
      case 'addresses':
        return (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex justify-between items-end mb-8 border-b border-border pb-4">
              <h2 className="font-serif text-2xl">Saved Addresses</h2>
              <button className="text-[10px] uppercase tracking-widest flex items-center gap-2 hover:text-muted-foreground transition-colors">
                <Plus className="w-3 h-3" /> Add New
              </button>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {addresses.map(addr => (
                <div key={addr.id} className="border border-border p-6 flex flex-col relative">
                  <span className="absolute top-6 right-6 text-[9px] uppercase tracking-widest text-muted-foreground border border-border px-2 py-1">{addr.type}</span>
                  <h3 className="text-sm font-medium uppercase tracking-wider mb-2">{addr.name}</h3>
                  <p className="text-sm text-muted-foreground mb-1">{addr.address}</p>
                  <p className="text-sm text-muted-foreground mb-1">{addr.city}, {addr.state} {addr.zip}</p>
                  <p className="text-sm text-muted-foreground mb-6">{addr.phone}</p>
                  <div className="mt-auto flex gap-4 border-t border-border pt-4">
                    <button className="text-[10px] uppercase tracking-widest hover:text-muted-foreground transition-colors">Edit</button>
                    <button className="text-[10px] uppercase tracking-widest hover:text-red-500 transition-colors">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );
      case 'payments':
        return (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex justify-between items-end mb-8 border-b border-border pb-4">
              <h2 className="font-serif text-2xl">Payment Methods</h2>
              <button className="text-[10px] uppercase tracking-widest flex items-center gap-2 hover:text-muted-foreground transition-colors">
                <Plus className="w-3 h-3" /> Add Method
              </button>
            </div>
            <div className="space-y-4">
              {paymentMethods.map(method => (
                <div key={method.id} className="border border-border p-6 flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-8 bg-muted flex items-center justify-center text-[9px] uppercase font-medium">{method.type}</div>
                    <div>
                      <p className="text-sm uppercase tracking-wider">•••• •••• •••• {method.last4}</p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Expires {method.expiry}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    {method.isDefault && <span className="text-[9px] uppercase tracking-widest text-muted-foreground">Default</span>}
                    <button className="text-[10px] uppercase tracking-widest hover:text-red-500 transition-colors">Remove</button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );
      case 'wishlist':
        return (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="font-serif text-2xl mb-8 border-b border-border pb-4">My Wishlist</h2>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
              {productsData.slice(0, 3).map((item) => (
                <div key={item.id} className="group cursor-pointer">
                  <div className="aspect-[3/4] overflow-hidden bg-muted mb-4 relative">
                    <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out grayscale-[0.2]" />
                    <button className="absolute top-3 right-3 p-2 bg-background rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <h4 className="text-[11px] uppercase tracking-widest mb-1 truncate">{item.name}</h4>
                  <p className="text-xs text-muted-foreground font-serif mb-3">{item.price}</p>
                  <button className="w-full py-3 border border-border text-[10px] uppercase tracking-widest hover:border-foreground transition-colors">
                    Move to Bag
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        );

      case 'recently-viewed':
        return (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="font-serif text-2xl mb-8 border-b border-border pb-4">Recently Viewed</h2>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
              {productsData.slice(2, 6).map((item) => (
                <div key={item.id} className="group cursor-pointer">
                  <div className="aspect-[3/4] overflow-hidden bg-muted mb-4 relative">
                    <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out grayscale-[0.2]" />
                  </div>
                  <h4 className="text-[11px] uppercase tracking-widest mb-1 truncate">{item.name}</h4>
                  <p className="text-xs text-muted-foreground font-serif">{item.price}</p>
                </div>
              ))}
            </div>
          </motion.div>
        );
      case 'notifications':
        return (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="font-serif text-2xl mb-8 border-b border-border pb-4">Notifications</h2>
            <div className="space-y-0">
              {notifications.map(notif => (
                <div key={notif.id} className="border-b border-border py-6 last:border-0 group cursor-pointer">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-sm font-medium uppercase tracking-wider group-hover:opacity-70 transition-opacity">{notif.title}</h3>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest">{notif.date}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{notif.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        );
      default:
        return (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="font-serif text-2xl mb-8 border-b border-border pb-4">Feature in Progress</h2>
            <p className="text-muted-foreground">This section is currently being refined for the final editorial experience.</p>
          </motion.div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      
      {/* Header Profile Summary */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 mb-16">
        <div className="flex flex-col md:flex-row items-center md:items-end gap-8 md:gap-12 pb-12 border-b border-border">
          <div className="w-32 h-32 rounded-full overflow-hidden flex-shrink-0">
            <img src={userProfile.avatar} alt={userProfile.firstName} className="w-full h-full object-cover grayscale" />
          </div>
          <div className="text-center md:text-left">
            <h1 className="font-serif text-4xl lg:text-5xl mb-2">{userProfile.firstName} {userProfile.lastName}</h1>
            <p className="text-sm text-muted-foreground mb-4">{userProfile.email}</p>
            <p className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground">AURA Member Since {userProfile.memberSince}</p>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Left Sidebar */}
          <div className="w-full lg:w-64 flex-shrink-0">
            <nav className="flex flex-col gap-1">
              {TABS.map(tab => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-4 w-full py-4 px-4 text-left transition-colors ${
                      isActive ? 'bg-foreground text-background' : 'hover:bg-muted/50'
                    }`}
                  >
                    <Icon className="w-4 h-4" strokeWidth={1.5} />
                    <span className="text-[11px] uppercase tracking-widest">{tab.label}</span>
                    <ChevronRight className={`w-3 h-3 ml-auto opacity-50 ${isActive ? 'block' : 'hidden'}`} />
                  </button>
                );
              })}
              <button
                onClick={() => setIsLogoutModalOpen(true)}
                className="flex items-center gap-4 w-full py-4 px-4 text-left hover:bg-muted/50 transition-colors text-red-900 mt-4 border-t border-border"
              >
                <LogOut className="w-4 h-4" strokeWidth={1.5} />
                <span className="text-[11px] uppercase tracking-widest">Logout</span>
              </button>
            </nav>
          </div>

          {/* Right Main Content */}
          <div className="flex-1 w-full min-h-[600px]">
            <AnimatePresence mode="wait">
              {renderContent()}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Logout Modal */}
      <AnimatePresence>
        {isLogoutModalOpen && (
          <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsLogoutModalOpen(false)}
              className="absolute inset-0 bg-background/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="relative w-full max-w-md bg-background border border-border p-8 md:p-12 text-center"
            >
              <h2 className="font-serif text-3xl mb-4">Sign Out</h2>
              <p className="text-sm text-muted-foreground mb-8">Are you sure you want to sign out of your AURA account?</p>
              <div className="flex flex-col gap-3">
                <button onClick={handleLogout} className="w-full py-4 bg-foreground text-background text-[11px] uppercase tracking-widest hover:bg-black transition-colors">
                  Sign Out
                </button>
                <button onClick={() => setIsLogoutModalOpen(false)} className="w-full py-4 border border-border text-[11px] uppercase tracking-widest hover:border-foreground transition-colors">
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
