import { motion } from "framer-motion";

const publications = [
  { name: "Forbes", class: "font-serif italic text-2xl tracking-widest" },
  { name: "TechCrunch", class: "font-mono font-bold text-xl tracking-tighter" },
  { name: "Men's Health", class: "font-sans font-black text-2xl uppercase tracking-tight" },
  { name: "Muscle & Fitness", class: "font-sans font-extrabold text-xl uppercase tracking-widest" },
  { name: "WIRED", class: "font-sans font-black text-2xl tracking-widest" },
];

export default function TrustSection() {
  return (
    <section className="relative py-20 bg-background border-y border-border overflow-hidden">
      {/* Background Effect */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 mix-blend-overlay pointer-events-none" />
      
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-50px" }}
          className="text-center"
        >
          <p className="text-muted/60 text-xs font-bold tracking-[0.3em] uppercase mb-12">
            Trusted by industry leaders
          </p>
          <div className="flex flex-wrap gap-12 md:gap-20 items-center justify-center opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
            {publications.map((pub, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, opacity: 1, color: "white" }}
                className={`text-muted-foreground cursor-pointer transition-all duration-300 ${pub.class}`}
              >
                {pub.name}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
