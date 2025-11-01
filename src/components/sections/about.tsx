import { Badge } from "@/components/ui/badge";

const skills = [
  'React.js',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Full-Stack Development',
  'UI/UX Principles',
  'State Management',
  'API Integration'
];

export function About() {
  return (
    <div className="grid gap-8 md:grid-cols-2 md:gap-12">
      <div className="space-y-4">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">About Pure Developers</h2>
        <p className="text-muted-foreground md:text-lg">
          At Pure Developers, we specialize in building responsive, user-centric web applications that drive results. With a strong foundation in JavaScript (ES6+), responsive design principles, and modern component-based architecture, we deliver scalable UI components and intuitive user experiences.
        </p>
        <p className="text-muted-foreground md:text-lg">
          Our expertise spans the entire development lifecycle, from initial concept and UI/UX design to backend development and deployment. We are committed to writing clean, maintainable code and leveraging the latest technologies to create solutions that are not only powerful but also elegant and efficient.
        </p>
      </div>
      <div className="space-y-4">
         <h3 className="text-2xl font-bold tracking-tight">Our Core Expertise</h3>
         <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <Badge key={skill} variant="secondary" className="px-3 py-1 text-sm">
                {skill}
              </Badge>
            ))}
         </div>
         <p className="text-muted-foreground">
          We are active learners, constantly staying updated with the latest ecosystem changes to ensure we provide cutting-edge solutions. We value collaboration, code reviews, and transparent communication to deliver the best possible product for our clients.
         </p>
      </div>
    </div>
  );
}
