'use client';

import { useUser } from '@/context/UserContext';
import { Skeleton } from '@/components/ui/skeleton';

interface RoleSpecificViewProps {
  studentView: React.ReactNode;
  facultyView?: React.ReactNode;
  adminView?: React.ReactNode;
  defaultView: React.ReactNode;
}

export function RoleSpecificView({ studentView, facultyView, adminView, defaultView }: RoleSpecificViewProps) {
  const { role, isLoading } = useUser();

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-1/4" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }
  
  switch(role) {
    case 'Student':
      return <>{studentView}</>;
    case 'Faculty':
      return <>{facultyView || defaultView}</>;
    case 'Admin':
      return <>{adminView || defaultView}</>;
    default:
      return <>{defaultView}</>;
  }
}
