import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";
import { Play, Flame, Activity, TrendingUp, Moon } from "lucide-react";
import { useRef } from "react";

// Using highly reliable Unsplash high-res gym images. 
// We will animate them with a slow zoom (Ken Burns effect) to simulate video without loading issues.
const media = [
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop", // Gym athlete
  "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1470&auto=format&fit=crop", // Heavy lifting
  "https://images.unsplash.com/photo-1641337221253-fdc7237f6b61?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"  // Training
];

const metrics = [
  { label: "Calories Burned", value: "2,847", icon: Flame },
  { label: "Recovery Score", value: "94%", icon: Activity },
  { label: "Muscle Growth", value: "+8.3%", icon: TrendingUp },
  { label: "Sleep Quality", value: "8.2h", icon: Moon },
];

export default function HeroSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax effects
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -250]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -150]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section ref={containerRef} className="relative w-full min-h-screen pt-32 pb-32 overflow-hidden bg-background flex flex-col justify-center">
      {/* Premium Background Gradient Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px] opacity-60 translate-x-1/2 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-chart-2/10 rounded-full blur-[120px] opacity-40 -translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col justify-center space-y-8 max-w-2xl mx-auto lg:mx-0 text-center lg:text-left z-20"
        >
          <motion.div variants={itemVariants}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 mb-6 shadow-[0_0_15px_rgba(204,255,0,0.15)]">
              <Activity className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Next-Gen Fitness</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight tracking-tight">
              Train Smarter.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-chart-2">Transform Faster.</span>
            </h1>
          </motion.div>

          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-muted max-w-lg mx-auto lg:mx-0 leading-relaxed font-light"
          >
            AI-powered coaching that adapts to your body, goals, and performance in real time. Experience the next evolution of personal training.
          </motion.p>

          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start"
          >
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 text-lg font-bold rounded-xl shadow-[0_0_30px_rgba(204,255,0,0.3)] transition-all hover:scale-105 w-full sm:w-auto">
              Start Free Trial
            </Button>
            <Button 
              variant="outline" 
              className="border-border text-foreground hover:bg-secondary/80 h-14 px-8 text-lg font-bold rounded-xl flex items-center justify-center gap-2 transition-all hover:border-primary/50 hover:text-primary w-full sm:w-auto"
            >
              <Play className="w-5 h-5" />
              Watch Demo
            </Button>
          </motion.div>
        </motion.div>

        {/* Right 3D Media Composition */}
        <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] mt-10 lg:mt-0 perspective-[2000px] flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="absolute inset-0 flex items-center justify-center"
            style={{ 
              transformStyle: "preserve-3d",
              rotateY: -15, 
              rotateX: 5 
            }}
          >
            
            {/* Card 1 - Back Left */}
            <motion.div 
              style={{ y: y1, transformStyle: "preserve-3d", translateZ: -100 }}
              className="absolute w-40 md:w-56 lg:w-64 h-60 md:h-80 lg:h-96 rounded-2xl overflow-hidden border border-border shadow-2xl z-10 -ml-32 md:-ml-40 lg:-ml-48 -mt-10 md:-mt-16 bg-card glass"
            >
              <motion.img 
                src={media[0]} 
                alt="Gym Training"
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="w-full h-full object-cover opacity-60 mix-blend-screen"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent pointer-events-none" />
            </motion.div>

            {/* Card 2 - Center Main */}
            <motion.div 
              style={{ y: y2, transformStyle: "preserve-3d", translateZ: 50 }}
              className="absolute w-56 md:w-72 lg:w-80 h-80 md:h-[400px] lg:h-[450px] rounded-2xl overflow-hidden border border-primary/40 shadow-[0_20px_50px_rgba(204,255,0,0.15)] z-30 bg-card"
            >
              <motion.img 
                src={media[1]} 
                alt="Heavy Lifting"
                animate={{ scale: [1.15, 1, 1.15] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 border-[2px] border-primary/20 rounded-2xl pointer-events-none" />
              
              {/* Dynamic UI Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-background/90 via-background/60 to-transparent pointer-events-none">
                <div className="h-1.5 w-full bg-secondary/80 rounded-full overflow-hidden backdrop-blur-sm mb-3">
                  <div className="h-full bg-primary w-[75%] rounded-full shadow-[0_0_10px_#ccff00]" />
                </div>
                <div className="flex items-center justify-between text-[10px] md:text-xs font-bold tracking-widest uppercase">
                  <span className="text-muted-foreground">AI Analysis</span>
                  <span className="text-primary flex items-center gap-1">
                    <Activity className="w-3 h-3" /> Optimal
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Card 3 - Front Right */}
            <motion.div 
              style={{ y: y3, transformStyle: "preserve-3d", translateZ: 150 }}
              className="absolute w-44 md:w-60 lg:w-72 h-48 md:h-64 lg:h-80 rounded-2xl overflow-hidden border border-border shadow-[0_20px_40px_rgba(0,0,0,0.8)] z-40 ml-40 md:ml-56 lg:ml-64 mt-20 md:mt-32 lg:mt-40 bg-card"
            >
              <motion.img 
                src={media[2]} 
                alt="Fitness Goal"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-bl from-background/80 to-transparent pointer-events-none" />
            </motion.div>

          </motion.div>
        </div>
      </div>

      {/* Floating Metrics Dashboard */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-40 mt-20 lg:absolute lg:bottom-8 lg:left-0 lg:right-0 lg:mt-0 w-full"
      >
        <div className="container px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {metrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="glass p-4 md:p-5 rounded-2xl border border-border flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-4 transition-all hover:border-primary/50 hover:bg-secondary"
                >
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-secondary border border-border flex items-center justify-center flex-shrink-0 shadow-inner">
                    <Icon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-[10px] md:text-xs text-muted/80 font-bold uppercase tracking-widest mb-1">{metric.label}</div>
                    <div className="text-xl md:text-2xl font-black text-foreground tracking-tight">{metric.value}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
