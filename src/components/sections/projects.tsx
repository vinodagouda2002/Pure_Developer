import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Github, ExternalLink } from 'lucide-react';

export function Projects() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Featured Projects</h2>
        <p className="mx-auto mt-2 max-w-[600px] text-muted-foreground md:text-lg">
          Here are some of the projects we're proud to have worked on.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const placeholder = PlaceHolderImages.find(p => p.id === project.image);
          return (
            <Card key={project.title} className="flex flex-col overflow-hidden">
              <CardHeader>
                {placeholder && (
                  <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                    <Image
                      src={placeholder.imageUrl}
                      alt={project.title}
                      fill
                      className="object-cover"
                      data-ai-hint={placeholder.imageHint}
                    />
                  </div>
                )}
                <CardTitle className="mt-4">{project.title}</CardTitle>
                <div className="flex flex-wrap gap-1 pt-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary">{tech}</Badge>
                  ))}
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{project.description}</CardDescription>
              </CardContent>
              <CardFooter className="flex justify-start gap-2">
                <Button variant="outline" asChild size="sm">
                  <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" /> GitHub
                  </a>
                </Button>
                {project.liveDemoLink && (
                  <Button variant="outline" asChild size="sm">
                    <a href={project.liveDemoLink} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                    </a>
                  </Button>
                )}
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
