import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { Services } from '@/components/sections/services';
import { Technologies } from '@/components/sections/technologies';
import { Projects } from '@/components/sections/projects';
import { DevelopmentProcess } from '@/components/sections/development-process';
import { Testimonials } from '@/components/sections/testimonials';
import { Contact } from '@/components/sections/contact';
import { SectionWrapper } from '@/components/section-wrapper';

export default function Home() {
  return (
    <>
      <Hero />
      <SectionWrapper id="about">
        <About />
      </SectionWrapper>
      <SectionWrapper id="services" className="bg-muted/50 dark:bg-card">
        <Services />
      </SectionWrapper>
      <SectionWrapper id="tech">
        <Technologies />
      </SectionWrapper>
      <SectionWrapper id="projects" className="bg-muted/50 dark:bg-card">
        <Projects />
      </SectionWrapper>
      <SectionWrapper id="process">
        <DevelopmentProcess />
      </SectionWrapper>
      <SectionWrapper id="testimonials" className="bg-muted/50 dark:bg-card">
        <Testimonials />
      </SectionWrapper>
      <SectionWrapper id="contact">
        <Contact />
      </SectionWrapper>
    </>
  );
}
