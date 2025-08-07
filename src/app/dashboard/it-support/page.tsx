import { ItRequestForm } from '@/components/it-support/it-request-form';
import { ItAdminDashboard } from '@/components/it-support/it-admin-dashboard';
import { RoleSpecificView } from '@/components/layout/role-specific-view';

export default function ItSupportPage() {
  return (
    <RoleSpecificView
      studentView={<ItRequestForm />}
      facultyView={<ItRequestForm />}
      adminView={<ItAdminDashboard />}
      defaultView={<ItRequestForm />}
    />
  );
}
