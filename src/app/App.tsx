import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { AIPopupChat } from './components/AIPopupChat';
import { FloatingAITrigger } from './components/FloatingAITrigger';

// Pages
import { Home } from './pages/Home';
import { Search } from './pages/Search';
import { Wishlist } from './pages/Wishlist';
import { Cart } from './pages/Cart';
import { Product } from './pages/Product';
import { Profile } from './pages/Profile';
import { Checkout } from './pages/Checkout';
import { OrderSuccess } from './pages/OrderSuccess';
import { OrderDetails } from './pages/OrderDetails';

export default function App() {
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background">
      <Navigation onOpenAIChat={() => setIsAIChatOpen(true)} />
      
      <main>
        <Routes>
          <Route path="/" element={<Home onOpenAIChat={() => setIsAIChatOpen(true)} />} />
          <Route path="/search" element={<Search />} />
          <Route path="/women" element={<Search />} />
          <Route path="/men" element={<Search />} />
          <Route path="/kids" element={<Search />} />
          <Route path="/beauty" element={<Search />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/profile/orders/:orderId" element={<OrderDetails />} />
        </Routes>
      </main>

      {/* Hide footer on search page for cleaner overlay feel, or keep it. Let's keep it. */}
      {location.pathname !== '/search' && <Footer />}
      
      <AIPopupChat isOpen={isAIChatOpen} onClose={() => setIsAIChatOpen(false)} />
      <FloatingAITrigger onClick={() => setIsAIChatOpen(true)} />
    </div>
  );
}