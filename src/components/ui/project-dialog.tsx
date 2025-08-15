import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface ProjectDialogProps {
  project: {
    title: string;
    description: string;
    image: string;
    category: string;
    location: string;
    year: string;
    area: string;
  } | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProjectDialog({ project, open, onOpenChange }: ProjectDialogProps) {
  if (!project) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{project.title}</DialogTitle>
          <DialogDescription>
            {project.category} Project in {project.location}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-8">
          {/* Project Image */}
          <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-lg">
            <img
              src={project.image}
              alt={project.title}
              className="object-cover w-full h-full"
            />
          </AspectRatio>

          {/* Project Details */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <h4 className="font-medium text-foreground">Location</h4>
              <p className="text-muted-foreground">{project.location}</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-foreground">Year</h4>
              <p className="text-muted-foreground">{project.year}</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-foreground">Area</h4>
              <p className="text-muted-foreground">{project.area}</p>
            </div>
          </div>

          {/* Project Description */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">About this Project</h3>
            <p className="text-muted-foreground leading-relaxed">
              {project.description}
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
