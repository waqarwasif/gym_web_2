import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Alex Johnson",
    role: "Fitness Enthusiast",
    content: "NEXFIT AI completely transformed my approach to fitness. The personalized coaching is like having a world-class trainer in my pocket.",
    rating: 5,
    initial: "A",
    color: "bg-primary",
  },
  {
    name: "Sarah Chen",
    role: "Professional Athlete",
    content: "The analytics and real-time adaptation features are unmatched. I've never seen such precision in a fitness platform.",
    rating: 5,
    initial: "S",
    color: "bg-chart-2",
  },
  {
    name: "Marcus Williams",
    role: "Body Transformation",
    content: "Lost 35 pounds and gained muscle in 6 months. The AI coaching adjusted my plan perfectly as I progressed.",
    rating: 5,
    initial: "M",
    color: "bg-chart-3",
  },
  {
    name: "Emma Rodriguez",
    role: "Busy Professional",
    content: "Finally found a fitness app that works with my schedule. The AI optimizes everything for me.",
    rating: 5,
    initial: "E",
    color: "bg-purple-500",
  },
  {
    name: "David Park",
    role: "Recovery Focused",
    content: "The recovery insights have been game-changing. I'm performing better with less injury risk.",
    rating: 5,
    initial: "D",
    color: "bg-pink-500",
  },
  {
    name: "Lisa Thompson",
    role: "Nutrition Focused",
    content: "The nutrition planning combined with AI coaching is incredible. Best investment in my health.",
    rating: 5,
    initial: "L",
    color: "bg-orange-500",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-32 bg-background border-t border-border overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 mb-6 px-5 py-2.5 rounded-full bg-secondary border border-border shadow-lg">
            <Star className="w-4 h-4 text-primary fill-primary" />
            <span className="text-sm font-bold text-primary tracking-wide uppercase">Success Stories</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
            Loved by Athletes<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-chart-3">Worldwide</span>
          </h2>
          <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto font-light">
            See how NEXFIT AI is transforming lives and bodies with algorithmic precision.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="relative p-8 rounded-3xl glass border border-border hover:border-border transition-all duration-500 overflow-hidden group"
            >
              {/* Decorative Quote Icon */}
              <div className="absolute top-6 right-6 opacity-5 text-foreground group-hover:opacity-10 transition-opacity duration-500">
                <Quote size={80} />
              </div>

              {/* Stars */}
              <div className="flex gap-1.5 mb-6">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              {/* Content */}
              <p className="text-muted/90 mb-8 leading-relaxed font-light relative z-10 text-lg">"{testimonial.content}"</p>

              {/* Author */}
              <div className="flex items-center gap-4 mt-auto">
                <div className={`w-12 h-12 rounded-full ${testimonial.color} text-primary-foreground flex items-center justify-center font-black text-xl shadow-lg`}>
                  {testimonial.initial}
                </div>
                <div>
                  <p className="font-bold text-foreground tracking-tight">{testimonial.name}</p>
                  <p className="text-sm text-muted/80">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
