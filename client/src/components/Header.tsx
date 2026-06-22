import { Button } from "@/components/ui/button";
import { useTheme } from "@/contexts/ThemeContext";
import { Sun, Moon } from "lucide-react";

const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663264354670/UUj7BXupw3cB4vLHJjsSt8/nexfit-logo-bvPERvZyU4f9CuF67dKjGr.webp";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container flex items-center justify-between h-20">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img 
            src={LOGO_URL} 
            alt="NEXFIT AI" 
            className="w-10 h-10"
          />
          <span className="text-xl font-bold text-foreground hidden sm:inline">NEXFIT</span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-muted hover:text-foreground transition-colors">Features</a>
          <a href="#pricing" className="text-muted hover:text-foreground transition-colors">Pricing</a>
          <a href="#testimonials" className="text-muted hover:text-foreground transition-colors">Testimonials</a>
          <a href="#faq" className="text-muted hover:text-foreground transition-colors">FAQ</a>
        </nav>

        {/* CTA Buttons */}
        <div className="flex items-center gap-3">
          {toggleTheme && (
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="text-muted hover:text-foreground mr-2"
              title="Toggle Theme"
            >
              {theme === "light" ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Sun className="h-5 w-5" />
              )}
            </Button>
          )}
          <Button 
            variant="outline" 
            className="hidden sm:inline-flex border-border text-foreground hover:bg-card"
          >
            Sign In
          </Button>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            Start Free Trial
          </Button>
        </div>
      </div>
    </header>
  );
}
