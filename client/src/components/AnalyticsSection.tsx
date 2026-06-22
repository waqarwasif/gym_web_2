import { motion } from "framer-motion";
import { TrendingUp, BarChart2, Scale, Dumbbell, Droplets, Battery, Activity, ArrowRight } from "lucide-react";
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
            <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-transparent to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
               <div className="w-full h-full max-w-4xl max-h-[80%] border border-border rounded-2xl bg-secondary backdrop-blur-sm p-8 flex flex-col justify-between shadow-2xl">
                 <div className="flex justify-between items-start">
                   <div className="space-y-2">
                     <div className="h-4 w-32 bg-white/20 rounded animate-pulse" />
                     <div className="h-8 w-48 bg-secondary/80 rounded animate-pulse" />
                   </div>
                   <div className="w-16 h-16 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                 </div>
                 <div className="flex gap-4">
                   <div className="h-32 w-1/3 bg-secondary rounded-xl border border-border" />
                   <div className="h-32 w-1/3 bg-secondary rounded-xl border border-border" />
                   <div className="h-32 w-1/3 bg-secondary rounded-xl border border-border" />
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
