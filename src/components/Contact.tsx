import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { toast } from "./ui/use-toast";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel";
import { submitFormToGoogleSheets } from "../utils/formSubmission";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send,
  CheckCircle,
  Star,
  Calendar,
  ArrowRight,
  Loader2,
  MessageCircle
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    budget: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const result = await submitFormToGoogleSheets(formData);
      
      if (result.success) {
        setIsSubmitted(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "",
          budget: "",
          message: ""
        });
        toast({
          title: "Success!",
          description: "Your message has been sent successfully.",
          variant: "default",
        });
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to send message",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  interface EmailClient {
    name: string;
    url: string;
  }

  interface ContactInfo {
    icon: React.ElementType;
    title: string;
    value: string;
    description: string;
    emailClients?: EmailClient[];
    whatsapp?: boolean;
  }

  const contactInfo: ContactInfo[] = [
    {
      icon: Phone,
      title: "Call Us",
      value: "+91 9867845944 / +91 7678006974",
      description: "Mon-Fri 9AM-6PM PST"
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      value: "+91 7678006974",
      description: "Chat with us instantly",
      whatsapp: true
    },
    {
      icon: Mail,
      title: "Email Us",
      value: "support@shwetainteriors.in",
      description: "We'll respond within 24 hours",
      emailClients: [
        {
          name: "Gmail",
          url: "https://mail.google.com/mail/?view=cm&fs=1&to=support@shwetainteriors.in&su=Inquiry%20for%20Interior%20Design%20Services"
        },
        {
          name: "Outlook",
          url: "https://outlook.live.com/mail/0/deeplink/compose?to=support@shwetainteriors.in&subject=Inquiry%20for%20Interior%20Design%20Services"
        },
        {
          name: "Default Mail",
          url: "mailto:support@shwetainteriors.in?subject=Inquiry%20for%20Interior%20Design%20Services"
        }
      ]
    },
    {
      icon: MapPin,
      title: "Visit Our Studio",
      value: "Kisan Nagar No.2, Wagle Estate, Thane West",
      description: "By appointment only"
    },
    {
      icon: Clock,
      title: "Business Hours",
      value: "Mon-Fri: 9AM-6PM",
      description: "Weekends by appointment"
    }
  ];

  const services = [
    "Interior Design (2D/3D)",
    "Renovation Consultant",
    "Modular Kitchens",
    "Bathroom Design",
  ];

  const budgetRanges = [
    "Under ₹1,00,000",
    "₹1,00,000 - ₹2,50,000",
    "₹2,50,000 - ₹5,00,000",
    "₹5,00,000 - ₹10,00,000",
    "Over ₹10,00,000"
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      initials: "PS",
      review: "Incredibly talented team. They understood our vision and delivered a home that feels both luxurious and personal.",
      rating: 5,
    },
    {
      name: "Rohan Mehta",
      initials: "RM",
      review: "The professionalism and creativity are unmatched. Our new office is a source of inspiration. Highly recommended!",
      rating: 5,
    },
    {
      name: "Anjali Singh",
      initials: "AS",
      review: "A seamless process from start to finish. The attention to detail in our modular kitchen is phenomenal. We couldn't be happier.",
      rating: 5,
    },
    {
      name: "Rahul Verma",
      initials: "RV",
      review: "Outstanding attention to detail and exceptional service. The team made our dream home a reality.",
      rating: 5,
    },
    {
      name: "Sneha Patel",
      initials: "SP",
      review: "Their innovative designs and professional approach transformed our space beyond expectations.",
      rating: 5,
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <p className="text-accent-gold text-sm font-medium uppercase tracking-wider mb-4">
            Get In Touch
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Let&apos;s Create Something
            <span className="block bg-gradient-gold bg-clip-text text-transparent">
              Extraordinary
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Ready to transform your space? Get in touch with our design experts 
            for a personalized consultation and bring your vision to life.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            {/* Contact Cards */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <Card 
                  key={index}
                  className="group hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 border-0 bg-white"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-gradient-gold text-white p-3 rounded-xl group-hover:scale-110 transition-transform duration-300">
                        <info.icon className="h-5 w-5" />
                      </div>
                      <div className="w-full">
                        <h3 className="font-semibold text-foreground mb-1">{info.title}</h3>
                        {info.whatsapp ? (
                          <a
                            href={`https://wa.me/917678006974`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary font-medium mb-1 hover:text-accent-gold transition-colors duration-300 flex items-center gap-2"
                          >
                            {info.value}
                            <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full">Chat Now</span>
                          </a>
                        ) : (
                          <p className="text-primary font-medium mb-1">{info.value}</p>
                        )}
                        <p className="text-sm text-muted-foreground mb-2">{info.description}</p>
                        {info.emailClients && (
                          <div className="flex flex-wrap gap-2 mt-2">
                            {info.emailClients.map((client, idx) => (
                              <a
                                key={idx}
                                href={client.url}
                                target={client.name !== 'Default Mail' ? '_blank' : undefined}
                                rel={client.name !== 'Default Mail' ? 'noopener noreferrer' : undefined}
                                className="inline-flex items-center px-3 py-1 text-sm bg-gradient-gold text-white rounded-full hover:opacity-90 transition-opacity"
                              >
                                {client.name}
                                <ArrowRight className="ml-1 h-3 w-3" />
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-luxury border-0 bg-white overflow-hidden">
              <CardContent className="p-0">
                {isSubmitted ? (
                  <div className="text-center py-16 px-8 animate-scale-up bg-gradient-to-br from-white to-gray-50">
                    <div className="w-20 h-20 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-semibold text-foreground mb-3">Thank You!</h3>
                    <p className="text-muted-foreground mb-8 text-lg">
                      We've received your message and will get back to you within 24 hours.
                    </p>
                    <Button onClick={() => setIsSubmitted(false)}>
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="grid lg:grid-cols-2 gap-0">
                    <div className="p-8 space-y-6 bg-gradient-to-br from-white to-gray-50">
                      <div className="mb-6">
                        <h3 className="text-lg font-semibold text-foreground mb-2">Contact Information</h3>
                        <p className="text-sm text-muted-foreground">
                          Please provide your contact details marked with <span className="text-red-500">*</span>
                        </p>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground flex items-center gap-1">
                          Full Name
                          <span className="text-red-500">*</span>
                          <span className="text-xs text-muted-foreground ml-1">(Required)</span>
                        </label>
                        <Input
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          required
                          className="h-12 rounded-xl transition-all duration-300 focus:shadow-elegant"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground flex items-center gap-1">
                          Email Address
                          <span className="text-red-500">*</span>
                          <span className="text-xs text-muted-foreground ml-1">(Required)</span>
                        </label>
                        <Input
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Enter your email"
                          required
                          className="h-12 rounded-xl transition-all duration-300 focus:shadow-elegant"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground flex items-center gap-1">
                          Phone Number
                          <span className="text-red-500">*</span>
                          <span className="text-xs text-muted-foreground ml-1">(Required)</span>
                        </label>
                        <div className="relative">
                          <Input
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Enter your phone number"
                            required
                            className="h-12 rounded-xl transition-all duration-300 focus:shadow-elegant pr-[120px]"
                          />
                          <a
                            href="https://wa.me/917678006974"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center gap-2 px-3 py-1.5 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                          >
                            <MessageCircle className="h-4 w-4" />
                            <span className="text-xs font-medium">WhatsApp</span>
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="p-8 space-y-6 bg-white">
                      <div className="mb-6">
                        <h3 className="text-lg font-semibold text-foreground mb-2">Project Information</h3>
                        <p className="text-sm text-muted-foreground">Additional project details (optional)</p>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground flex items-center gap-1">
                          Service Interest
                          <span className="text-xs text-muted-foreground ml-1">(Optional)</span>
                        </label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="h-12 w-full px-4 rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-300"
                        >
                          <option value="">Select the service you're interested in</option>
                          {services.map((service) => (
                            <option key={service} value={service}>{service}</option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground flex items-center gap-1">
                          Estimated Budget
                          <span className="text-xs text-muted-foreground ml-1">(Optional)</span>
                        </label>
                        <select
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          className="h-12 w-full px-4 rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-300"
                        >
                          <option value="">Select your budget range</option>
                          {budgetRanges.map((range) => (
                            <option key={range} value={range}>{range}</option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground flex items-center gap-1">
                          Project Details
                          <span className="text-xs text-muted-foreground ml-1">(Optional)</span>
                        </label>
                        <Textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Share your vision, requirements, timeline, and any specific preferences..."
                          rows={4}
                          className="rounded-xl transition-all duration-300 focus:shadow-elegant resize-none"
                        />
                      </div>

                      <div className="pt-6">
                        <div className="p-4 bg-gray-50 rounded-xl mb-6">
                          <p className="text-sm text-muted-foreground">
                            <span className="text-foreground font-medium">Before submitting:</span> Please ensure all required fields (<span className="text-red-500">*</span>) are filled correctly. We'll get back to you within 24 hours.
                          </p>
                        </div>

                        <Button 
                          type="submit" 
                          className="w-full group h-12 rounded-xl"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              Sending your request...
                            </>
                          ) : (
                            <>
                              Submit Project Request
                              <Send className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </>
                          )}
                        </Button>

                        <p className="text-xs text-muted-foreground text-center mt-4">
                          By submitting this form, you agree to our <span className="text-primary hover:underline cursor-pointer">privacy policy</span> and <span className="text-primary hover:underline cursor-pointer">terms of service</span>.
                        </p>
                      </div>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="mt-20 animate-fade-in">
          <div className="text-center mb-12">
            <p className="text-accent-gold text-sm font-medium uppercase tracking-wider mb-4">
              Testimonials
            </p>
            <h3 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Words from Our Satisfied Clients
            </h3>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover what our clients have to say about their journey with us
            </p>
          </div>
          <div className="relative">
            <Carousel
              opts={{
                align: "start",
                loop: true,
                dragFree: true,
                containScroll: "trimSnaps"
              }}
              className="w-full max-w-4xl mx-auto"
            >
              <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 transition-opacity duration-300">
                  <div className="p-1 h-full">
                    <Card className="bg-white border-0 shadow-elegant h-full flex flex-col transform transition-all duration-500 hover:scale-105" 
                          style={{ animationDelay: `${index * 150}ms` }}>
                      <CardContent className="p-6 flex flex-col flex-grow">
                        <div className="flex mb-3">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 text-accent-gold fill-current" />
                          ))}
                        </div>
                        <blockquote className="text-muted-foreground text-sm mb-4 italic flex-grow">
                          "{testimonial.review}"
                        </blockquote>
                        <div className="flex items-center space-x-3 mt-auto">
                          <div className="w-10 h-10 bg-gradient-gold text-white rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-sm font-semibold">{testimonial.initials}</span>
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{testimonial.name}</p>
                            <p className="text-xs text-accent-gold">Verified Client</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute -left-12 top-1/2 transform -translate-y-1/2 bg-gradient-gold text-white hover:bg-accent-gold hover:text-white transition-all duration-300" />
            <CarouselNext className="absolute -right-12 top-1/2 transform -translate-y-1/2 bg-gradient-gold text-white hover:bg-accent-gold hover:text-white transition-all duration-300" />
            </Carousel>
          </div>
        </div>

        {/* Map & Address Section */}
        <div className="mt-20 grid lg:grid-cols-2 gap-12 items-stretch animate-fade-in">
          {/* Map Section */}
          <div className="overflow-hidden rounded-3xl shadow-luxury border-2 border-accent-gold/20 h-[450px] lg:h-auto">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d120557.53704444544!2d72.90270354999999!3d19.205302899999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sGala%20No.%2029%2F2%2C%20Near%20M.S.E.B.%20Office%2C%20Kisan%20Nagar%20No.2%2C%20Wagle%20Eastate%2C%20Thane%20West%20%3A%20-400604!5e0!3m2!1sen!2sin!4v1692157149449!5m2!1sen!2sin"
              width="100%" 
              height="100%" 
              style={{border:0}} 
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Shweta Interior Location"
              className="hover:opacity-90 transition-opacity duration-300"
            />
          </div>

          {/* Address Card */}
          <Card className="bg-white border-0 shadow-elegant flex flex-col">
            <CardContent className="p-8 flex flex-col justify-center items-center text-center flex-grow">
              <div className="w-16 h-16 bg-gradient-gold text-white rounded-full flex items-center justify-center mb-6">
                <MapPin className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">Visit Our Studio</h3>
              <p className="text-muted-foreground mb-6 max-w-xs">
                Gala No. 29/2, Near M.S.E.B. Office, Kisan Nagar No.2, Wagle Estate, Thane West - 400604
              </p>
              <a 
                href="https://www.google.com/maps/search/Gala+No.+29%2F2,+Near+M.S.E.B.+Office,+Kisan+Nagar+No.2,+Wagle+Eastate,+Thane+West+:+-400604/@19.2053029,72.9027035,12z" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-gradient-gold text-white rounded-md hover:opacity-90 transition-all duration-300 group"
              >
                Get Directions
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;