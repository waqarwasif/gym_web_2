import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Activity } from "lucide-react";

export default function CTAFooter() {
  return (
    <>
      {/* Final CTA Section */}
      <section className="relative py-32 bg-background border-t border-border overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border-[1px] border-border rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border-[1px] border-border rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />
        </div>

        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center max-w-4xl mx-auto glass p-12 md:p-20 rounded-[3rem] border border-border shadow-2xl relative overflow-hidden"
          >
            {/* Inner Glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

            <div className="relative z-10">
              <div className="mx-auto w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mb-8 border border-primary/30">
                <Activity className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-5xl md:text-7xl font-black text-foreground mb-6 tracking-tight">
                Your Future Body<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-chart-3">Starts Today</span>
              </h2>
              <p className="text-xl md:text-2xl text-muted/80 mb-10 font-light max-w-2xl mx-auto">
                Join elite athletes and fitness enthusiasts transforming their biomechanics with NEXFIT AI.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <Button className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-10 text-lg font-bold rounded-xl flex items-center gap-2 shadow-[0_0_30px_rgba(204,255,0,0.3)] transition-all hover:scale-105">
                  Initialize Protocol
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto border-border text-foreground hover:bg-secondary/80 h-14 px-10 text-lg font-bold rounded-xl transition-all hover:scale-105"
                >
                  Book a Demo
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-20 relative overflow-hidden">
        {/* Subtle bottom glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-50" />
        
        <div className="container relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-20 mb-16">
            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="md:col-span-1"
            >
              <div className="flex items-center gap-2 mb-6">
                <Activity className="w-6 h-6 text-primary" />
                <h3 className="text-2xl font-black text-foreground tracking-tighter">NEXFIT AI</h3>
              </div>
              <p className="text-muted/60 text-sm leading-relaxed mb-6">
                Transform your physiology with algorithmic precision and intelligent coaching.
              </p>
            </motion.div>

            {/* Product */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="font-bold text-foreground mb-6 uppercase tracking-wider text-sm">Ecosystem</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-muted/60 hover:text-primary transition-colors text-sm font-medium">Neural Coaching</a></li>
                <li><a href="#" className="text-muted/60 hover:text-primary transition-colors text-sm font-medium">Analytics</a></li>
                <li><a href="#" className="text-muted/60 hover:text-primary transition-colors text-sm font-medium">Nutrition Protocol</a></li>
                <li><a href="#" className="text-muted/60 hover:text-primary transition-colors text-sm font-medium">Wearable Integrations</a></li>
              </ul>
            </motion.div>

            {/* Resources */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="font-bold text-foreground mb-6 uppercase tracking-wider text-sm">Intelligence</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-muted/60 hover:text-primary transition-colors text-sm font-medium">Research Hub</a></li>
                <li><a href="#" className="text-muted/60 hover:text-primary transition-colors text-sm font-medium">Documentation</a></li>
                <li><a href="#" className="text-muted/60 hover:text-primary transition-colors text-sm font-medium">Support Center</a></li>
                <li><a href="#" className="text-muted/60 hover:text-primary transition-colors text-sm font-medium">API Access</a></li>
              </ul>
            </motion.div>

            {/* Legal */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h4 className="font-bold text-foreground mb-6 uppercase tracking-wider text-sm">Compliance</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-muted/60 hover:text-primary transition-colors text-sm font-medium">Privacy Protocol</a></li>
                <li><a href="#" className="text-muted/60 hover:text-primary transition-colors text-sm font-medium">Terms of Service</a></li>
                <li><a href="#" className="text-muted/60 hover:text-primary transition-colors text-sm font-medium">Data Security</a></li>
              </ul>
            </motion.div>
          </div>

          {/* Bottom */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between"
          >
            <p className="text-muted/40 text-xs font-mono">© 2026 NEXFIT AI SYSTEMS. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-8 mt-6 md:mt-0">
              <a href="#" className="text-muted/40 hover:text-primary transition-colors text-xs font-bold uppercase tracking-widest">X</a>
              <a href="#" className="text-muted/40 hover:text-primary transition-colors text-xs font-bold uppercase tracking-widest">IG</a>
              <a href="#" className="text-muted/40 hover:text-primary transition-colors text-xs font-bold uppercase tracking-widest">IN</a>
            </div>
          </motion.div>
        </div>
      </footer>
    </>
  );
}
