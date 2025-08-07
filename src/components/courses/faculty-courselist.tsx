'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

const assignedCourses = [
  { courseCode: "CSCI-401", courseTitle: "Artificial Intelligence", students: 45, status: "Graded" },
  { courseCode: "CSCI-402", courseTitle: "Computer Networks", students: 52, status: "Pending" },
  { courseCode: "CSCI-403", courseTitle: "Information Security", students: 38, status: "Pending" },
];

export function FacultyCourseList() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle className="font-headline text-2xl">My Assigned Courses</CardTitle>
                    <CardDescription>View your teaching assignments for the selected semester.</CardDescription>
                </div>
                <Select defaultValue="spring-2024">
                    <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select Semester" />
                    </SelectTrigger>
                    <SelectContent>
                    <SelectItem value="spring-2024">Spring 2024</SelectItem>
                    <SelectItem value="fall-2023">Fall 2023</SelectItem>
                    </SelectContent>
                </Select>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Course</TableHead>
                            <TableHead>Enrolled Students</TableHead>
                            <TableHead>Grading Status</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {assignedCourses.map((course) => (
                            <TableRow key={course.courseCode}>
                                <TableCell>
                                    <p className="font-medium">{course.courseTitle}</p>
                                    <p className="text-sm text-muted-foreground">{course.courseCode}</p>
                                </TableCell>
                                <TableCell>{course.students}</TableCell>
                                <TableCell>
                                    <Badge variant={course.status === 'Graded' ? 'secondary' : 'destructive'}>
                                        {course.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button asChild variant="outline" size="sm">
                                        <Link href="/dashboard/results">
                                            Manage Grades
                                        </Link>
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
