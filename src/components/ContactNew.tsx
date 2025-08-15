import React, { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { toast } from "./ui/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { submitFormToGoogleSheets } from "../utils/formSubmission";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send,
  CheckCircle,
  ArrowRight,
  Loader2,
  MessageCircle
} from "lucide-react";

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
}

const ContactNew: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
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

  const contactInfo = [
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
      description: "We'll respond within 24 hours"
    },
    {
      icon: MapPin,
      title: "Visit Our Studio",
      value: "Wagle Industrial Estate, Thane West",
      description: "By appointment only"
    },
    {
      icon: Clock,
      title: "Business Hours",
      value: "Mon-Fri: 9AM-6PM",
      description: "Weekends by appointment"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Let's Create Something
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-amber-500 to-orange-600">
              Extraordinary
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Ready to transform your space? Get in touch with our design experts 
            for a personalized consultation and bring your vision to life.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white p-3 rounded-xl group-hover:scale-110 transition-transform duration-300">
                        <info.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">{info.title}</h3>
                        {info.whatsapp ? (
                          <a
                            href={`https://wa.me/917678006974`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-800 hover:text-amber-600 transition-colors flex items-center gap-2"
                          >
                            {info.value}
                            <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full">
                              Chat Now
                            </span>
                          </a>
                        ) : (
                          <p className="text-gray-800">{info.value}</p>
                        )}
                        <p className="text-sm text-gray-500">{info.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="text-center p-12 bg-white rounded-2xl shadow-lg"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="w-20 h-20 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <CheckCircle className="h-10 w-10 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-3">Thank You!</h3>
                  <p className="text-gray-600 mb-8 text-lg">
                    We've received your message and will get back to you within 24 hours.
                  </p>
                  <Button
                    onClick={() => setIsSubmitted(false)}
                    className="bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:from-amber-600 hover:to-orange-700 transition-all duration-300"
                  >
                    Send Another Message
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Card className="overflow-hidden">
                    <CardContent className="p-0">
                      <form onSubmit={handleSubmit} className="grid lg:grid-cols-2 gap-0">
                        <div className="p-8 space-y-6 bg-gradient-to-br from-white to-gray-50">
                          <div className="mb-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                              Contact Information
                            </h3>
                            <p className="text-sm text-gray-500">
                              Please provide your contact details
                            </p>
                          </div>

                          <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-900">
                              Full Name <span className="text-red-500">*</span>
                            </label>
                            <Input
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              required
                              className="h-12 rounded-xl focus:ring-2 focus:ring-amber-500 transition-all"
                              placeholder="Enter your full name"
                            />
                          </div>

                          <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-900">
                              Email Address <span className="text-red-500">*</span>
                            </label>
                            <Input
                              name="email"
                              type="email"
                              value={formData.email}
                              onChange={handleChange}
                              required
                              className="h-12 rounded-xl focus:ring-2 focus:ring-amber-500 transition-all"
                              placeholder="Enter your email"
                            />
                          </div>

                          <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-900">
                              Phone Number <span className="text-red-500">*</span>
                            </label>
                            <Input
                              name="phone"
                              type="tel"
                              value={formData.phone}
                              onChange={handleChange}
                              required
                              className="h-12 rounded-xl focus:ring-2 focus:ring-amber-500 transition-all"
                              placeholder="Enter your phone number"
                            />
                          </div>
                        </div>

                        <div className="p-8 space-y-6 bg-white">
                          <div className="mb-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                              Project Details
                            </h3>
                            <p className="text-sm text-gray-500">
                              Tell us about your project
                            </p>
                          </div>

                          <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-900">
                              Service Interest
                            </label>
                            <select
                              name="service"
                              value={formData.service}
                              onChange={handleChange}
                              className="w-full h-12 rounded-xl border-gray-300 focus:ring-2 focus:ring-amber-500 transition-all"
                            >
                              <option value="">Select a service</option>
                              {services.map((service) => (
                                <option key={service} value={service}>
                                  {service}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-900">
                              Budget Range
                            </label>
                            <select
                              name="budget"
                              value={formData.budget}
                              onChange={handleChange}
                              className="w-full h-12 rounded-xl border-gray-300 focus:ring-2 focus:ring-amber-500 transition-all"
                            >
                              <option value="">Select your budget</option>
                              {budgetRanges.map((range) => (
                                <option key={range} value={range}>
                                  {range}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-900">
                              Message
                            </label>
                            <Textarea
                              name="message"
                              value={formData.message}
                              onChange={handleChange}
                              className="rounded-xl focus:ring-2 focus:ring-amber-500 transition-all min-h-[120px]"
                              placeholder="Tell us about your project requirements..."
                            />
                          </div>

                          <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full h-12 bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:from-amber-600 hover:to-orange-700 rounded-xl transition-all duration-300"
                          >
                            {isSubmitting ? (
                              <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Sending...
                              </>
                            ) : (
                              <>
                                Send Message
                                <Send className="ml-2 h-4 w-4" />
                              </>
                            )}
                          </Button>
                        </div>
                      </form>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactNew;
