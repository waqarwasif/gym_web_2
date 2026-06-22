import { motion } from "framer-motion";
import { Dumbbell, Activity, Zap, Flower, Move, Medal } from "lucide-react";

const workoutCategories = [
  { name: "Strength", icon: Dumbbell, count: "247 workouts", color: "from-chart-3/20 to-transparent", borderColor: "hover:border-chart-3/50", iconColor: "text-chart-3" },
  { name: "Cardio", icon: Activity, count: "189 workouts", color: "from-primary/20 to-transparent", borderColor: "hover:border-primary/50", iconColor: "text-primary" },
  { name: "HIIT", icon: Zap, count: "156 workouts", color: "from-chart-2/20 to-transparent", borderColor: "hover:border-chart-2/50", iconColor: "text-chart-2" },
  { name: "Yoga", icon: Flower, count: "98 workouts", color: "from-purple-500/20 to-transparent", borderColor: "hover:border-purple-500/50", iconColor: "text-purple-500" },
  { name: "Mobility", icon: Move, count: "124 workouts", color: "from-pink-500/20 to-transparent", borderColor: "hover:border-pink-500/50", iconColor: "text-pink-500" },
  { name: "Sports", icon: Medal, count: "87 workouts", color: "from-blue-500/20 to-transparent", borderColor: "hover:border-blue-500/50", iconColor: "text-blue-500" },
];

export default function WorkoutLibrarySection() {
  return (
    <section className="relative py-32 bg-background border-t border-border overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-chart-3/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 mb-6 px-5 py-2.5 rounded-full bg-chart-3/10 border border-chart-3/30 shadow-[0_0_20px_rgba(255,46,84,0.15)]">
            <Dumbbell className="w-4 h-4 text-chart-3" />
            <span className="text-sm font-bold text-chart-3 tracking-wide uppercase">Workout Library</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
            1,000+ Premium<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-chart-3 to-primary">Workouts</span>
          </h2>
          <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto font-light">
            From strength training to yoga, every workout is designed by certified coaches and optimized by AI for maximum results.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {workoutCategories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`relative p-8 rounded-3xl border border-border glass bg-gradient-to-br ${category.color} ${category.borderColor} cursor-pointer group overflow-hidden transition-all duration-500`}
              >
                {/* Dynamic hover overlay */}
                <div className="absolute inset-0 bg-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-2xl bg-secondary border border-border flex items-center justify-center mb-6 shadow-lg transition-transform group-hover:rotate-12 duration-500`}>
                    <Icon className={`w-8 h-8 ${category.iconColor}`} />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2 tracking-tight">{category.name}</h3>
                  <p className="text-muted/80 font-medium">{category.count}</p>
                </div>

                {/* Arrow indicator */}
                <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                  <span className={`text-2xl font-light ${category.iconColor}`}>→</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-10"
        >
          {[
            { title: "Video Guidance", desc: "Professional cinematic demonstrations for every exercise in 4K." },
            { title: "Form Tracking", desc: "AI-powered form analysis and real-time biomechanical corrections." },
            { title: "Progressive Overload", desc: "Automatic algorithmic difficulty adjustments based on set performance." },
          ].map((feature, idx) => (
            <div key={idx} className="text-center p-6 rounded-2xl hover:bg-secondary transition-colors border border-transparent hover:border-border">
              <h4 className="text-xl font-bold text-foreground mb-3">{feature.title}</h4>
              <p className="text-muted/80 font-light leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
