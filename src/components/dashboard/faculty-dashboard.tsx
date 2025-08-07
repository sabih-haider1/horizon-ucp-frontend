'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookUp, CalendarClock, Users, FileUp } from "lucide-react";
import Link from "next/link";
import { DashboardGrid } from "./dashboard-grid";

const assignedCourses = [
  { courseCode: "CSCI-401", courseTitle: "Artificial Intelligence", students: 45, status: "Graded" },
  { courseCode: "CSCI-402", courseTitle: "Computer Networks", students: 52, status: "Pending" },
  { courseCode: "CSCI-403", courseTitle: "Information Security", students: 38, status: "Pending" },
];

const invigilationDuties = [
    { course: "PHYS-101 Physics I", date: "2024-12-16", time: "01:00 PM - 04:00 PM", location: "Hall C" },
    { course: "CSCI-402 Computer Networks", date: "2024-12-17", time: "01:00 PM - 04:00 PM", location: "Hall B" },
]

export function FacultyDashboard() {
  return (
    <div className="flex flex-col gap-6">
       <div>
            <h2 className="font-headline text-3xl font-bold tracking-tight">
              Faculty Dashboard
            </h2>
            <p className="text-muted-foreground">
              Here is an overview of your courses and responsibilities.
            </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Assigned Courses</CardTitle>
                    <BookUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">3</div>
                    <p className="text-xs text-muted-foreground">For the current semester</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">135</div>
                    <p className="text-xs text-muted-foreground">Across all assigned courses</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Pending Gradings</CardTitle>
                    <FileUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-destructive">2</div>
                    <p className="text-xs text-muted-foreground">Submit before deadline</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Upcoming Duties</CardTitle>
                    <CalendarClock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">2</div>
                    <p className="text-xs text-muted-foreground">Invigilation duties scheduled</p>
                </CardContent>
            </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
            <Card className="lg:col-span-3">
                <CardHeader>
                    <CardTitle>My Courses</CardTitle>
                    <CardDescription>Manage grades and view details for your courses.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Course</TableHead>
                                <TableHead>Students</TableHead>
                                <TableHead>Status</TableHead>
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
                                                {course.status === 'Pending' ? 'Upload Grades' : 'View Grades'}
                                            </Link>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
            <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle>Upcoming Invigilation</CardTitle>
                    <CardDescription>Your exam center duties.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableBody>
                           {invigilationDuties.map((duty) => (
                                <TableRow key={duty.course}>
                                    <TableCell>
                                        <p className="font-medium">{duty.course}</p>
                                        <p className="text-sm text-muted-foreground">{duty.date} at {duty.time}</p>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button asChild variant="outline" size="sm">
                                            <Link href="/dashboard/exam-center">Details</Link>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                           ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>

        <div>
            <h3 className="font-headline text-2xl font-bold tracking-tight mb-4">
                Portal Modules
            </h3>
            <DashboardGrid />
        </div>
    </div>
  )
}
