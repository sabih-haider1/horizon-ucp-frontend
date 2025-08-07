import { ProcurementRequestForm } from '@/components/procurement/procurement-request-form';
import { ProcurementAdminDashboard } from '@/components/procurement/procurement-admin-dashboard';
import { RoleSpecificView } from '@/components/layout/role-specific-view';

export default function ProcurementPage() {
  return (
    <RoleSpecificView
      studentView={<ProcurementRequestForm />}
      facultyView={<ProcurementRequestForm />}
      adminView={<ProcurementAdminDashboard />}
      defaultView={<ProcurementRequestForm />}
    />
  );
}
