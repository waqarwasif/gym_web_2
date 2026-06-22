import { motion } from "framer-motion";
import { Zap, Flame, Trophy, Star, BarChart } from "lucide-react";

const gamificationFeatures = [
  { title: "Streaks", desc: "Build consistency with daily streak tracking", icon: Flame, value: "365", color: "text-primary" },
  { title: "Achievements", desc: "Unlock badges as you hit milestones", icon: Trophy, value: "48", color: "text-chart-2" },
  { title: "XP Points", desc: "Earn experience points for every workout", icon: Star, value: "12.5K", color: "text-chart-3" },
  { title: "Leaderboards", desc: "Compete with friends and the community", icon: BarChart, value: "#42", color: "text-primary" },
];

export default function HabitTrackerSection() {
  return (
    <section className="relative py-32 bg-background border-t border-border overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-chart-3/10 rounded-full blur-[100px] opacity-40 pointer-events-none" />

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
            <Zap className="w-4 h-4 text-chart-3" />
            <span className="text-sm font-bold text-chart-3 tracking-wide uppercase">Gamification</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
            Stay Motivated<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-chart-3 to-chart-2">Every Single Day</span>
          </h2>
          <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto font-light">
            Our neural-driven gamified habit tracking ecosystem keeps you engaged, accountable, and addicted to your own progress.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {gamificationFeatures.map((feature, idx) => {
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
                <div className="absolute inset-0 bg-gradient-to-t from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-8">
                    <div className={`w-14 h-14 rounded-2xl bg-secondary border border-border flex items-center justify-center shadow-lg transition-transform group-hover:rotate-6 duration-300`}>
                      <Icon className={`w-7 h-7 ${feature.color}`} />
                    </div>
                    <div className="text-3xl font-black tracking-tighter text-foreground">{feature.value}</div>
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
