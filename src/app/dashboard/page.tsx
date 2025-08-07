
import { StudentDashboard } from '@/components/dashboard/student-dashboard';
import { FacultyDashboard } from '@/components/dashboard/faculty-dashboard';
import { AdminDashboard } from '@/components/dashboard/admin-dashboard';
import { RoleSpecificView } from '@/components/layout/role-specific-view';

export default function DashboardPage() {
  return (
    <RoleSpecificView
      studentView={<StudentDashboard />}
      facultyView={<FacultyDashboard />}
      adminView={<AdminDashboard />}
      defaultView={<StudentDashboard />}
    />
  );
}
