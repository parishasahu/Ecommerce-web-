import { motion, AnimatePresence } from 'motion/react';
import { Search as SearchIcon, ArrowRight, Heart, ChevronDown, Filter, X, Plus, Minus, Check } from 'lucide-react';
import { useSearchParams, useNavigate, useLocation, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { productsData } from '../data/products';

// --- DUMMY DATA ---
const trendingSearches = ['Cashmere Sweaters', 'Silk Evening Gowns', 'Leather Totes', 'Tailored Blazers'];
const popularCategories = ['Coats & Jackets', 'Knitwear', 'Dresses', 'Accessories', 'Shoes'];

// --- BASE FILTER CONSTANTS ---
const BASE_FILTER_DATA = [
  { id: 'category', title: 'Category', options: ['Dresses', 'Tops', 'Shirts', 'T-Shirts', 'Knitwear', 'Sweaters', 'Jackets', 'Coats', 'Trousers', 'Jeans', 'Skirts', 'Accessories', 'Bags', 'Footwear'] },
  { id: 'occasion', title: 'Occasion', options: ['Casual', 'Formal', 'Workwear', 'Evening Wear', 'Party', 'Vacation', 'Wedding Guest', 'Luxury Essentials'] },
  { id: 'size', title: 'Size', options: ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'] },
  { id: 'price', title: 'Price Range', options: ['Under ₹2,000', '₹2,000–₹5,000', '₹5,000–₹10,000', '₹10,000–₹25,000', '₹25,000–₹50,000', 'Above ₹50,000'] },
  { id: 'material', title: 'Material', options: ['Cotton', 'Linen', 'Wool', 'Cashmere', 'Silk', 'Satin', 'Leather', 'Denim', 'Knit', 'Suede'] },
  { id: 'brand', title: 'Brand', options: ['AURA', 'COS', 'Toteme', 'The Row', 'Zara Atelier', 'Massimo Dutti', 'Saint Laurent', 'Jacquemus'] },
  { id: 'collection', title: 'Collection', options: ['New Arrivals', 'Best Sellers', 'Limited Edition', 'Seasonal Edit', "Editor's Picks"] },
  { id: 'fit', title: 'Fit', options: ['Slim Fit', 'Regular Fit', 'Relaxed Fit', 'Oversized'] },
  { id: 'availability', title: 'Availability', options: ['In Stock', 'Ready to Ship', 'Low Stock'] }
];

const BEAUTY_EXTRA_FILTERS = [
  { id: 'skinType', title: 'Skin Type', options: ['Dry', 'Oily', 'Combination', 'Sensitive', 'Normal'] },
  { id: 'concern', title: 'Concern', options: ['Anti-Aging', 'Hydration', 'Brightening', 'Acne', 'Redness'] },
  { id: 'ingredients', title: 'Ingredients', options: ['Vitamin C', 'Hyaluronic Acid', 'Retinol', 'Niacinamide', 'Peptides'] }
];

const COLOR_OPTIONS = [
  { name: 'Black', hex: '#111111' }, { name: 'White', hex: '#FFFFFF' }, { name: 'Ivory', hex: '#FFFFF0' },
  { name: 'Beige', hex: '#F5F5DC' }, { name: 'Cream', hex: '#FFFDD0' }, { name: 'Camel', hex: '#C19A6B' },
  { name: 'Brown', hex: '#964B00' }, { name: 'Chocolate', hex: '#7B3F00' }, { name: 'Grey', hex: '#808080' },
  { name: 'Charcoal', hex: '#36454F' }, { name: 'Navy', hex: '#000080' }, { name: 'Blue', hex: '#0000FF' },
  { name: 'Sky Blue', hex: '#87CEEB' }, { name: 'Green', hex: '#008000' }, { name: 'Olive', hex: '#808000' },
  { name: 'Sage', hex: '#9DC183' }, { name: 'Pink', hex: '#FFC0CB' }, { name: 'Dusty Rose', hex: '#DCAE96' },
  { name: 'Burgundy', hex: '#800020' }, { name: 'Red', hex: '#FF0000' }, { name: 'Lavender', hex: '#E6E6FA' },
  { name: 'Purple', hex: '#800080' }, { name: 'Yellow', hex: '#FFFF00' }, { name: 'Gold', hex: '#FFD700' },
  { name: 'Silver', hex: '#C0C0C0' }
];

const SORT_OPTIONS = ['Recommended', 'New Arrivals', 'Price: Low to High', 'Price: High to Low', 'Most Popular', 'Highest Rated'];

export function Search() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  
  const query = searchParams.get('q');
  const activeCategoryParam = searchParams.get('category');
  
  // Route Intelligence
  const isDepartment = ['/women', '/men', '/kids', '/beauty'].includes(location.pathname);
  const departmentName = isDepartment ? location.pathname.replace('/', '').toUpperCase() : '';
  const isBeauty = location.pathname === '/beauty';
  
  const [inputValue, setInputValue] = useState(query || '');

  // --- FILTER STATE ---
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    category: true, price: true, color: true // Default open sections
  });
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({});
  
  // Initialize specific category filter if navigating from Mega Menu
  useEffect(() => {
    window.scrollTo(0, 0);
    if (activeCategoryParam) {
      // Capitalize first letter of each word for the UI mapping
      const formattedCat = activeCategoryParam.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
      setSelectedFilters(prev => ({
        ...prev,
        category: [formattedCat]
      }));
    } else {
      setSelectedFilters({});
    }
  }, [location.pathname, activeCategoryParam]);

  // --- SORT STATE ---
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState(SORT_OPTIONS[0]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      navigate(`/search?q=${encodeURIComponent(inputValue.trim())}`);
    }
  };

  const toggleSection = (id: string) => {
    setExpandedSections(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleFilter = (categoryId: string, value: string) => {
    setSelectedFilters(prev => {
      const current = prev[categoryId] || [];
      if (current.includes(value)) {
        return { ...prev, [categoryId]: current.filter(v => v !== value) };
      }
      return { ...prev, [categoryId]: [...current, value] };
    });
  };

  const removeFilter = (categoryId: string, value: string) => {
    setSelectedFilters(prev => ({
      ...prev,
      [categoryId]: (prev[categoryId] || []).filter(v => v !== value)
    }));
  };

  const clearAllFilters = () => {
    setSelectedFilters({});
  };

  // Get flat array of all selected filters for the chips UI
  const activeChips = Object.entries(selectedFilters).flatMap(([categoryId, values]) => 
    values.map(val => ({ categoryId, value: val }))
  );

  // Dynamic Filtering Logic
  let filteredProducts = productsData;
  if (query) {
    filteredProducts = filteredProducts.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase()));
  } else if (activeCategoryParam) {
    // Basic mock filtering: just return a subset to simulate a real DB response
    // In reality, this would filter by the category parameter
    filteredProducts = productsData.slice(0, 3); // Simulate different length results
  }

  const FILTER_DATA = isBeauty ? [...BASE_FILTER_DATA, ...BEAUTY_EXTRA_FILTERS] : BASE_FILTER_DATA;
  
  // Decide whether to show the search screen or the PLP grid
  const showInitialState = !isDepartment && !query;

  // Header Typography
  let pageTitle = '';
  if (isDepartment && activeCategoryParam) {
    pageTitle = activeCategoryParam.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  } else if (isDepartment) {
    pageTitle = departmentName;
  } else if (query) {
    pageTitle = `"${query}"`;
  }

  const itemSuffix = isBeauty ? 'Products' : 'Pieces';

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      {showInitialState ? (
        // --- INITIAL SEARCH STATE ---
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-[1200px] mx-auto px-6 lg:px-12"
        >
          <motion.form 
            onSubmit={handleSearchSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative mb-20"
          >
            <SearchIcon className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 text-muted-foreground" strokeWidth={1} />
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="What are you looking for?" 
              autoFocus
              className="w-full bg-transparent border-b border-border pl-16 pr-4 py-8 text-4xl md:text-5xl font-serif focus:outline-none focus:border-foreground placeholder:text-muted-foreground transition-colors"
            />
          </motion.form>

          <div className="grid md:grid-cols-12 gap-16">
            <div className="md:col-span-4">
              <div className="mb-12">
                <h3 className="text-[10px] uppercase tracking-[0.2em] font-medium text-muted-foreground mb-6">Trending Searches</h3>
                <ul className="space-y-4">
                  {trendingSearches.map((term, i) => (
                    <li key={i}>
                      <button 
                        onClick={() => navigate(`/search?q=${encodeURIComponent(term)}`)}
                        className="text-sm hover:text-muted-foreground transition-colors flex items-center group"
                      >
                        <ArrowRight className="w-3 h-3 mr-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                        {term}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-[10px] uppercase tracking-[0.2em] font-medium text-muted-foreground mb-6">Popular Categories</h3>
                <div className="flex flex-wrap gap-2">
                  {popularCategories.map((cat, i) => (
                    <button 
                      key={i} 
                      onClick={() => navigate(`/search?q=${encodeURIComponent(cat)}`)}
                      className="px-4 py-2 border border-border text-[10px] uppercase tracking-widest hover:border-foreground hover:bg-foreground hover:text-background transition-colors"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="md:col-span-8">
              <h3 className="text-[10px] uppercase tracking-[0.2em] font-medium text-muted-foreground mb-6">Recently Viewed</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {productsData.slice(0, 4).map((item) => (
                  <Link to={`/product/${item.id}`} key={item.id} className="group cursor-pointer block">
                    <div className="aspect-[3/4] overflow-hidden bg-muted mb-4">
                      <img 
                        src={item.images[0]} 
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out grayscale-[0.2]"
                      />
                    </div>
                    <h4 className="text-[11px] uppercase tracking-widest mb-1 truncate">{item.name}</h4>
                    <p className="text-xs text-muted-foreground font-serif">{item.price}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      ) : (
        // --- UNIVERSAL COLLECTION PLP STATE ---
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12"
        >
          {/* Top Bar */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 border-b border-border pb-6">
            <div>
              {/* Breadcrumbs */}
              {isDepartment ? (
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-4">
                  <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
                  <span>/</span>
                  <Link to={`/${departmentName.toLowerCase()}`} className="hover:text-foreground transition-colors">{departmentName}</Link>
                  {activeCategoryParam && (
                    <>
                      <span>/</span>
                      <span className="text-foreground">{pageTitle}</span>
                    </>
                  )}
                </div>
              ) : (
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">Search Results</p>
              )}
              
              <h1 className="font-serif text-3xl md:text-5xl">{pageTitle}</h1>
            </div>
            
            <div className="flex items-center gap-6 mt-6 md:mt-0 w-full md:w-auto justify-between md:justify-end">
              <span className="text-[11px] uppercase tracking-widest text-muted-foreground">
                {filteredProducts.length} {itemSuffix}
              </span>
              
              {/* Custom Sort Dropdown */}
              <div className="relative">
                <button 
                  onClick={() => setIsSortOpen(!isSortOpen)}
                  className="flex items-center gap-2 cursor-pointer group py-2"
                >
                  <span className="text-[11px] uppercase tracking-widest font-medium">Sort By: {selectedSort}</span>
                  <ChevronDown className={`w-4 h-4 opacity-70 transition-transform ${isSortOpen ? 'rotate-180' : 'group-hover:translate-y-0.5'}`} />
                </button>

                <AnimatePresence>
                  {isSortOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 top-full mt-2 w-48 bg-background border border-border shadow-2xl z-50 py-2"
                    >
                      {SORT_OPTIONS.map(opt => (
                        <button 
                          key={opt}
                          onClick={() => { setSelectedSort(opt); setIsSortOpen(false); }}
                          className={`w-full text-left px-4 py-2 text-[10px] uppercase tracking-widest transition-colors hover:bg-muted ${selectedSort === opt ? 'font-medium' : 'text-muted-foreground'}`}
                        >
                          {opt}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-12 items-start">
            
            {/* Left Sidebar (Filters) */}
            <div className="w-full lg:w-64 flex-shrink-0 lg:sticky lg:top-32 hidden md:block max-h-[calc(100vh-120px)] overflow-y-auto pr-4 custom-scrollbar">
              <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  <span className="text-[11px] uppercase tracking-widest font-medium">Filters</span>
                </div>
                {activeChips.length > 0 && (
                  <button 
                    onClick={clearAllFilters}
                    className="text-[9px] uppercase tracking-widest text-muted-foreground hover:text-foreground underline transition-colors"
                  >
                    Clear All
                  </button>
                )}
              </div>
              
              <div className="space-y-2">
                {FILTER_DATA.map(section => (
                  <div key={section.id} className="border-b border-border last:border-0 pb-4">
                    <button 
                      onClick={() => toggleSection(section.id)}
                      className="w-full py-4 flex justify-between items-center text-[10px] uppercase tracking-[0.2em] font-medium group"
                    >
                      {section.title}
                      {expandedSections[section.id] ? <Minus className="w-3 h-3" /> : <Plus className="w-3 h-3 opacity-50 group-hover:opacity-100" />}
                    </button>
                    
                    <AnimatePresence>
                      {expandedSections[section.id] && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-3 pb-6 pt-2">
                            {section.options.map(opt => {
                              const isChecked = (selectedFilters[section.id] || []).includes(opt);
                              return (
                                <label key={opt} className="flex items-center gap-3 cursor-pointer group">
                                  <div className={`w-4 h-4 border transition-colors flex items-center justify-center ${isChecked ? 'bg-foreground border-foreground text-background' : 'border-border group-hover:border-foreground'}`}>
                                    {isChecked && <Check className="w-3 h-3" strokeWidth={3} />}
                                  </div>
                                  <span className={`text-sm transition-opacity ${isChecked ? 'font-medium' : 'text-muted-foreground group-hover:text-foreground'}`}>{opt}</span>
                                </label>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}

                {/* Color Filter (Special UI) */}
                <div className="border-b border-border pb-4">
                  <button 
                    onClick={() => toggleSection('color')}
                    className="w-full py-4 flex justify-between items-center text-[10px] uppercase tracking-[0.2em] font-medium group"
                  >
                    Color
                    {expandedSections['color'] ? <Minus className="w-3 h-3" /> : <Plus className="w-3 h-3 opacity-50 group-hover:opacity-100" />}
                  </button>
                  <AnimatePresence>
                    {expandedSections['color'] && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pt-2 grid grid-cols-5 gap-y-4 gap-x-2">
                          {COLOR_OPTIONS.map(color => {
                            const isChecked = (selectedFilters['color'] || []).includes(color.name);
                            return (
                              <button 
                                key={color.name}
                                onClick={() => toggleFilter('color', color.name)}
                                title={color.name}
                                className={`flex flex-col items-center gap-1 group`}
                              >
                                <span 
                                  className={`w-6 h-6 rounded-full border border-border shadow-sm group-hover:scale-110 transition-transform flex items-center justify-center ${isChecked ? 'ring-1 ring-foreground ring-offset-2 ring-offset-background' : ''}`}
                                  style={{ backgroundColor: color.hex }}
                                >
                                  {isChecked && <Check className={`w-3 h-3 ${['White', 'Ivory', 'Cream', 'Beige', 'Yellow'].includes(color.name) ? 'text-black' : 'text-white'}`} strokeWidth={3} />}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </div>
            </div>

            {/* Right Main Content (Grid & Chips) */}
            <div className="flex-1 w-full">
              
              {/* Active Filter Chips */}
              {activeChips.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 mb-8">
                  {activeChips.map((chip, idx) => (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      key={`${chip.categoryId}-${chip.value}`}
                      className="px-3 py-1.5 border border-border flex items-center gap-2 bg-muted/30"
                    >
                      <span className="text-[10px] uppercase tracking-widest">{chip.value}</span>
                      <button onClick={() => removeFilter(chip.categoryId, chip.value)} className="hover:text-muted-foreground transition-colors">
                        <X className="w-3 h-3" />
                      </button>
                    </motion.div>
                  ))}
                  <button 
                    onClick={clearAllFilters}
                    className="text-[10px] uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors ml-2"
                  >
                    Clear All
                  </button>
                </div>
              )}

              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-12">
                  {filteredProducts.map((item, idx) => (
                    <motion.div 
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="group cursor-pointer flex flex-col"
                    >
                      <div className="relative aspect-[3/4] overflow-hidden bg-muted mb-4 block">
                        <Link to={`/product/${item.id}`} className="absolute inset-0 z-0">
                          <img 
                            src={item.images[0]} 
                            alt={item.name}
                            className="w-full h-full object-cover grayscale-[0.1] group-hover:scale-105 transition-transform duration-1000 ease-out"
                          />
                        </Link>
                        
                        {/* Hover Overlay Buttons */}
                        <button className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-background/80 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background text-foreground">
                          <Heart className="w-4 h-4" />
                        </button>

                        <div className="absolute bottom-0 left-0 w-full p-4 z-10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                          <Link to={`/product/${item.id}`} className="w-full py-3 bg-background/90 backdrop-blur-md text-[10px] uppercase tracking-widest font-medium hover:bg-foreground hover:text-background transition-colors shadow-sm flex items-center justify-center">
                            Quick View
                          </Link>
                        </div>
                      </div>

                      <Link to={`/product/${item.id}`} className="flex flex-col flex-1">
                        <p className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground mb-1">{item.category}</p>
                        <h3 className="text-[11px] uppercase tracking-widest font-medium mb-1 line-clamp-1">{item.name}</h3>
                        <p className="font-serif text-sm mt-auto pt-2">{item.price}</p>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              ) : (
                // --- EMPTY STATE ---
                <div className="flex flex-col items-center justify-center py-32 text-center">
                  <SearchIcon className="w-12 h-12 text-muted-foreground/30 mb-6" strokeWidth={1} />
                  <h2 className="font-serif text-3xl mb-4">No pieces found</h2>
                  <p className="text-muted-foreground mb-8 max-w-md">
                    We couldn't find anything matching your filters or category selection. Try adjusting your selections or exploring our new arrivals.
                  </p>
                  <div className="flex gap-4">
                    <button 
                      onClick={clearAllFilters}
                      className="px-8 py-4 bg-foreground text-background text-[11px] uppercase tracking-widest hover:bg-black transition-colors"
                    >
                      Clear Filters
                    </button>
                    <button 
                      onClick={() => navigate('/')}
                      className="px-8 py-4 border border-border text-[11px] uppercase tracking-widest hover:border-foreground transition-colors"
                    >
                      Go Home
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
