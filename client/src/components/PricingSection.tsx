import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, Sparkles } from "lucide-react";
import { useState } from "react";

const pricingPlans = [
  {
    name: "Starter",
    price: 29,
    description: "Perfect for beginners",
    features: [
      "AI Coaching Basics",
      "500+ Workouts",
      "Basic Analytics",
      "Mobile App Access",
      "Email Support",
    ],
    highlighted: false,
    color: "primary",
  },
  {
    name: "Pro",
    price: 79,
    description: "For serious athletes",
    features: [
      "Advanced AI Coaching",
      "1000+ Workouts",
      "Full Analytics Suite",
      "Wearable Integration",
      "Nutrition Planning",
      "Priority Support",
      "Form Analysis",
    ],
    highlighted: true,
    color: "chart-2",
  },
  {
    name: "Elite",
    price: 199,
    description: "For transformation",
    features: [
      "Premium AI Coaching",
      "Unlimited Workouts",
      "Real-time Biometrics",
      "1-on-1 Coach Sessions",
      "Custom Meal Plans",
      "24/7 Support",
      "Body Scan Analysis",
      "Recovery Optimization",
    ],
    highlighted: false,
    color: "chart-3",
  },
];

export default function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false);

  const getPrice = (monthlyPrice: number) => {
    if (isAnnual) {
      return Math.floor(monthlyPrice * 12 * 0.8); // 20% discount
    }
    return monthlyPrice;
  };

  return (
    <section id="pricing" className="relative py-32 bg-background border-t border-border overflow-hidden">
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-chart-2/10 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none" />

      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-6 px-5 py-2.5 rounded-full bg-secondary border border-border shadow-lg">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-bold text-primary tracking-wide uppercase">Unlock Your Potential</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
            Simple, Transparent<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-chart-2">Pricing</span>
          </h2>
          <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-10 font-light">
            Choose the protocol that fits your transformation goals. Cancel anytime.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 bg-secondary p-2 rounded-full w-fit mx-auto border border-border">
            <span className={`text-sm font-bold uppercase tracking-wider px-4 ${!isAnnual ? "text-primary" : "text-muted"}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative inline-flex h-8 w-16 items-center rounded-full bg-secondary border border-border transition-colors focus:outline-none"
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-gradient-to-br from-primary to-chart-2 transition-transform shadow-[0_0_10px_rgba(204,255,0,0.5)] ${
                  isAnnual ? "translate-x-9" : "translate-x-1"
                }`}
              />
            </button>
            <span className={`text-sm font-bold uppercase tracking-wider px-4 flex items-center gap-2 ${isAnnual ? "text-primary" : "text-muted"}`}>
              Yearly <span className="bg-primary/20 text-primary text-[10px] px-2 py-0.5 rounded-full border border-primary/30">Save 20%</span>
            </span>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16 items-center">
          {pricingPlans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: plan.highlighted ? 1.05 : 1.02 }}
              className={`group relative p-8 md:p-10 rounded-3xl glass transition-all duration-500 ${
                plan.highlighted
                  ? "border border-chart-2/50 shadow-[0_0_50px_rgba(46,51,255,0.2)] md:scale-105 z-20"
                  : "border border-border hover:border-border z-10"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1.5 rounded-full bg-gradient-to-r from-chart-2 to-primary text-primary-foreground text-xs font-bold tracking-widest shadow-lg uppercase">
                  MOST POPULAR
                </div>
              )}

              <div className="mb-8 border-b border-border pb-8">
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-muted/80 text-sm mb-6 h-5">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-6xl font-black tracking-tighter text-foreground">${getPrice(plan.price)}</span>
                  <span className="text-muted font-medium">/{isAnnual ? "year" : "month"}</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {plan.features.map((feature, featureIdx) => (
                  <div key={featureIdx} className="flex items-center gap-3">
                    <div className={`rounded-full p-1 ${plan.highlighted ? "bg-chart-2/20 text-chart-2" : "bg-secondary text-primary"}`}>
                      <Check className="w-4 h-4 flex-shrink-0" />
                    </div>
                    <span className="text-muted/90 font-light">{feature}</span>
                  </div>
                ))}
              </div>

              <Button
                className={`w-full h-14 text-lg font-bold rounded-xl transition-all duration-300 ${
                  plan.highlighted
                    ? "bg-chart-2 text-foreground hover:bg-chart-2/80 shadow-[0_0_20px_rgba(46,51,255,0.4)]"
                    : "bg-secondary border border-border text-foreground hover:bg-secondary/80 hover:border-border"
                }`}
              >
                Start Free Trial
              </Button>
            </motion.div>
          ))}
        </div>

        {/* FAQ Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-muted/80 text-lg">
            Questions? <a href="#faq" className="text-primary hover:text-primary/80 font-bold transition-colors">Check our FAQ</a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
