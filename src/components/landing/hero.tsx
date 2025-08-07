import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
       {/* 
        This video element is a placeholder. 
        In a real application, you would host your video files (e.g., on a CDN)
        and provide the source URLs here. The `poster` attribute shows an image
        while the video is loading or if it fails to load.
        I am commenting it out because I cannot generate video assets.
      */}
      {/* 
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute z-0 h-full w-full object-cover"
        poster="https://placehold.co/1920x1080.png"
      >
         <source src="/campus-drone-footage.mp4" type="video/mp4" />
      </video>
      */}
      <div className="absolute inset-0 z-10 bg-black/60" />
      <div className="relative z-20 flex h-full flex-col items-center justify-center text-center text-white p-4">
        <h1 className="font-headline text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl animate-fade-in-down">
          Where Curiosity Meets Greatness
        </h1>
        <p className="mt-6 max-w-3xl text-lg text-primary-foreground/90 md:text-xl animate-fade-in-up">
          Forge your path at the intersection of innovation, tradition, and boundless opportunity. Your future begins here.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button asChild size="lg" className="text-lg bg-primary hover:bg-primary/90 transition-all duration-300 animate-glow">
            <Link href="/dashboard/admissions">Apply Now</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="border-white bg-transparent text-white hover:bg-white/10 hover:text-white text-lg transition-all duration-300">
            <Link href="#features">Explore Features</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
