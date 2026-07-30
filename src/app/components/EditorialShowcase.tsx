import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function EditorialShowcase() {
  return (
    <div className="py-32 bg-background">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 border-b border-border pb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="uppercase tracking-[0.3em] text-xs font-medium text-muted-foreground mb-6">
              The Lookbook
            </h2>
            <h3 className="font-serif text-5xl lg:text-7xl leading-tight">
              Autumn / <span className="italic">Winter</span>
            </h3>
          </motion.div>
          <motion.button
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="group flex items-center gap-4 mt-8 md:mt-0 uppercase tracking-widest text-xs font-medium hover:text-muted-foreground transition-colors"
          >
            View Full Editorial
            <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
          </motion.button>
        </div>

        {/* Layout Grid */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          
          {/* Left Column - Large Image */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-7"
          >
            <div className="relative aspect-[3/4] w-full bg-muted overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920&auto=format&fit=crop" 
                alt="Editorial look 1"
                className="w-full h-full object-cover grayscale-[0.2] hover:scale-105 transition-transform duration-[2s]"
              />
            </div>
            <div className="mt-8 flex justify-between items-start">
              <div>
                <h4 className="font-serif text-2xl mb-2">The Structured Coat</h4>
                <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
                  Precision tailoring meets relaxed silhouettes in our reimagined outerwear collection.
                </p>
              </div>
              <button className="border-b border-foreground pb-1 text-xs uppercase tracking-widest hover:text-muted-foreground hover:border-muted-foreground transition-colors">
                Shop Look
              </button>
            </div>
          </motion.div>

          {/* Right Column - Staggered Content */}
          <div className="lg:col-span-5 flex flex-col gap-24 lg:pt-32">
            
            {/* Story Text */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="max-w-md"
            >
              <h4 className="uppercase tracking-widest text-sm font-medium mb-6">A Study in Contrast</h4>
              <p className="text-muted-foreground leading-loose text-justify">
                This season explores the tension between structural rigidity and fluid motion. 
                Our styling concierge is available to help you navigate these new proportions, 
                offering bespoke recommendations tailored to your personal aesthetic.
              </p>
            </motion.div>

            {/* Smaller Image */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="w-4/5 ml-auto"
            >
              <div className="relative aspect-[4/5] bg-muted overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1485230895905-ef644e590db2?q=80&w=1974&auto=format&fit=crop" 
                  alt="Editorial look 2"
                  className="w-full h-full object-cover grayscale-[0.3] hover:scale-105 transition-transform duration-[2s]"
                />
              </div>
              <div className="mt-6">
                <h4 className="font-serif text-xl mb-2">Essential Layers</h4>
                <button className="text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">
                  Shop Look →
                </button>
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
