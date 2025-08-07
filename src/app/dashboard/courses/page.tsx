import { StudentEnrollment } from '@/components/courses/student-enrollment';
import { FacultyCourseList } from '@/components/courses/faculty-courselist';
import { AdminCourseCatalog } from '@/components/courses/admin-coursecatalog';
import { RoleSpecificView } from '@/components/layout/role-specific-view';

export default function CoursesPage() {
  return (
    <RoleSpecificView
      studentView={<StudentEnrollment />}
      facultyView={<FacultyCourseList />}
      adminView={<AdminCourseCatalog />}
      defaultView={<StudentEnrollment />}
    />
  );
}
