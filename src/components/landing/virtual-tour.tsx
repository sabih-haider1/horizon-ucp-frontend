import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Move3d } from 'lucide-react';
import Image from 'next/image';

export function VirtualTour() {
  return (
    <section id="tour" className="py-16 sm:py-24 bg-muted/50">
      <div className="container">
        <Card className="overflow-hidden">
          <div className="grid md:grid-cols-2">
            <div className="p-8 sm:p-12 flex flex-col justify-center">
              <h2 className="font-headline text-3xl font-bold sm:text-4xl">Explore Our Campus, Virtually</h2>
              <p className="mt-4 text-muted-foreground">
                Step inside our world-class facilities from anywhere on the globe. Our immersive 3D tour offers a glimpse into the life and energy of UCP.
              </p>
              <p className="mt-2 text-muted-foreground">
                Full 3D/VR tours require specialized tools, but this module demonstrates where it would be integrated.
              </p>
              <Button size="lg" className="mt-6 w-full sm:w-auto">
                <Move3d className="mr-2 h-5 w-5" />
                Start Virtual Tour
              </Button>
            </div>
            <div className="relative h-64 md:h-full min-h-[300px]">
              <Image 
                src="https://placehold.co/800x600.png"
                alt="3D map of the campus"
                fill
                className="object-cover"
                data-ai-hint="university campus modern"
              />
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
