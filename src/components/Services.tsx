import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Layers,
  CookingPot,
  Bath,
  ArrowRight, 
  CheckCircle,
  Star,
  Clock,
  Ruler
} from "lucide-react";
import serviceLiving from "@/assets/service-living.jpg";
import serviceKitchen from "@/assets/service-kitchen.jpg";
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";

const Services = () => {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      id: 0,
      icon: Layers,
      title: "Home Decor & Interior Design (2D/3D)",
      description: "Comprehensive design from 2D plans to realistic 3D visualizations.",
      image: serviceLiving,
      features: [
        "Conceptual Design",
        "2D Floor Plans & Layouts",
        "Photorealistic 3D Renders",
        "Virtual Walkthroughs"
      ],
      price: "Project-based",
      duration: "Varies"
    },
    {
      id: 1,
      icon: Ruler,
      title: "Renovation Consultant",
      description: "Expert guidance to manage and execute your renovation projects seamlessly.",
      image: portfolio1,
      features: [
        "Project Planning",
        "Budget Management",
        "Vendor Coordination",
        "Quality Assurance"
      ],
      price: "Consultation-based",
      duration: "Flexible"
    },
    {
      id: 2,
      icon: CookingPot,
      title: "Modular Kitchen",
      description: "Design and install modern, functional, and stylish modular kitchens.",
      image: serviceKitchen,
      features: [
        "Custom Layouts",
        "Ergonomic Design",
        "Premium Materials",
        "Smart Storage Solutions"
      ],
      price: "Starting from ₹2,00,000",
      duration: "6-10 weeks"
    },
    {
      id: 3,
      icon: Bath,
      title: "Bathroom Design",
      description: "Create a personal spa with our bespoke and luxurious bathroom designs.",
      image: portfolio2,
      features: [
        "Modern Fixtures",
        "Luxury Tiling",
        "Smart Water Solutions",
        "Ambient Lighting"
      ],
      price: "Starting from ₹50,000",
      duration: "3-5 weeks"
    }
  ];

  return (
          <section className="py-20 px-4 lg:px-8" id="services">
        <div className="container mx-auto">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Premium Interior Design Services in Mumbai & Thane</h2>
            <p className="text-gray-600 text-lg">
              Luxury interior design solutions customized for modern Mumbai & Thane homes and offices
            </p>
          </div>

        {/* Featured Services */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Service Cards */}
          <div className="space-y-6">
            {services.map((service, index) => (
              <Card 
                key={service.id}
                className={`group cursor-pointer transition-all duration-500 hover:shadow-luxury border-2 ${
                  activeService === index 
                    ? 'border-accent-gold shadow-gold scale-105' 
                    : 'border-transparent hover:border-accent-gold/30'
                }`}
                onClick={() => setActiveService(index)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-xl transition-all duration-300 ${
                      activeService === index 
                        ? 'bg-gradient-gold text-white' 
                        : 'bg-accent text-accent-foreground group-hover:bg-gradient-gold group-hover:text-white'
                    }`}>
                      <service.icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        {service.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Star className="h-4 w-4 mr-1 text-accent-gold" />
                            {service.price}
                          </div>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Clock className="h-4 w-4 mr-1" />
                            {service.duration}
                          </div>
                        </div>
                        <ArrowRight className={`h-5 w-5 transition-all duration-300 ${
                          activeService === index 
                            ? 'text-accent-gold translate-x-1' 
                            : 'text-muted-foreground group-hover:text-accent-gold group-hover:translate-x-1'
                        }`} />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Service Details */}
          <div className="relative">
            <div className="sticky top-8">
              <div className="relative overflow-hidden rounded-3xl shadow-luxury group">
                <img 
                  src={services[activeService].image} 
                  alt={services[activeService].title}
                  className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Overlay Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <h4 className="text-xl font-semibold mb-3">What's Included:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {services[activeService].features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-accent-gold flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating Action */}
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <Button variant="hero" size="sm">
                    Learn More
                  </Button>
                </div>
              </div>

              {/* Stats */}
              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-white rounded-xl shadow-elegant">
                  <div className="text-2xl font-bold text-primary">95%</div>
                  <div className="text-sm text-muted-foreground">On Time</div>
                </div>
                <div className="text-center p-4 bg-white rounded-xl shadow-elegant">
                  <div className="text-2xl font-bold text-primary">100+</div>
                  <div className="text-sm text-muted-foreground">Projects</div>
                </div>
                <div className="text-center p-4 bg-white rounded-xl shadow-elegant">
                  <div className="text-2xl font-bold text-primary">4.9★</div>
                  <div className="text-sm text-muted-foreground">Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>



      </div>
    </section>
  );
};

export default Services;