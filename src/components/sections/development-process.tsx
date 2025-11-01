import { developmentProcess } from "@/lib/data";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export function DevelopmentProcess() {
  return (
    <div className="space-y-12">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Our Development Process</h2>
        <p className="mx-auto mt-2 max-w-[600px] text-muted-foreground md:text-lg">
          We follow a structured and agile process to ensure quality and efficiency in every project.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {developmentProcess.map((item) => (
          <Card key={item.step} className="relative overflow-hidden p-6">
            <div className="flex items-start gap-4">
              <div className="text-4xl font-bold text-primary/20 dark:text-primary/50">{item.step}</div>
              <div className="flex-1">
                <CardHeader className="p-0">
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                </CardHeader>
                <CardDescription className="mt-2 text-sm">{item.description}</CardDescription>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
