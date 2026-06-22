import { motion } from "framer-motion";
import { Utensils, UtensilsCrossed, Calculator, Smartphone, ChefHat } from "lucide-react";

const nutritionFeatures = [
  { title: "Meal Generation", desc: "AI creates hyper-personalized meal plans based on your metabolic goals.", icon: UtensilsCrossed, color: "text-primary" },
  { title: "Calorie Calculator", desc: "Dynamic macro and calorie adjustments for optimal performance.", icon: Calculator, color: "text-chart-2" },
  { title: "Food Scanner", desc: "Computer vision scans barcodes and meals to track nutrition instantly.", icon: Smartphone, color: "text-chart-3" },
  { title: "Recipe Generator", desc: "Thousands of gourmet recipes optimized for your specific fitness goals.", icon: ChefHat, color: "text-purple-500" },
];

export default function NutritionSection() {
  return (
    <section className="relative py-32 bg-background border-t border-border overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/2 pointer-events-none" />

      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 mb-6 px-5 py-2.5 rounded-full bg-purple-500/10 border border-purple-500/30 shadow-[0_0_20px_rgba(168,85,247,0.15)]">
            <Utensils className="w-4 h-4 text-purple-500" />
            <span className="text-sm font-bold text-purple-500 tracking-wide uppercase">Nutrition AI</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
            Fuel Your<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-chart-3">Transformation</span>
          </h2>
          <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto font-light">
            Algorithmic nutrition planning that adapts to your body, goals, and daily caloric burn in real time.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {nutritionFeatures.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, scale: 1.03 }}
                className="group relative p-8 rounded-3xl glass border border-border hover:border-border transition-all duration-500 overflow-hidden"
              >
                {/* Dynamic Hover Background */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className={`w-14 h-14 rounded-2xl bg-secondary border border-border flex items-center justify-center mb-8 shadow-lg transition-transform group-hover:scale-110 duration-500`}>
                    <Icon className={`w-7 h-7 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                  <p className="text-muted/80 leading-relaxed font-light">{feature.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
