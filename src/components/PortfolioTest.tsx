import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Eye,
  Grid3X3,
  List,
  X
} from "lucide-react";

// Import images
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";

// Import Design Images
import bedroomPdf from "@/assets/Bed wall with Murphy bed and mandir_safale (1)_page-0001.jpg";
import livingroomPdf from "@/assets/LVR WD_TV UNIT_safale  (1)_page-0001.jpg";
import mandirPdf from "@/assets/MANDIR UNIT WD_Safale  (1)_page-0001.jpg";
import kitchenPdf from "@/assets/Page from Sakshi - Kitchen Layout - Ver 05-1(1)_page-0001.jpg";
import sofaPdf from "@/assets/SOFA CUM BED _safle_01 (1)_page-0001.jpg";
import tvunitPdf from "@/assets/TV UNIT WD_SHARMA'S (1)_page-0001.jpg";
import wardrobePdf from "@/assets/WARDROBE_MBR_SHARMA'S (1) (1)_page-0001.jpg";

const PortfolioTest = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<typeof projects[number] | null>(null);

  const projects = [
    {
      id: 1,
      title: "Luxury Apartment Interior",
      category: "residential",
      type: "image" as const,
      image: portfolio1,
      location: "Hiranandani Estate, Thane",
      year: "2024",
      area: "2,200 sq ft"
    },
    {
      id: 2,
      title: "Bedroom Design with Murphy Bed",
      category: "residential",
      type: "image" as const,
      image: bedroomPdf,
      location: "Safale",
      year: "2024",
      area: "180 sq ft"
    },
    {
      id: 3,
      title: "Modern Living Room TV Unit",
      category: "residential",
      type: "image" as const,
      image: livingroomPdf,
      location: "Safale",
      year: "2024",
      area: "400 sq ft"
    },
    {
      id: 4,
      title: "Contemporary Mandir Unit",
      category: "residential",
      type: "image" as const,
      image: mandirPdf,
      location: "Safale",
      year: "2024",
      area: "50 sq ft"
    },
    {
      id: 5,
      title: "Modular Kitchen Layout",
      category: "kitchen",
      type: "image" as const,
      image: kitchenPdf,
      location: "Mumbai",
      year: "2024",
      area: "120 sq ft"
    },
    {
      id: 6,
      title: "Convertible Sofa Bed Design",
      category: "furniture",
      type: "image" as const,
      image: sofaPdf,
      location: "Safale",
      year: "2024",
      area: "100 sq ft"
    },
    {
      id: 7,
      title: "Modern TV Unit Design",
      category: "residential",
      type: "image" as const,
      image: tvunitPdf,
      location: "Mumbai",
      year: "2024",
      area: "150 sq ft"
    },
    {
      id: 8,
      title: "Master Bedroom Wardrobe",
      category: "residential",
      type: "image" as const,
      image: wardrobePdf,
      location: "Mumbai",
      year: "2024",
      area: "200 sq ft"
    }
  ] as const;

  const filters = [
    { id: "all", label: "All Projects", count: projects.length },
    { id: "residential", label: "Residential", count: projects.filter(p => p.category === "residential").length },
    { id: "kitchen", label: "Kitchen", count: projects.filter(p => p.category === "kitchen").length },
    { id: "furniture", label: "Furniture", count: projects.filter(p => p.category === "furniture").length }
  ];

  const filteredProjects = activeFilter === "all"
    ? projects
    : projects.filter(project => project.category === activeFilter);

  return (
    <section className="py-20 px-4 lg:px-8 bg-gray-50" id="portfolio">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">Luxury Interior Design Projects in Mumbai & Thane</h2>
          <p className="text-gray-600 text-lg">
            Explore our portfolio of premium residential and commercial interior design projects across Mumbai Metropolitan Region
          </p>
        </div>

        {/* Filters and Controls */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-12 space-y-4 lg:space-y-0">
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-2">
            {filters.map((filter) => (
              <Button
                key={filter.id}
                variant={activeFilter === filter.id ? "luxury" : "outline"}
                size="sm"
                onClick={() => setActiveFilter(filter.id)}
                className="group relative overflow-hidden"
              >
                <span className="relative z-10">{filter.label}</span>
                <span className={`ml-2 px-2 py-0.5 rounded-full text-xs transition-all duration-300 ${
                  activeFilter === filter.id 
                    ? 'bg-white/20 text-white' 
                    : 'bg-accent text-accent-foreground group-hover:bg-accent-gold group-hover:text-white'
                }`}>
                  {filter.count}
                </span>
                {activeFilter === filter.id && (
                  <div className="absolute inset-0 bg-gradient-gold opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                )}
              </Button>
            ))}
          </div>

          {/* View Controls */}
          <div className="flex items-center space-x-2">
            <Button
              variant={viewMode === "grid" ? "luxury" : "outline"}
              size="sm"
              onClick={() => setViewMode("grid")}
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "luxury" : "outline"}
              size="sm"
              onClick={() => setViewMode("list")}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Projects Grid */}
        <div className={`grid gap-6 ${viewMode === "grid" ? "md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1"}`}>
          {filteredProjects.map((project) => (
            <Card
              key={project.id}
              className="group cursor-pointer overflow-hidden border-0 bg-white shadow-elegant hover:shadow-elegant-hover transition-all duration-300"
              onClick={() => setSelectedProject(project)}
            >
              <CardContent className="p-0">
                <div
                  className="relative aspect-square overflow-hidden"
                  onMouseEnter={() => setHoveredProject(project.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                >
                  <img
                    src={project.image}
                    alt={`${project.title} - Luxury Interior Design by Shweta Interior in ${project.location}`}
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      hoveredProject === project.id ? 'scale-110' : 'scale-100'
                    }`}
                    loading="lazy"
                    width="400"
                    height="400"
                  />
                  <div className={`absolute inset-0 bg-black/60 flex items-center justify-center gap-4 transition-opacity duration-300 ${
                    hoveredProject === project.id ? 'opacity-100' : 'opacity-0'
                  }`}>
                    <Button size="sm" variant="luxury">
                      <Eye className="mr-2 h-4 w-4" />
                      View Project
                    </Button>
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="text-lg font-semibold mb-1 line-clamp-1">{project.title}</h3>
                  <div className="text-sm text-gray-600 space-y-0.5">
                    <p className="line-clamp-1">Location: {project.location}</p>
                    <p>Year: {project.year}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Project Modal */}
        {selectedProject && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg w-full max-w-6xl max-h-[90vh] overflow-hidden">
              <div className="flex justify-between items-center p-6 border-b">
                <h3 className="text-2xl font-semibold">
                  {selectedProject.title}
                </h3>
                <Button variant="ghost" size="icon" onClick={() => setSelectedProject(null)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <div className="grid md:grid-cols-2 gap-8 p-6">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                  <img
                    src={selectedProject.image}
                    alt={`${selectedProject.title} - Luxury Interior Design by Shweta Interior in ${selectedProject.location}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xl font-semibold mb-4">Project Details</h4>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-gray-500">Location</p>
                        <p className="font-medium">{selectedProject.location}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Year</p>
                        <p className="font-medium">{selectedProject.year}</p>
                      </div>
                      {selectedProject.area && (
                        <div>
                          <p className="text-sm text-gray-500">Area</p>
                          <p className="font-medium">{selectedProject.area}</p>
                        </div>
                      )}
                      <div>
                        <p className="text-sm text-gray-500">Category</p>
                        <p className="font-medium capitalize">{selectedProject.category}</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-4">Project Description</h4>
                    <p className="text-gray-600">
                      Experience the epitome of luxury interior design with this {selectedProject.category} project in {selectedProject.location}. 
                      Our team meticulously crafted every detail to create a perfect blend of aesthetics and functionality.
                    </p>
                  </div>
                  <Button variant="luxury" size="lg" className="w-full md:w-auto">
                    Request Similar Design
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default PortfolioTest;
