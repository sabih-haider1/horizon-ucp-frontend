import { AdminLibraryDashboard } from '@/components/library/admin-library-dashboard';
import { StudentLibraryView } from '@/components/library/student-library-view';
import { RoleSpecificView } from '@/components/layout/role-specific-view';

export default function LibraryPage() {
  return (
    <RoleSpecificView
      studentView={<StudentLibraryView />}
      facultyView={<StudentLibraryView />}
      adminView={<AdminLibraryDashboard />}
      defaultView={<StudentLibraryView />}
    />
  );
}
