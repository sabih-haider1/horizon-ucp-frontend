'use client';

import { useUser } from '@/context/UserContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Image from "next/image";
import { ApplicationForm } from "@/components/admissions/application-form";
import { Skeleton } from '@/components/ui/skeleton';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const campaigns = [
  {
    title: "Fall 2024 Admissions Now Open!",
    description: "Join a community of innovators and leaders. Discover your potential at UCP.",
    imageUrl: "https://placehold.co/1200x400.png",
    hint: "university campus students"
  },
  {
    title: "Graduate Programs - Apply Now!",
    description: "Advance your career with our world-class Masters and PhD programs.",
    imageUrl: "https://placehold.co/1200x400.png",
    hint: "lecture hall"
  },
  {
    title: "Scholarships Available",
    description: "Explore a wide range of scholarships for deserving students.",
    imageUrl: "https://placehold.co/1200x400.png",
    hint: "students celebrating"
  }
];


export function AdmissionsView() {
  const { role, isLoading } = useUser();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-96 w-full" />
      </div>
    )
  }

  // Default to Student view for clarity
  const isStudent = !role || role === 'Student';

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Admission Campaigns</CardTitle>
          <CardDescription>
            {isStudent
              ? "Explore our latest admission offerings for various programs."
              : "Manage admission campaigns and view their performance."
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
           <Carousel className="w-full" opts={{ loop: true }}>
            <CarouselContent>
              {campaigns.map((campaign, index) => (
                <CarouselItem key={index}>
                  <div className="relative aspect-[21/9] w-full overflow-hidden rounded-lg">
                    <Image
                      src={campaign.imageUrl}
                      alt={campaign.title}
                      fill
                      objectFit="cover"
                      data-ai-hint={campaign.hint}
                    />
                    <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center text-white p-4">
                      <h3 className="font-headline text-3xl font-bold">{campaign.title}</h3>
                      <p className="mt-2 max-w-2xl">{campaign.description}</p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-4" />
            <CarouselNext className="absolute right-4" />
          </Carousel>
        </CardContent>
      </Card>
      
      {isStudent && <ApplicationForm />}

    </div>
  );
}
