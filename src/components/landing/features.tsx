import { BookOpen, Users, Microscope, Briefcase } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
  {
    icon: <BookOpen className="h-8 w-8 text-primary" />,
    title: 'Diverse Programs',
    description: 'Explore a wide range of undergraduate, graduate, and doctoral programs across various disciplines.',
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'World-Class Faculty',
    description: 'Learn from experienced professors and researchers who are leaders in their fields.',
  },
  {
    icon: <Microscope className="h-8 w-8 text-primary" />,
    title: 'Advanced Research',
    description: 'Engage in cutting-edge research with state-of-the-art labs and facilities.',
  },
  {
    icon: <Briefcase className="h-8 w-8 text-primary" />,
    title: 'Career Opportunities',
    description: 'Benefit from our strong industry linkages for internships and job placements.',
  },
];

export function Features() {
  return (
    <section id="features" className="py-16 sm:py-24 bg-muted/50">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold sm:text-4xl">Why Choose UCP?</h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            We are committed to providing a transformative educational experience that prepares students for success.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title} className="text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-2">
              <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  {feature.icon}
                </div>
              </CardHeader>
              <CardContent>
                <h3 className="font-headline text-xl font-semibold">{feature.title}</h3>
                <p className="mt-2 text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
