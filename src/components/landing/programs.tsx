'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, BrainCircuit, Briefcase, Code, TestTube } from 'lucide-react';

const faculties = [
  { name: 'Engineering & Tech', icon: Code },
  { name: 'Business School', icon: Briefcase },
  { name: 'Health Sciences', icon: TestTube },
  { name: 'AI & Robotics', icon: BrainCircuit },
];

const programsByFaculty = {
  'Engineering & Tech': [
    { title: 'Computer Science', description: 'Master algorithms, software, and systems.' },
    { title: 'Electrical Engineering', description: 'Power the future with advanced electronics.' },
    { title: 'Mechanical Engineering', description: 'Design, build, and innovate machines.' },
  ],
  'Business School': [
    { title: 'BBA (Hons)', description: 'Lead with a global business perspective.' },
    { title: 'MBA', description: 'Accelerate your executive career.' },
    { title: 'Finance & Accounting', description: 'Navigate the world of capital and markets.' },
  ],
  'Health Sciences': [
    { title: 'Pharmacy (Pharm.D)', description: 'Become a vital part of healthcare.' },
    { title: 'Biomedical Science', description: 'Explore the science behind medicine.' },
    { title: 'Public Health', description: 'Shape the health of communities.' },
  ],
   'AI & Robotics': [
    { title: 'Artificial Intelligence', description: 'Pioneer the next wave of intelligence.' },
    { title: 'Robotics & Automation', description: 'Build the machines of tomorrow.' },
    { title: 'Data Science', description: 'Unlock insights from complex data.' },
  ],
};

export function Programs() {
  const [activeFaculty, setActiveFaculty] = useState('Engineering & Tech');

  return (
    <section id="programs" className="py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl font-bold sm:text-4xl">Find Your Calling</h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Explore our world-class programs across pioneering faculties.
          </p>
        </div>
        
        <div className="flex justify-center flex-wrap gap-2 sm:gap-4 mb-8">
          {faculties.map((faculty) => (
            <Button
              key={faculty.name}
              variant={activeFaculty === faculty.name ? 'default' : 'outline'}
              onClick={() => setActiveFaculty(faculty.name)}
              className="transition-all"
            >
              <faculty.icon className="mr-2 h-4 w-4" />
              {faculty.name}
            </Button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {programsByFaculty[activeFaculty as keyof typeof programsByFaculty].map((program) => (
             <Card key={program.title} className="group overflow-hidden relative transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                <CardContent className="p-6">
                    <h3 className="font-headline text-xl font-semibold">{program.title}</h3>
                    <p className="mt-2 text-muted-foreground">{program.description}</p>
                    <div className="mt-4 flex items-center text-primary font-semibold group-hover:translate-x-1 transition-transform">
                        <span>Learn More</span>
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </div>
                </CardContent>
             </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
