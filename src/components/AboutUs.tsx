import type { FC } from "react";
import sharadImg from "@/assets/Sharad  Wadhawal.jpg";
import siddhikeshImg from "@/assets/Siddhikesh Wadhawal.jpg";

const AboutUs = () => {
  const visionaries = [
    {
      name: "Sharad Wadhawal",
      role: "Founder & Principal Designer",
      image: sharadImg,
      description: "With over 18 years of experience in interior design and architecture, Sharad leads our creative vision and ensures every project meets our high standards of excellence."
    },
    {
      name: "Siddhikesh Wadhawal",
      role: "Creative Director",
      image: siddhikeshImg,
      description: "Bringing fresh perspectives and innovative design solutions, Siddhikesh specializes in blending contemporary aesthetics with timeless elegance."
    }
  ];

  return (
    <section id="about" className="py-20 px-4 lg:px-8 bg-gray-50">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">Our Visionaries</h2>
          <p className="text-gray-600 text-lg">
            Meet the creative minds behind Shweta Interior's exceptional designs and transformative spaces
          </p>
        </div>

        {/* Visionaries Grid */}
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {visionaries.map((visionary, index) => (
            <div 
              key={visionary.name}
              className="flex flex-col items-center text-center group"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="relative mb-6">
                {/* Profile Image */}
                <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-luxury relative z-10">
                  <img
                    src={visionary.image}
                    alt={visionary.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                {/* Decorative Circle */}
                <div className="absolute inset-0 rounded-full bg-gradient-gold opacity-10 group-hover:opacity-20 transition-opacity duration-500 transform group-hover:scale-110"></div>
              </div>

              <h3 className="text-2xl font-bold mb-2 text-foreground">{visionary.name}</h3>
              <p className="text-accent-gold font-medium mb-4">{visionary.role}</p>
              <p className="text-muted-foreground max-w-sm">{visionary.description}</p>
            </div>
          ))}
        </div>

        {/* Values and Mission */}
        <div className="mt-20 text-center max-w-3xl mx-auto">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-muted-foreground">
                To create exceptional living spaces that inspire and enhance the quality of life for our clients through innovative design, superior craftsmanship, and unwavering attention to detail.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-muted-foreground">
                To be the most trusted and sought-after interior design firm in Mumbai and Thane, known for transforming spaces into personalized sanctuaries that reflect our clients' aspirations and lifestyle.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
