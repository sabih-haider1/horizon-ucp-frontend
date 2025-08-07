import { StudentFeeChallan } from '@/components/fees/student-fee-challan';
import { AdminFeeDashboard } from '@/components/fees/admin-fee-dashboard';
import { RoleSpecificView } from '@/components/layout/role-specific-view';

export default function FeesPage() {
  return (
    <RoleSpecificView
      studentView={<StudentFeeChallan />}
      adminView={<AdminFeeDashboard />}
      defaultView={<StudentFeeChallan />}
    />
  );
}
