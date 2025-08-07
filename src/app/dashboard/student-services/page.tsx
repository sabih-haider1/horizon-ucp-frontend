import { StudentCounselingView } from '@/components/student-services/student-view';
import { AdminCounselingDashboard } from '@/components/student-services/admin-dashboard';
import { RoleSpecificView } from '@/components/layout/role-specific-view';

export default function StudentServicesPage() {
  return (
    <RoleSpecificView
      studentView={<StudentCounselingView />}
      facultyView={<StudentCounselingView />}
      adminView={<AdminCounselingDashboard />}
      defaultView={<StudentCounselingView />}
    />
  );
}
