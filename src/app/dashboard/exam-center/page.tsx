import { StudentExamSchedule } from '@/components/exam-center/student-schedule';
import { FacultyDutySchedule } from '@/components/exam-center/faculty-schedule';
import { AdminExamDashboard } from '@/components/exam-center/admin-dashboard';
import { RoleSpecificView } from '@/components/layout/role-specific-view';

export default function ExamCenterPage() {
  return (
    <RoleSpecificView
      studentView={<StudentExamSchedule />}
      facultyView={<FacultyDutySchedule />}
      adminView={<AdminExamDashboard />}
      defaultView={<StudentExamSchedule />}
    />
  );
}
