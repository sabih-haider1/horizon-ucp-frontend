import { GraduationCap, Microscope, Building } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const timelineEvents = [
  { year: '1984', title: 'Foundation Laid', description: 'Our journey began with a singular vision: to create an institution that redefines excellence in education.', icon: Building },
  { year: '2002', title: 'University Charter', description: 'Awarded university status, recognizing our commitment to high-quality teaching and research.', icon: GraduationCap },
  { year: '2015', title: 'Research Breakthrough', description: 'Established state-of-the-art research labs, leading to significant contributions in science and technology.', icon: Microscope },
  { year: '2024', title: 'Future Forward', description: 'Launching our new AI & Robotics faculty, pushing the boundaries of what\'s possible for the next generation.', icon: Building },
];

export function Timeline() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-muted/50">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="font-headline text-3xl font-bold sm:text-4xl">A Legacy of Innovation</h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            From our historic founding to our vision for the future, we have always been pioneers.
          </p>
        </div>
        <div className="relative">
          {/* The vertical line */}
          <div className="absolute left-1/2 top-4 bottom-4 -ml-px w-0.5 bg-border hidden md:block"></div>
          
          <div className="space-y-12 md:space-y-0">
            {timelineEvents.map((event, index) => (
              <div key={index} className="relative">
                <div className={`md:flex items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  <div className="md:w-1/2">
                     <div className="md:hidden mb-4">
                        <div className="flex items-center gap-4">
                            <div className="flex-shrink-0 w-16 h-16 flex items-center justify-center bg-background rounded-full border-2 border-primary">
                                <span className="font-bold text-primary">{event.year}</span>
                            </div>
                            <CardTitle className="font-headline text-xl">{event.title}</CardTitle>
                        </div>
                    </div>
                    <Card className="transition-all duration-300 hover:shadow-xl hover:-translate-y-1 w-full">
                        <CardHeader className="md:hidden">
                            {/* Title already shown above for mobile */}
                        </CardHeader>
                        <CardContent className="p-6">
                        <p className="text-muted-foreground">{event.description}</p>
                        </CardContent>
                    </Card>
                  </div>
                </div>
                {/* The circle on the timeline for desktop */}
                <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-16 items-center justify-center">
                    <div className="w-16 h-16 flex items-center justify-center bg-background rounded-full border-2 border-primary">
                        <span className="font-bold text-primary">{event.year}</span>
                    </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
