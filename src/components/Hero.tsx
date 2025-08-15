import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Star, Users, Award, Home } from "lucide-react";
import heroImage from "@/assets/hero-interior.jpg";

const easeOutExpo = (t: number): number => {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
};

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Transform Your Space Into",
      highlight: "Luxury Living",
      subtitle: "Award-winning interior design that reflects your style and enhances your lifestyle",
    },
    {
      title: "Create Timeless",
      highlight: "Elegant Interiors",
      subtitle: "Where sophistication meets comfort in every room we design",
    },
    {
      title: "Experience Premium",
      highlight: "Design Excellence",
      subtitle: "Bringing your vision to life with unmatched attention to detail",
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const AnimatedNumber = ({ value, suffix = "", decimals = 0 }) => {
    const [displayValue, setDisplayValue] = useState(0);
    const animationRef = useRef<number>();
    const startTime = useRef<number>();
    const endValue = parseFloat(value);
    const duration = 2000; // Animation duration in milliseconds

    useEffect(() => {
      const animate = (timestamp: number) => {
        if (!startTime.current) startTime.current = timestamp;
        const progress = Math.min((timestamp - startTime.current) / duration, 1);
        const currentValue = endValue * easeOutExpo(progress);
        
        setDisplayValue(currentValue);

        if (progress < 1) {
          animationRef.current = requestAnimationFrame(animate);
        }
      };

      animationRef.current = requestAnimationFrame(animate);

      return () => {
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      };
    }, [endValue]);

    return (
      <span>
        {decimals === 0 
          ? Math.floor(displayValue)
          : displayValue.toFixed(decimals)}
        {suffix}
      </span>
    );
  };

  const stats = [
    { icon: Home, number: 500, suffix: "+", label: "Projects Completed", decimals: 0 },
    { icon: Award, number: 18, suffix: "+", label: "Years Experience", decimals: 0 },
    { icon: Star, number: 4.9, suffix: "", label: "Client Rating", decimals: 1 }
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat animate-scale-up"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/40 to-transparent"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 right-20 opacity-20 animate-float">
        <div className="w-32 h-32 rounded-full bg-gradient-gold blur-xl"></div>
      </div>
      <div className="absolute bottom-40 left-10 opacity-10 animate-float" style={{ animationDelay: '2s' }}>
        <div className="w-24 h-24 rounded-full bg-accent-gold blur-lg"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            {/* Animated Text */}
            <div className="space-y-4">
              <div className="overflow-hidden">
                <p className="text-accent-gold text-sm font-medium uppercase tracking-wider animate-slide-up">
                  Premium Interior Design
                </p>
              </div>
              
              <div className="overflow-hidden">
                <h1 className="font-display text-5xl lg:text-7xl font-bold text-white leading-tight animate-slide-up" style={{ animationDelay: '200ms' }}>
                  {slides[currentSlide].title}
                  <span className="block bg-gradient-gold bg-clip-text text-transparent animate-gradient-x">
                    {slides[currentSlide].highlight}
                  </span>
                </h1>
              </div>

              <div className="overflow-hidden">
                <p className="text-white/80 text-lg lg:text-xl max-w-xl animate-slide-up" style={{ animationDelay: '400ms' }}>
                  {slides[currentSlide].subtitle}
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="flex flex-wrap gap-4 animate-slide-up" style={{ animationDelay: '600ms' }}>
              <Button 
                variant="outline" 
                size="lg" 
                className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 group"
                onClick={() => {
                  const portfolioSection = document.getElementById('portfolio');
                  if (portfolioSection) {
                    portfolioSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Portfolio
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-8 animate-fade-in" style={{ animationDelay: '800ms' }}>
              {stats.map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="flex justify-center mb-2">
                    <stat.icon className="h-8 w-8 text-accent-gold group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="text-2xl font-bold text-white">
                    <AnimatedNumber value={stat.number} suffix={stat.suffix} decimals={stat.decimals} />
                  </div>
                  <div className="text-white/60 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Elements */}
          <div className="relative animate-fade-in" style={{ animationDelay: '1000ms' }}>
            <div className="relative">
              {/* Main Feature Card */}
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 shadow-luxury border border-white/20">
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-white">Why Choose Shweta Interior?</h3>
                  <div className="space-y-4">
                    {[
                      "Personalized Design Solutions",
                      "Premium Quality Materials",
                      "Expert Project Management",
                      "Lifetime Design Support"
                    ].map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-accent-gold rounded-full"></div>
                        <span className="text-white/80">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-12 h-1 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-accent-gold' 
                : 'bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;