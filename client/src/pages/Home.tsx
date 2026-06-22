import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TrustSection from "@/components/TrustSection";
import AICoachSection from "@/components/AICoachSection";
import AnalyticsSection from "@/components/AnalyticsSection";
import WorkoutLibrarySection from "@/components/WorkoutLibrarySection";
import NutritionSection from "@/components/NutritionSection";
import HabitTrackerSection from "@/components/HabitTrackerSection";
import PricingSection from "@/components/PricingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import CTAFooter from "@/components/CTAFooter";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <TrustSection />
      <AICoachSection />
      <AnalyticsSection />
      <WorkoutLibrarySection />
      <NutritionSection />
      <HabitTrackerSection />
      <PricingSection />
      <TestimonialsSection />
      <FAQSection />
      <CTAFooter />
    </div>
  );
}
