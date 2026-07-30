import { motion } from 'motion/react';

export function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Elena V.',
      role: 'Fashion Editor',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop',
      text: "The curation is impeccable. It feels less like shopping and more like an exclusive viewing at a private atelier. A profound shift in digital retail.",
    },
    {
      id: 2,
      name: 'Marcus T.',
      role: 'Creative Director',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1974&auto=format&fit=crop',
      text: "AURA's concierge service redefines personalized styling. The recommendations exhibit a rare understanding of proportion, texture, and silhouette.",
    },
    {
      id: 3,
      name: 'Sarah K.',
      role: 'Architect',
      image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1974&auto=format&fit=crop',
      text: "The sheer elegance of the interface mirrors the quality of the garments. A seamless experience that respects the art of minimalist dressing.",
    },
  ];

  return (
    <div className="py-32 bg-background border-t border-border">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <p className="uppercase tracking-[0.3em] text-xs font-medium text-muted-foreground mb-6">Perspectives</p>
          <h2 className="font-serif text-4xl lg:text-5xl">
            Voices of Style
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-12 lg:gap-20">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="flex flex-col items-center text-center group"
            >
              {/* Author Image */}
              <div className="w-20 h-20 mb-8 rounded-full overflow-hidden">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700"
                />
              </div>

              {/* Testimonial Text */}
              <p className="font-serif text-xl leading-loose text-foreground mb-8">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div>
                <h4 className="uppercase tracking-widest text-xs font-medium mb-1">{testimonial.name}</h4>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
