import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Sparkles, Flame, Dumbbell, Activity } from "lucide-react";
import { useState } from "react";

const goals = [
  { id: "fat", label: "Lose Fat", icon: Flame },
  { id: "muscle", label: "Gain Muscle", icon: Dumbbell },
  { id: "endurance", label: "Build Endurance", icon: Activity },
];

export default function AICoachSection() {
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGeneratePlan = () => {
    if (selectedGoal) {
      setIsGenerating(true);
      setTimeout(() => setIsGenerating(false), 2000);
    }
  };

  return (
    <section className="relative py-32 bg-background border-t border-border overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 mb-6 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/30 shadow-[0_0_20px_rgba(204,255,0,0.15)]">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-bold text-primary tracking-wide uppercase">AI-Powered Coaching</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
            Your AI Coach Adapts.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-chart-2">You Evolve.</span>
          </h2>
          <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto font-light">
            Select your goal and let our advanced neural networks generate a personalized, adapting training plan in real time.
          </p>
        </motion.div>

        {/* Goal Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {goals.map((goal, idx) => {
            const Icon = goal.icon;
            const isSelected = selectedGoal === goal.id;
            return (
              <motion.button
                key={goal.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedGoal(goal.id)}
                className={`group relative p-10 rounded-2xl border-2 transition-all duration-500 overflow-hidden ${
                  isSelected
                    ? "border-primary bg-primary/5 shadow-[0_0_30px_rgba(204,255,0,0.2)]"
                    : "border-border bg-card hover:border-primary/50 hover:bg-card/80"
                }`}
              >
                {/* 3D background glow on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${isSelected ? 'opacity-100' : ''}`} />
                
                <div className="relative z-10 flex flex-col items-center">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-500 ${
                    isSelected ? "bg-primary text-primary-foreground shadow-[0_0_20px_rgba(204,255,0,0.4)]" : "bg-secondary text-primary group-hover:bg-primary/20"
                  }`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground tracking-tight">{goal.label}</h3>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* AI Response Area */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glass p-8 md:p-10 rounded-3xl border border-border shadow-2xl mb-12 max-w-4xl mx-auto"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(204,255,0,0.2)]">
              <Sparkles className="w-7 h-7 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-foreground mb-3">Your Intelligent Protocol</h3>
              {isGenerating ? (
                <div className="space-y-3">
                  <div className="h-4 bg-secondary/80 rounded w-3/4 animate-pulse" />
                  <div className="h-4 bg-secondary/80 rounded w-1/2 animate-pulse" />
                </div>
              ) : selectedGoal ? (
                <div className="space-y-4 text-muted/90 text-lg font-light">
                  <p className="flex items-start gap-3">
                    <span className="text-primary font-bold">✓</span>
                    {selectedGoal === "fat" && "4-day metabolic conditioning split with targeted zone 2 cardio"}
                    {selectedGoal === "muscle" && "5-day undulating periodization hypertrophy program"}
                    {selectedGoal === "endurance" && "Polarized 80/20 endurance protocol with VO2 max intervals"}
                  </p>
                  <p className="flex items-start gap-3">
                    <span className="text-primary font-bold">✓</span>
                    {selectedGoal === "fat" && "Dynamic 500 calorie deficit adjustment based on daily output"}
                    {selectedGoal === "muscle" && "Precision caloric surplus with optimal leucine threshold targeting"}
                    {selectedGoal === "endurance" && "Carbohydrate periodization matched to training volume"}
                  </p>
                  <p className="flex items-start gap-3">
                    <span className="text-primary font-bold">✓</span>
                    {selectedGoal === "fat" && "Real-time fatigue monitoring to prevent metabolic adaptation"}
                    {selectedGoal === "muscle" && "Velocity-based training auto-regulation for progressive overload"}
                    {selectedGoal === "endurance" && "HRV-guided readiness scoring for optimal recovery"}
                  </p>
                </div>
              ) : (
                <p className="text-muted/70 text-lg">Select a goal above to initialize your neural training matrix.</p>
              )}
            </div>
          </div>

          <Button 
            onClick={handleGeneratePlan}
            disabled={!selectedGoal || isGenerating}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 h-16 text-lg font-bold rounded-xl shadow-[0_0_20px_rgba(204,255,0,0.2)] transition-all hover:scale-[1.01]"
          >
            {isGenerating ? "Synthesizing Protocol..." : "Generate My Plan"}
          </Button>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
          {[
            { title: "Real-Time Adaptation", desc: "Neural networks adjust your volume and intensity instantly based on your daily biometric feedback and set performance." },
            { title: "Biomechanical Analysis", desc: "Advanced computer vision analyzes your form in 3D space, providing micro-adjustments to maximize recruitment and prevent injury." },
            { title: "Predictive Analytics", desc: "Forecast your 1RM and body composition changes with 94% accuracy using our proprietary deep learning models." },
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl border border-border bg-card/40 backdrop-blur-md hover:bg-card/60 transition-colors"
            >
              <h4 className="text-xl font-bold text-foreground mb-3">{feature.title}</h4>
              <p className="text-muted/80 leading-relaxed font-light">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
