import { Header } from '@/components/landing/header';
import { Hero } from '@/components/landing/hero';
import { Features } from '@/components/landing/features';
import { Gallery } from '@/components/landing/gallery';
import { Footer } from '@/components/landing/footer';
import SWRShowcase from '@/components/landing/SWRShowcase';

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <Hero />
        <Features />
        <Gallery />
        <SWRShowcase />
      </main>
      <Footer />
    </div>
  );
}
