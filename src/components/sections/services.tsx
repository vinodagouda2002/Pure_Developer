import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { services } from "@/lib/data";

export function Services() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Our Services</h2>
        <p className="mx-auto mt-2 max-w-[600px] text-muted-foreground md:text-lg">
          We offer a comprehensive suite of IT services to bring your digital vision to life.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <Card key={service.title} className="flex flex-col text-center items-center p-6 transition-transform transform hover:-translate-y-2 hover:shadow-lg">
            <div className="mb-4 rounded-full bg-primary/10 p-3 text-primary">
              <service.icon className="h-8 w-8" />
            </div>
            <CardHeader className="p-0">
              <CardTitle className="text-xl font-semibold">{service.title}</CardTitle>
            </CardHeader>
            <CardDescription className="mt-2 text-sm">
              {service.description}
            </CardDescription>
          </Card>
        ))}
      </div>
    </div>
  );
}
