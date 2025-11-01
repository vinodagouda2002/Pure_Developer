import { technologies } from "@/lib/data";

export function Technologies() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Our Technology Stack</h2>
        <p className="mx-auto mt-2 max-w-[600px] text-muted-foreground md:text-lg">
          We use a curated set of modern, robust technologies to build high-quality software.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-4 md:gap-6">
        {technologies.map((tech) => (
          <div key={tech.name} className="flex items-center gap-2 rounded-lg border bg-card p-3 px-4 shadow-sm transition-shadow hover:shadow-md">
            <tech.icon className="h-5 w-5 text-accent" />
            <span className="font-medium text-card-foreground">{tech.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
