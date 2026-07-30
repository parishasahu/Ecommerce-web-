import { useState, useEffect, useRef } from 'react';
import { Search as SearchIcon, ShoppingBag, Heart, Menu, X, User, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const MEGA_MENUS = {
  WOMEN: {
    columns: [
      {
        title: 'NEW ARRIVALS',
        links: ['Latest Arrivals', 'Trending Pieces', 'Seasonal Edit']
      },
      {
        title: 'CLOTHING',
        links: ['Dresses', 'Tops', 'Shirts', 'Knitwear', 'Coats', 'Jackets', 'Trousers', 'Skirts']
      },
      {
        title: 'OCCASIONS',
        links: ['Evening Wear', 'Workwear', 'Resort', 'Casual', 'Party']
      },
      {
        title: 'ACCESSORIES',
        links: ['Bags', 'Jewelry', 'Scarves', 'Belts', 'Sunglasses']
      }
    ],
    featured: {
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920&auto=format&fit=crop',
      title: 'Autumn Collection'
    }
  },
  MEN: {
    columns: [
      {
        title: 'NEW ARRIVALS',
        links: ['Latest Arrivals', 'Best Sellers']
      },
      {
        title: 'CLOTHING',
        links: ['Shirts', 'Polos', 'T-Shirts', 'Knitwear', 'Blazers', 'Jackets', 'Coats', 'Trousers']
      },
      {
        title: 'OCCASIONS',
        links: ['Formal', 'Business', 'Casual', 'Evening']
      },
      {
        title: 'ACCESSORIES',
        links: ['Shoes', 'Watches', 'Belts', 'Bags']
      }
    ],
    featured: {
      image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1920&auto=format&fit=crop',
      title: 'Menswear Edit'
    }
  },
  KIDS: {
    columns: [
      {
        title: 'CATEGORIES',
        links: ['Boys', 'Girls', 'Baby']
      },
      {
        title: 'CLOTHING',
        links: ['Tops', 'Dresses', 'Jackets', 'Knitwear']
      },
      {
        title: 'ACCESSORIES',
        links: ['Shoes', 'Toys', 'School Essentials']
      }
    ],
    featured: {
      image: 'https://images.unsplash.com/photo-1519241047957-be31d7379a5d?q=80&w=1920&auto=format&fit=crop',
      title: 'Little Luxury'
    }
  },
  BEAUTY: {
    columns: [
      {
        title: 'SKINCARE',
        links: ['Cleansers', 'Serums', 'Moisturizers']
      },
      {
        title: 'MAKEUP',
        links: ['Face', 'Eyes', 'Lips']
      },
      {
        title: 'FRAGRANCE',
        links: ['Perfume', 'Candles', 'Home Fragrance']
      },
      {
        title: 'HAIRCARE',
        links: ['Shampoo', 'Conditioner', 'Treatments']
      }
    ],
    featured: {
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=1920&auto=format&fit=crop',
      title: 'Beauty Essentials'
    }
  }
};

const CATEGORIES = ['WOMEN', 'MEN', 'KIDS', 'BEAUTY'];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Mega Menu State
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  // Mobile Accordion State
  const [mobileExpandedCat, setMobileExpandedCat] = useState<string | null>(null);

  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseEnter = (category: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMegaMenu(category);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setActiveMegaMenu(null);
    }, 150); // 150ms debounce
  };

  const closeMenu = () => {
    setActiveMegaMenu(null);
    setIsMobileMenuOpen(false);
  };

  const handleMobileCategoryClick = (cat: string) => {
    setMobileExpandedCat(prev => prev === cat ? null : cat);
  };

  // Determine navbar styling based on scroll and route
  // If a mega menu is open, force the navbar into the "scrolled" (solid) state so it matches the dropdown.
  const isSolidNav = !isHome || isScrolled || activeMegaMenu !== null;
  const navBg = isSolidNav ? 'bg-background/95 backdrop-blur-md border-b border-border text-foreground' : 'bg-transparent text-background';

  return (
    <>
      <nav 
        className={`fixed w-full z-[1000] transition-all duration-500 ease-in-out ${navBg}`}
        onMouseLeave={handleMouseLeave}
      >
        <div className="max-w-[1600px] mx-auto px-4 md:px-8">
          <div className="flex justify-between items-center h-20 md:h-24">
            
            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center flex-1">
              <button 
                onClick={() => setIsMobileMenuOpen(true)}
                className="hover:opacity-70 transition-opacity"
              >
                <Menu className="w-5 h-5 font-light" strokeWidth={1.5} />
              </button>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-12 flex-1 text-[11px] uppercase tracking-widest font-medium">
              {CATEGORIES.map((category) => (
                <div 
                  key={category}
                  onMouseEnter={() => handleMouseEnter(category)}
                  className="h-24 flex items-center cursor-pointer hover:opacity-70 transition-opacity"
                >
                  <span className="pb-1 border-b border-transparent">{category}</span>
                </div>
              ))}
            </div>

            {/* Logo */}
            <div className="flex-1 text-center md:flex-none">
              <Link 
                to="/" 
                className="font-serif text-3xl md:text-4xl tracking-tight block"
                onClick={closeMenu}
              >
                AURA
              </Link>
            </div>

            {/* Right Icons */}
            <div className="flex items-center justify-end space-x-6 md:space-x-8 flex-1">
              <Link to="/search" className="hover:opacity-70 transition-opacity">
                <SearchIcon className="w-5 h-5 font-light" strokeWidth={1.5} />
              </Link>
              
              <Link to="/wishlist" className="hover:opacity-70 transition-opacity hidden md:block">
                <Heart className="w-5 h-5 font-light" strokeWidth={1.5} />
              </Link>

              <Link to="/profile" className="hover:opacity-70 transition-opacity hidden md:block">
                <User className="w-5 h-5 font-light" strokeWidth={1.5} />
              </Link>

              <Link to="/cart" className="relative hover:opacity-70 transition-opacity">
                <ShoppingBag className="w-5 h-5 font-light" strokeWidth={1.5} />
                <span className="absolute -top-1 -right-2 bg-red-600 text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full">
                  2
                </span>
              </Link>
            </div>

          </div>
        </div>

        {/* --- DESKTOP MEGA MENU --- */}
        <AnimatePresence>
          {activeMegaMenu && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="absolute top-full left-0 w-full bg-[#F7F5F2] border-b border-border shadow-2xl hidden md:block overflow-hidden"
              onMouseEnter={() => handleMouseEnter(activeMegaMenu)}
            >
              <div className="max-w-[1600px] mx-auto px-8 py-16 flex">
                
                {/* Columns */}
                <div className="flex-1 grid grid-cols-4 gap-12 pr-16 border-r border-border/50">
                  {MEGA_MENUS[activeMegaMenu as keyof typeof MEGA_MENUS].columns.map((col, idx) => (
                    <div key={idx}>
                      <h3 className="font-serif text-xl mb-6">{col.title}</h3>
                      <ul className="space-y-4">
                        {col.links.map(link => {
                          // e.g. /women?category=dresses
                          const targetUrl = `/${activeMegaMenu.toLowerCase()}?category=${encodeURIComponent(link.toLowerCase())}`;
                          return (
                            <li key={link}>
                              <Link 
                                to={targetUrl}
                                onClick={closeMenu}
                                className="text-[11px] uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
                              >
                                {link}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Featured Editorial */}
                <div className="w-[400px] flex-shrink-0 pl-16 flex flex-col justify-end relative group cursor-pointer" onClick={() => navigate(`/${activeMegaMenu.toLowerCase()}`)}>
                  <div className="absolute inset-0 pl-16">
                    <img 
                      src={MEGA_MENUS[activeMegaMenu as keyof typeof MEGA_MENUS].featured.image} 
                      alt={MEGA_MENUS[activeMegaMenu as keyof typeof MEGA_MENUS].featured.title}
                      className="w-full h-[400px] object-cover grayscale-[0.2] group-hover:scale-[1.02] transition-transform duration-1000"
                    />
                  </div>
                  <div className="relative z-10 p-8 flex flex-col justify-end h-[400px] bg-gradient-to-t from-black/60 to-transparent">
                    <h3 className="font-serif text-3xl text-white mb-4">{MEGA_MENUS[activeMegaMenu as keyof typeof MEGA_MENUS].featured.title}</h3>
                    <button className="self-start px-6 py-3 bg-white text-black text-[10px] uppercase tracking-widest hover:bg-black hover:text-white transition-colors">
                      Shop Now
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* --- MOBILE ACCORDION MENU --- */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-[2000] md:hidden">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: "tween", duration: 0.3 }}
              className="absolute top-0 left-0 bottom-0 w-[85%] max-w-sm bg-background border-r border-border flex flex-col overflow-y-auto"
            >
              <div className="p-6 border-b border-border flex justify-between items-center sticky top-0 bg-background z-10">
                <span className="font-serif text-2xl">AURA</span>
                <button onClick={closeMenu} className="p-2 -mr-2">
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>
              
              <div className="flex-1 py-4">
                {CATEGORIES.map((cat) => {
                  const isExpanded = mobileExpandedCat === cat;
                  return (
                    <div key={cat} className="border-b border-border last:border-0">
                      <button 
                        onClick={() => handleMobileCategoryClick(cat)}
                        className="w-full px-6 py-5 flex justify-between items-center text-[11px] uppercase tracking-widest font-medium"
                      >
                        {cat}
                        <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div 
                            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden bg-muted/20"
                          >
                            <div className="px-6 py-4 space-y-8">
                              {MEGA_MENUS[cat as keyof typeof MEGA_MENUS].columns.map((col, idx) => (
                                <div key={idx}>
                                  <h4 className="font-serif text-lg mb-4 text-foreground/80">{col.title}</h4>
                                  <ul className="space-y-4 pl-2">
                                    {col.links.map(link => {
                                      const targetUrl = `/${cat.toLowerCase()}?category=${encodeURIComponent(link.toLowerCase())}`;
                                      return (
                                        <li key={link}>
                                          <Link 
                                            to={targetUrl}
                                            onClick={closeMenu}
                                            className="text-[10px] uppercase tracking-widest text-muted-foreground hover:text-foreground"
                                          >
                                            {link}
                                          </Link>
                                        </li>
                                      );
                                    })}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                })}
              </div>

              <div className="p-6 border-t border-border bg-muted/20">
                <Link to="/profile" onClick={closeMenu} className="flex items-center gap-4 text-[11px] uppercase tracking-widest py-3">
                  <User className="w-4 h-4" /> My Account
                </Link>
                <Link to="/wishlist" onClick={closeMenu} className="flex items-center gap-4 text-[11px] uppercase tracking-widest py-3">
                  <Heart className="w-4 h-4" /> Wishlist
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
