import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "How does the AI coaching work?",
    answer: "Our AI analyzes your performance data, body metrics, and goals to create personalized workout and nutrition plans. It adapts in real-time based on your progress and feedback.",
  },
  {
    question: "Can I integrate my wearables?",
    answer: "Yes! NEXFIT AI integrates with Apple Watch, Fitbit, Garmin, Oura Ring, and WHOOP. Your biometric data syncs automatically for real-time coaching adjustments.",
  },
  {
    question: "Is there a free trial?",
    answer: "Absolutely! All plans come with a 14-day free trial. No credit card required to get started.",
  },
  {
    question: "What if I'm a complete beginner?",
    answer: "Our Starter plan is perfect for beginners. The AI starts with foundational workouts and gradually increases intensity as you progress.",
  },
  {
    question: "Can I cancel anytime?",
    answer: "Yes, you can cancel your subscription anytime. No long-term contracts or hidden fees.",
  },
  {
    question: "Do you offer refunds?",
    answer: "We offer a 30-day money-back guarantee if you're not satisfied with your results.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="relative py-32 bg-background border-t border-border overflow-hidden">
      <div className="container max-w-3xl relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-6 px-5 py-2.5 rounded-full bg-secondary border border-border shadow-lg">
            <HelpCircle className="w-4 h-4 text-primary" />
            <span className="text-sm font-bold text-primary tracking-wide uppercase">Support</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
            Frequently Asked<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-chart-2">Questions</span>
          </h2>
          <p className="text-lg md:text-xl text-muted font-light">
            Everything you need to know about NEXFIT AI protocols.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              viewport={{ once: true }}
              className={`rounded-2xl overflow-hidden glass border transition-all duration-300 ${openIndex === idx ? "border-primary/30 shadow-[0_0_30px_rgba(204,255,0,0.1)]" : "border-border hover:border-border"}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full p-6 md:p-8 flex items-center justify-between text-left focus:outline-none"
              >
                <h3 className={`font-bold text-lg md:text-xl transition-colors ${openIndex === idx ? "text-primary" : "text-foreground"}`}>{faq.question}</h3>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ml-4 transition-colors ${openIndex === idx ? "bg-primary/20" : "bg-secondary"}`}>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-500 ${
                      openIndex === idx ? "rotate-180 text-primary" : "text-muted"
                    }`}
                  />
                </div>
              </button>

              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                  >
                    <div className="px-6 md:px-8 pb-8 pt-0">
                      <p className="text-muted/80 leading-relaxed font-light text-lg">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
