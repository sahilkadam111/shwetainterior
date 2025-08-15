import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ProjectDialog } from "@/components/ui/project-dialog";
import { 
  ArrowRight, 
  ExternalLink, 
  Heart, 
  Eye,
  Filter,
  Grid3X3,
  List
} from "lucide-react";
import bandraSeaview from "@/assets/Bandra_seaview(1) (1)_page-0001.jpg";
import bedWallSafale from "@/assets/Bed wall with Murphy bed and mandir_safale (1)_page-0001.jpg";
import fullBedSafale from "@/assets/full_Bed_safale_02 (1)_page-0001.jpg";
import tvUnitSafale from "@/assets/LVR WD_TV UNIT_safale  (1)_page-0001.jpg";
import mandirUnitSafale from "@/assets/MANDIR UNIT WD_Safale  (1)_page-0001.jpg";
import sakshiKitchen from "@/assets/Page from Sakshi - Kitchen Layout - Ver 05-1(1)_page-0001.jpg";
import safaleLivingroom from "@/assets/safale_livingroom_(2) (2)_page-0001.jpg";
import sofaCumBed from "@/assets/SOFA CUM BED _safle_01 (1)_page-0001.jpg";
import tvUnitSharma from "@/assets/TV UNIT WD_SHARMA'S (1)_page-0001.jpg";
import wardrobeSharma from "@/assets/WARDROBE_MBR_SHARMA'S (1) (1)_page-0001.jpg";
import wdDesignThane from "@/assets/wd design thane(1)_page-0001.jpg";

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const projects = [
    {
      id: 1,
      title: "Bandra Seaview Apartment",
      category: "residential",
      image: bandraSeaview,
      location: "Bandra, Mumbai",
      year: "2024",
      area: "1,800 sq ft",
      likes: 124,
      views: 2340,
      description: "Luxurious apartment with panoramic sea views and modern interiors"
    },
    {
      id: 2,
      title: "Murphy Bed & Mandir Design",
      category: "residential",
      image: bedWallSafale,
      location: "Safale",
      year: "2024",
      area: "400 sq ft",
      likes: 89,
      views: 1890,
      description: "Space-saving Murphy bed design with integrated Mandir unit"
    },
    {
      id: 3,
      title: "Master Bedroom Design",
      category: "residential",
      image: fullBedSafale,
      location: "Safale",
      year: "2024",
      area: "300 sq ft",
      likes: 156,
      views: 3120,
      description: "Elegant master bedroom with custom storage solutions"
    },
    {
      id: 4,
      title: "Living Room TV Unit",
      category: "residential",
      image: tvUnitSafale,
      location: "Safale",
      year: "2024",
      area: "200 sq ft",
      likes: 203,
      views: 4560,
      description: "Contemporary TV unit with sophisticated storage design"
    },
    {
      id: 5,
      title: "Traditional Mandir Unit",
      category: "residential",
      image: mandirUnitSafale,
      location: "Safale",
      year: "2024",
      area: "100 sq ft",
      likes: 167,
      views: 2890,
      description: "Beautifully crafted Mandir unit with traditional elements"
    },
    {
      id: 6,
      title: "Modern Kitchen Design",
      category: "kitchen",
      image: sakshiKitchen,
      location: "Mumbai",
      year: "2024",
      area: "250 sq ft",
      likes: 145,
      views: 2100,
      description: "Contemporary kitchen with optimal space utilization"
    },
    {
      id: 7,
      title: "Living Room Interior",
      category: "residential",
      image: safaleLivingroom,
      location: "Safale",
      year: "2024",
      area: "400 sq ft",
      likes: 178,
      views: 3450,
      description: "Spacious living room with modern aesthetics"
    },
    {
      id: 8,
      title: "Convertible Sofa Bed",
      category: "furniture",
      image: sofaCumBed,
      location: "Safale",
      year: "2024",
      area: "120 sq ft",
      likes: 134,
      views: 2670,
      description: "Multi-functional sofa bed design for space efficiency"
    },
    {
      id: 9,
      title: "Premium TV Unit Design",
      category: "residential",
      image: tvUnitSharma,
      location: "Mumbai",
      year: "2024",
      area: "180 sq ft",
      likes: 198,
      views: 3890,
      description: "Luxury TV unit with premium finishes"
    },
    {
      id: 10,
      title: "Master Bedroom Wardrobe",
      category: "residential",
      image: wardrobeSharma,
      location: "Mumbai",
      year: "2024",
      area: "250 sq ft",
      likes: 167,
      views: 3120,
      description: "Custom wardrobe design with maximum storage"
    },
    {
      id: 11,
      title: "Modern Home Design",
      category: "residential",
      image: wdDesignThane,
      location: "Thane",
      year: "2024",
      area: "1,500 sq ft",
      likes: 223,
      views: 4560,
      description: "Complete home interior with contemporary design"
    }
  ];

  const filters = [
    { id: "all", label: "All Projects", count: projects.length },
    { id: "residential", label: "Residential", count: projects.filter(p => p.category === "residential").length },
    { id: "kitchen", label: "Kitchen", count: projects.filter(p => p.category === "kitchen").length },
    { id: "furniture", label: "Furniture", count: projects.filter(p => p.category === "furniture").length },
    { id: "hospitality", label: "Hospitality", count: projects.filter(p => p.category === "hospitality").length }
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
        <div className={`grid gap-8 ${
          viewMode === "grid" 
            ? "md:grid-cols-2 lg:grid-cols-3" 
            : "grid-cols-1 max-w-4xl mx-auto"
        }`}>
          {filteredProjects.map((project, index) => (
            <Card 
              key={project.id}
              className="group overflow-hidden border-0 shadow-elegant hover:shadow-luxury transition-all duration-500 hover:-translate-y-2 bg-white"
              style={{ animationDelay: `${index * 100}ms` }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className={`w-full transition-all duration-700 group-hover:scale-110 ${
                    viewMode === "grid" ? "h-64" : "h-80"
                  } object-cover`}
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-overlay opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="absolute inset-0 flex items-center justify-center space-x-4">
                    <Button 
                      variant="hero" 
                      size="sm"
                      className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500"
                      onClick={() => {
                        setSelectedProject(project);
                        setDialogOpen(true);
                      }}
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      View Project
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500"
                      style={{ transitionDelay: '100ms' }}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Project Stats */}
                <div className="absolute top-4 right-4 space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg px-3 py-1 text-white text-sm flex items-center">
                    <Heart className="h-3 w-3 mr-1" />
                    {project.likes}
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg px-3 py-1 text-white text-sm flex items-center">
                    <Eye className="h-3 w-3 mr-1" />
                    {project.views}
                  </div>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-gradient-gold text-white text-xs font-medium px-3 py-1 rounded-full uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>
              </div>

              <CardContent className="p-6">
                <div className={`${viewMode === "list" ? "flex justify-between items-start" : ""}`}>
                  <div className={viewMode === "list" ? "flex-1" : ""}>
                    <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                    
                    <div className={`space-y-2 ${viewMode === "list" ? "grid grid-cols-2 gap-4" : ""}`}>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Location:</span>
                        <span className="font-medium">{project.location}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Year:</span>
                        <span className="font-medium">{project.year}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Area:</span>
                        <span className="font-medium">{project.area}</span>
                      </div>
                    </div>
                  </div>

                  {viewMode === "list" && (
                    <div className="ml-6 flex flex-col space-y-2">
                      <Button 
                        variant="luxury" 
                        size="sm"
                        onClick={() => {
                          setSelectedProject(project);
                          setDialogOpen(true);
                        }}
                      >
                        View Details
                      </Button>
                      <Button variant="outline" size="sm">
                        <Heart className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </div>

                {viewMode === "grid" && (
                  <div className="pt-4 border-t border-border mt-4">
                    <Button 
                      variant="ghost" 
                      className="w-full justify-between group-hover:text-primary"
                      onClick={() => {
                        setSelectedProject(project);
                        setDialogOpen(true);
                      }}
                    >
                      View Project Details
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12 animate-fade-in">
          <Button variant="outline" size="lg" className="group">
            Load More Projects
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>

        {/* Project Dialog */}
        <ProjectDialog
          project={selectedProject}
          open={dialogOpen}
          onOpenChange={setDialogOpen}
        />

      </div>
    </section>
  );
};

export default Portfolio;