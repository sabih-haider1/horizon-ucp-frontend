'use client';

import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  ArrowRight,
  BookCopy,
  ClipboardCheck,
  CreditCard,
  DollarSign,
  FileText,
  Gavel,
  GraduationCap,
  Handshake,
  HeartHandshake,
  Landmark,
  Library,
  Scale,
  Settings,
  ShieldAlert,
  ShoppingCart,
  Target,
  Users,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { useUser, type UserRole } from '@/context/UserContext';
import { Skeleton } from '@/components/ui/skeleton';

type Feature = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  roles: UserRole[];
};

const allFeatures: Feature[] = [
  {
    title: 'Admissions',
    description: 'Manage applications and view admission advertisements.',
    href: '/dashboard/admissions',
    icon: FileText,
    roles: ['Student', 'Admin'],
  },
  {
    title: 'Course Enrollment',
    description: 'Enroll in courses for the upcoming semester.',
    href: '/dashboard/courses',
    icon: BookCopy,
    roles: ['Student', 'Faculty', 'Admin'],
  },
  {
    title: 'Fee Payment',
    description: 'View and pay your semester fees and other dues.',
    href: '/dashboard/fees',
    icon: CreditCard,
    roles: ['Student', 'Admin'],
  },
  {
    title: 'View Results',
    description: 'Check your grades and download transcripts.',
    href: '/dashboard/results',
    icon: ClipboardCheck,
    roles: ['Student', 'Faculty', 'Admin'],
  },
  {
    title: 'Digital Library',
    description: 'Search for books and manage your library account.',
    href: '/dashboard/library',
    icon: Library,
    roles: ['Student', 'Faculty', 'Admin'],
  },
  {
    title: 'Exam Center',
    description: 'View exam schedules and download roll numbers.',
    href: '/dashboard/exam-center',
    icon: GraduationCap,
    roles: ['Student', 'Faculty', 'Admin'],
  },
  {
    title: 'Counseling',
    description: 'Request academic, career, or personal counseling.',
    href: '/dashboard/student-services',
    icon: HeartHandshake,
    roles: ['Student', 'Admin'],
  },
  {
    title: 'IT Support',
    description: 'Submit and track IT support requests online.',
    href: '/dashboard/it-support',
    icon: Wrench,
    roles: ['Student', 'Faculty', 'Admin'],
  },
  {
    title: 'Hiring',
    description: 'Manage academic staff recruitment and applications.',
    href: '/dashboard/hiring',
    icon: Users,
    roles: ['Admin'],
  },
  {
    title: 'Payroll',
    description: 'Process and manage staff payroll.',
    href: '/dashboard/payroll',
    icon: DollarSign,
    roles: ['Admin'],
  },
  {
    title: 'Procurement',
    description: 'Create and track procurement requests for departments.',
    href: '/dashboard/procurement',
    icon: ShoppingCart,
    roles: ['Admin'],
  },
  {
    title: 'Budgeting',
    description: 'Plan and manage departmental budgets.',
    href: '/dashboard/budgeting',
    icon: Landmark,
    roles: ['Admin'],
  },
  {
    title: 'Audit & Assurance',
    description: 'Track audits and review compliance reports.',
    href: '/dashboard/audit',
    icon: Gavel,
    roles: ['Admin'],
  },
  {
    title: 'Policy Management',
    description: 'Manage academic and administrative policies.',
    href: '/dashboard/policies',
    icon: Scale,
    roles: ['Admin'],
  },
  {
    title: 'Strategic Planning',
    description: 'Align with and track long-term university goals.',
    href: '/dashboard/strategy',
    icon: Target,
    roles: ['Admin'],
  },
  {
    title: 'Risk Management',
    description: 'Identify, assess, and mitigate operational risks.',
    href: '/dashboard/risk',
    icon: ShieldAlert,
    roles: ['Admin'],
  },
  {
    title: 'PR & Engagement',
    description: 'Manage campaigns, events, and stakeholder relations.',
    href: '/dashboard/pr',
    icon: Handshake,
    roles: ['Admin'],
  },
  {
    title: 'Settings',
    description: 'Manage your profile and application settings.',
    href: '/dashboard/settings',
    icon: Settings,
    roles: ['Student', 'Faculty', 'Admin'],
  },
];

export function DashboardGrid() {
  const { role, isLoading } = useUser();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <Card key={i} className="flex flex-col">
            <CardHeader>
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-4 w-3/4" />
            </CardHeader>
            <CardContent className="flex-grow"></CardContent>
            <div className="p-6 pt-0">
              <Skeleton className="h-10 w-full" />
            </div>
          </Card>
        ))}
      </div>
    );
  }

  const features = allFeatures.filter(feature =>
    feature.roles.includes(role || 'Student')
  );

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {features.map(feature => (
        <Card key={feature.title} className="flex flex-col">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <CardTitle className="font-headline text-xl">
                  {feature.title}
                </CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </div>
              <div className="rounded-lg bg-primary/10 p-3 text-primary">
                <feature.icon className="h-6 w-6" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-grow"></CardContent>
          <div className="p-6 pt-0">
            <Button asChild className="w-full">
              <Link href={feature.href}>
                Go to {feature.title} <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}
