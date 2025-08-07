import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const testimonials = [
  {
    quote: 'UCP wasn\'t just about lectures; it was about building a mindset. The blend of rigorous academics and real-world projects gave me the confidence to launch my own tech startup straight after graduation.',
    name: 'Ayesha Khan',
    title: 'Founder & CEO, Innovatech',
    avatar: 'https://placehold.co/100x100.png',
    hint: 'woman portrait professional'
  },
  {
    quote: 'The global exposure I received through exchange programs and international conferences was invaluable. UCP truly prepares you to be a global citizen and leader.',
    name: 'Dr. Ali Ahmed',
    title: 'Medical Researcher, WHO',
    avatar: 'https://placehold.co/100x100.png',
    hint: 'man portrait casual'
  },
   {
    quote: 'The supportive and collaborative environment at UCP is its greatest strength. The faculty are more than teachers; they are mentors who genuinely care about your success.',
    name: 'Fatima Zahra',
    title: 'Lead Engineer, Google',
    avatar: 'https://placehold.co/100x100.png',
    hint: 'woman portrait happy'
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-muted/50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl font-bold sm:text-4xl">Voices of Our Alumni</h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Our graduates are shaping the future across every industry. Hear their stories.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1 h-full">
                   <Card className="h-full flex flex-col justify-between">
                      <CardContent className="p-6 flex flex-col items-center text-center flex-grow">
                        <Image
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          width={80}
                          height={80}
                          className="rounded-full object-cover mb-4 border-4 border-primary/20"
                          data-ai-hint={testimonial.hint}
                        />
                        <blockquote className="text-foreground/80 flex-grow">
                          "{testimonial.quote}"
                        </blockquote>
                        <div className="mt-6">
                          <p className="font-headline font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                        </div>
                      </CardContent>
                    </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
