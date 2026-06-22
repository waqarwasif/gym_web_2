import { motion } from "framer-motion";
import { TrendingUp, BarChart2, Scale, Dumbbell, Droplets, Battery, Activity, ArrowRight, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";

const DASHBOARD_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663264354670/UUj7BXupw3cB4vLHJjsSt8/dashboard-preview-bg-EdR82ViXATvPgAwDpPuWoX.webp";

const metrics = [
  { label: "Body Fat %", value: "12.4%", change: "-2.1%", icon: BarChart2, color: "text-primary" },
  { label: "Weight", value: "185 lbs", change: "-8 lbs", icon: Scale, color: "text-chart-2" },
  { label: "Muscle Mass", value: "142 lbs", change: "+5.2 lbs", icon: Dumbbell, color: "text-chart-3" },
  { label: "Hydration", value: "78%", change: "+3%", icon: Droplets, color: "text-chart-2" },
  { label: "Recovery", value: "92%", change: "+12%", icon: Battery, color: "text-primary" },
  { label: "VO2 Max", value: "52 ml/kg", change: "+4.2", icon: Activity, color: "text-chart-3" },
];

export default function AnalyticsSection() {
  return (
    <section className="relative py-32 bg-background border-t border-border overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-chart-2/10 rounded-full blur-[120px] -translate-x-1/2 opacity-50 pointer-events-none" />
      </div>

      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 mb-6 px-5 py-2.5 rounded-full bg-chart-2/10 border border-chart-2/30 shadow-[0_0_20px_rgba(46,51,255,0.15)]">
            <TrendingUp className="w-4 h-4 text-chart-2" />
            <span className="text-sm font-bold text-chart-2 tracking-wide uppercase">Advanced Analytics</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
            Track Every Metric<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-chart-2 to-primary">That Matters</span>
          </h2>
          <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto font-light">
            Real-time body composition analysis, performance metrics, and recovery insights visualized in a high-fidelity 3D dashboard.
          </p>
        </motion.div>

        {/* Dashboard Preview (3D effect) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, rotateX: 10 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative mb-24 rounded-3xl overflow-hidden glass border border-border shadow-[0_30px_60px_rgba(0,0,0,0.8)] mx-auto max-w-5xl"
          style={{ perspective: "1000px" }}
        >
          <div className="relative h-[400px] md:h-[600px] w-full bg-background">
            <img 
              src={DASHBOARD_BG}
              alt="Dashboard Preview"
              className="w-full h-full object-cover opacity-60 mix-blend-screen"
            />
            {/* Dashboard Overlay UI Mockup */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none" />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-auto p-4 md:p-8">
               <div className="w-full h-full max-w-4xl max-h-[90%] md:max-h-[80%] border border-border rounded-2xl bg-secondary/80 backdrop-blur-md p-6 md:p-8 flex flex-col gap-6 shadow-2xl">
                 <div className="flex justify-between items-start">
                   <div>
                     <h3 className="text-xl md:text-2xl font-bold text-foreground">Performance Overview</h3>
                     <p className="text-xs md:text-sm text-muted-foreground mt-1">Real-time biometrics & analytics</p>
                   </div>
                   <div className="flex gap-2">
                     <span className="hidden md:inline-block px-3 py-1 bg-primary/20 text-primary text-xs font-bold rounded-full">LIVE</span>
                     <span className="px-3 py-1 bg-background text-foreground text-xs font-bold rounded-full border border-border shadow-sm">TODAY</span>
                   </div>
                 </div>
                 
                 {/* Graph area */}
                 <div className="flex-1 border border-border rounded-xl bg-background/50 relative overflow-hidden flex items-end p-4 md:p-6 gap-2">
                   {/* Faux bars */}
                   {[40, 70, 45, 90, 65, 85, 100, 75, 50, 80, 60, 95].map((height, i) => (
                     <div key={i} className="flex-1 bg-chart-2/40 hover:bg-chart-2 rounded-t-sm md:rounded-t-md transition-colors duration-300 relative group cursor-pointer" style={{ height: `${height}%` }}>
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-foreground text-background border border-border px-2 py-1 rounded text-[10px] md:text-xs font-bold transition-opacity whitespace-nowrap z-10 shadow-lg pointer-events-none">
                          {height} pt
                        </div>
                     </div>
                   ))}
                 </div>

                 <div className="flex flex-col md:flex-row gap-4">
                   <div className="h-20 md:h-24 w-full md:w-1/3 bg-background rounded-xl border border-border flex flex-col justify-center items-center shadow-inner hover:border-primary/50 transition-colors">
                     <span className="text-muted-foreground text-[10px] md:text-xs font-bold uppercase tracking-wider mb-1 flex items-center gap-1"><Activity className="w-3 h-3"/> Heart Rate</span>
                     <span className="text-xl md:text-2xl font-black text-foreground">142 <span className="text-xs md:text-sm text-muted-foreground font-medium">bpm</span></span>
                   </div>
                   <div className="h-20 md:h-24 w-full md:w-1/3 bg-background rounded-xl border border-border flex flex-col justify-center items-center shadow-inner hover:border-primary/50 transition-colors">
                     <span className="text-muted-foreground text-[10px] md:text-xs font-bold uppercase tracking-wider mb-1 flex items-center gap-1"><Flame className="w-3 h-3"/> Calories</span>
                     <span className="text-xl md:text-2xl font-black text-foreground">840 <span className="text-xs md:text-sm text-muted-foreground font-medium">kcal</span></span>
                   </div>
                   <div className="h-20 md:h-24 w-full md:w-1/3 bg-background rounded-xl border border-border flex flex-col justify-center items-center shadow-inner hover:border-primary/50 transition-colors">
                     <span className="text-muted-foreground text-[10px] md:text-xs font-bold uppercase tracking-wider mb-1 flex items-center gap-1"><TrendingUp className="w-3 h-3"/> Workout Load</span>
                     <span className="text-xl md:text-2xl font-black text-primary">High</span>
                   </div>
                 </div>
               </div>
            </div>
          </div>
        </motion.div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {metrics.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group relative p-8 rounded-2xl glass border border-border overflow-hidden"
              >
                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <p className="text-sm text-muted/80 font-medium tracking-wide uppercase mb-2">{metric.label}</p>
                      <p className="text-4xl font-bold text-foreground tracking-tight">{metric.value}</p>
                    </div>
                    <div className={`w-14 h-14 rounded-xl bg-secondary border border-border flex items-center justify-center shadow-lg transition-transform group-hover:scale-110 duration-500`}>
                      <Icon className={`w-7 h-7 ${metric.color}`} />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-secondary w-fit px-3 py-1.5 rounded-md border border-border">
                    <span className={`text-sm font-bold ${metric.change.startsWith('+') ? 'text-primary' : 'text-chart-3'}`}>
                      {metric.change}
                    </span>
                    <span className="text-xs text-muted/60 uppercase tracking-wider">vs last mo</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-24"
        >
          <Button className="h-16 px-10 text-lg font-bold rounded-xl bg-chart-2 text-foreground hover:bg-chart-2/90 shadow-[0_0_30px_rgba(46,51,255,0.3)] transition-all hover:scale-105 group">
            Explore Full Dashboard
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
