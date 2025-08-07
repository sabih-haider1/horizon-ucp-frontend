import { StudentGrades } from '@/components/results/student-grades';
import { FacultyGradeSubmission } from '@/components/results/faculty-grade-submission';
import { AdminResultsDashboard } from '@/components/results/admin-results-dashboard';
import { RoleSpecificView } from '@/components/layout/role-specific-view';

export default function ResultsPage() {
  return (
    <RoleSpecificView
      studentView={<StudentGrades />}
      facultyView={<FacultyGradeSubmission />}
      adminView={<AdminResultsDashboard />}
      defaultView={<StudentGrades />}
    />
  );
}
