import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Heart, Star, Plus, Minus, ArrowRight, ArrowLeft } from 'lucide-react';
import { getProductById, productsData } from '../data/products';
import { SizeGuideModal } from '../components/SizeGuideModal';

export function Product() {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || '1'); // Fallback for safety
  
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>('materials');

  // Reset state when product changes
  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveImage(0);
    setSelectedSize('');
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <h1 className="font-serif text-3xl">Product not found.</h1>
      </div>
    );
  }

  const relatedProducts = productsData.filter(p => p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      
      {/* Breadcrumbs */}
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 mb-8">
        <div className="flex items-center text-[10px] uppercase tracking-widest text-muted-foreground gap-2">
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to={`/search?q=${product.category}`} className="hover:text-foreground transition-colors">{product.category}</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground">{product.name}</span>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-32">
          
          {/* Left Column: Gallery */}
          <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-6">
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-20 md:w-24 aspect-[3/4] flex-shrink-0 border transition-all ${
                    activeImage === idx ? 'border-foreground' : 'border-transparent opacity-50 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover grayscale-[0.1]" />
                </button>
              ))}
            </div>

            {/* Main Image */}
            <div className="flex-1 aspect-[3/4] md:aspect-auto md:min-h-[800px] bg-muted relative overflow-hidden group cursor-crosshair">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  src={product.images[activeImage]}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover grayscale-[0.1] group-hover:scale-110 transition-transform duration-[1.5s] ease-out"
                />
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Product Info */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="sticky top-32">
              
              {/* Header */}
              <div className="mb-8">
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-4">{product.brand}</p>
                <h1 className="font-serif text-3xl lg:text-4xl mb-4">{product.name}</h1>
                <p className="font-serif text-2xl text-muted-foreground">{product.price}</p>
              </div>

              {/* Color */}
              <div className="mb-8">
                <p className="text-[11px] uppercase tracking-widest font-medium mb-3">Color: <span className="text-muted-foreground ml-2">{product.color}</span></p>
              </div>

              {/* Size Selector */}
              <div className="mb-10">
                <div className="flex justify-between items-center mb-4">
                  <p className="text-[11px] uppercase tracking-widest font-medium">Select Size</p>
                  <button 
                    onClick={() => setIsSizeGuideOpen(true)}
                    className="text-[10px] uppercase tracking-widest text-muted-foreground border-b border-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
                  >
                    View Size Guide
                  </button>
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-4 border text-[11px] uppercase tracking-widest transition-all ${
                        selectedSize === size 
                          ? 'border-foreground bg-foreground text-background' 
                          : 'border-border hover:border-foreground'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-4 mb-12">
                <button className="w-full py-5 bg-foreground text-background text-[11px] uppercase tracking-widest hover:bg-black transition-colors flex items-center justify-center gap-3">
                  Add to Bag
                </button>
                <div className="flex gap-4">
                  <button className="flex-1 py-5 border border-border text-foreground text-[11px] uppercase tracking-widest hover:border-foreground hover:bg-muted/30 transition-colors">
                    Buy Now
                  </button>
                  <button className="w-16 flex-shrink-0 flex items-center justify-center border border-border hover:border-foreground transition-colors group">
                    <Heart className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                  </button>
                </div>
              </div>

              {/* Description */}
              <div className="mb-10">
                <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
              </div>

              {/* Accordions */}
              <div className="border-t border-border">
                {Object.entries(product.details).map(([key, value]) => (
                  <div key={key} className="border-b border-border">
                    <button 
                      onClick={() => setExpandedSection(expandedSection === key ? null : key)}
                      className="w-full py-6 flex justify-between items-center text-[11px] uppercase tracking-widest font-medium group"
                    >
                      {key}
                      {expandedSection === key ? <Minus className="w-3 h-3" /> : <Plus className="w-3 h-3 group-hover:text-muted-foreground" />}
                    </button>
                    <AnimatePresence>
                      {expandedSection === key && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 text-sm text-muted-foreground">{value}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="border-t border-border pt-24 mb-32">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-3xl mb-6">Client Reviews</h2>
              <div className="flex items-end gap-4 mb-8">
                <span className="font-serif text-5xl">{product.averageRating}</span>
                <div className="pb-1">
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star key={star} className={`w-4 h-4 ${star <= Math.round(product.averageRating) ? 'fill-foreground text-foreground' : 'text-muted-foreground'}`} />
                    ))}
                  </div>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Based on {product.totalReviews} reviews</p>
                </div>
              </div>
              <button className="px-8 py-4 border border-border text-[11px] uppercase tracking-widest hover:border-foreground transition-all">
                Write a Review
              </button>
            </div>
            
            <div className="lg:col-span-8 space-y-12">
              {product.reviews.length > 0 ? product.reviews.map(review => (
                <div key={review.id} className="border-b border-border pb-12 last:border-0">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-[11px] uppercase tracking-widest font-medium mb-1">{review.author}</h4>
                      {review.verified && <span className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground">Verified Purchaser</span>}
                    </div>
                    <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{review.date}</span>
                  </div>
                  <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star key={star} className={`w-3 h-3 ${star <= review.rating ? 'fill-foreground text-foreground' : 'text-border'}`} />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{review.content}</p>
                </div>
              )) : (
                <p className="text-muted-foreground text-sm py-12">There are no reviews for this piece yet.</p>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="border-t border-border pt-24">
          <div className="flex justify-between items-end mb-12">
            <h2 className="font-serif text-3xl">You May Also Like</h2>
            <div className="flex gap-4">
              <button className="w-10 h-10 border border-border rounded-full flex items-center justify-center hover:bg-foreground hover:text-background transition-colors">
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button className="w-10 h-10 border border-border rounded-full flex items-center justify-center hover:bg-foreground hover:text-background transition-colors">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {relatedProducts.map((item, idx) => (
              <Link to={`/product/${item.id}`} key={item.id} className="group cursor-pointer flex flex-col">
                <div className="aspect-[3/4] overflow-hidden bg-muted mb-4 relative">
                  <img 
                    src={item.images[0]} 
                    alt={item.name}
                    className="w-full h-full object-cover grayscale-[0.1] group-hover:scale-105 transition-transform duration-1000 ease-out"
                  />
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-background/80 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background text-foreground">
                    <Heart className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground mb-1">{item.brand}</p>
                <h3 className="text-[11px] uppercase tracking-widest font-medium mb-1 line-clamp-1">{item.name}</h3>
                <p className="font-serif text-sm mt-auto pt-2">{item.price}</p>
              </Link>
            ))}
          </div>
        </div>

      </div>

      <SizeGuideModal isOpen={isSizeGuideOpen} onClose={() => setIsSizeGuideOpen(false)} />
    </div>
  );
}
