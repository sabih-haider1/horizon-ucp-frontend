'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

const studentGrades = [
  { courseCode: "CSCI-301", courseTitle: "Software Engineering", grade: "A", credits: 3 },
  { courseCode: "CSCI-302", courseTitle: "Operating Systems", grade: "B+", credits: 3 },
  { courseCode: "CSCI-303", courseTitle: "Database Systems", grade: "A-", credits: 3 },
  { courseCode: "MATH-201", courseTitle: "Linear Algebra", grade: "B", credits: 3 },
];

export function StudentGrades() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>My Grades</CardTitle>
          <CardDescription>Official grades for the Spring 2024 semester.</CardDescription>
        </div>
        <Button>
          <Download className="mr-2 h-4 w-4" />
          Download Transcript
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Course Code</TableHead>
              <TableHead>Course Title</TableHead>
              <TableHead>Credits</TableHead>
              <TableHead className="text-right">Grade</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {studentGrades.map((course) => (
              <TableRow key={course.courseCode}>
                <TableCell className="font-medium">{course.courseCode}</TableCell>
                <TableCell>{course.courseTitle}</TableCell>
                <TableCell>{course.credits}</TableCell>
                <TableCell className="text-right font-bold">{course.grade}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="mt-4 flex justify-end font-bold text-lg pr-4">
          <p>Semester GPA: 3.65</p>
        </div>
      </CardContent>
    </Card>
  );
}
