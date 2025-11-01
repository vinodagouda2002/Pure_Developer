import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="w-full py-20 md:py-32 lg:py-40 xl:py-48">
      <div className="container px-4 text-center md:px-6">
        <div className="flex flex-col items-center space-y-4">
          <div className="max-w-3xl space-y-2">
            <h1 className="font-headline text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
              Building Digital Excellence, One Line at a Time
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              We are Pure Developers, a professional IT service agency dedicated to crafting bespoke websites, robust software solutions, and providing strategic IT consulting to elevate your business.
            </p>
          </div>
          <Button asChild size="lg" className="group">
            <Link href="#contact">
              Get a Quote <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
