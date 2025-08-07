import Link from 'next/link';
import { GraduationCap, Twitter, Facebook, Instagram, Linkedin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function Footer() {
  return (
    <footer className="border-t bg-card text-card-foreground">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col items-start lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <GraduationCap className="h-7 w-7 text-primary" />
              <span className="font-headline text-lg font-bold">UCP Horizon</span>
            </Link>
            <p className="text-muted-foreground text-sm">
              University of Central Punjab<br/>
              Khayaban-e-Jinnah, Johar Town, Lahore.
            </p>
             <div className="flex gap-4 mt-4">
                <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter className="h-5 w-5" /></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary"><Facebook className="h-5 w-5" /></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary"><Instagram className="h-5 w-5" /></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary"><Linkedin className="h-5 w-5" /></Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-3">
            <div>
              <h4 className="font-semibold mb-3">Academics</h4>
              <ul className="space-y-2">
                <li><Link href="#programs" className="text-sm text-muted-foreground hover:text-primary">Programs</Link></li>
                <li><Link href="/dashboard/admissions" className="text-sm text-muted-foreground hover:text-primary">Admissions</Link></li>
                 <li><Link href="#scholarships" className="text-sm text-muted-foreground hover:text-primary">Scholarships</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Campus Life</h4>
              <ul className="space-y-2">
                <li><Link href="#tour" className="text-sm text-muted-foreground hover:text-primary">Virtual Tour</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">News & Events</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Student Clubs</Link></li>
              </ul>
            </div>
             <div>
              <h4 className="font-semibold mb-3">Stay Connected</h4>
              <p className="text-sm text-muted-foreground mb-3">Get the latest news and updates from UCP.</p>
              <form className="flex space-x-2">
                  <Input type="email" placeholder="Email" className="max-w-xs flex-1"/>
                  <Button type="submit" size="icon">
                    <Send className="h-4 w-4" />
                  </Button>
              </form>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} University of Central Punjab. A Future-Ready Institution.
          </p>
        </div>
      </div>
    </footer>
  );
}
