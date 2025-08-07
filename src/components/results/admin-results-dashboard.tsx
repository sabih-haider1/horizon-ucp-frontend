'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, FileUp, Bell } from "lucide-react";
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

const allCourseGradingStatus = [
  { courseCode: "CSCI-401", courseTitle: "Artificial Intelligence", faculty: "Dr. Aisha Khan", students: 45, status: "Graded" },
  { courseCode: "CSCI-402", courseTitle: "Computer Networks", faculty: "Dr. Aisha Khan", students: 52, status: "Pending" },
  { courseCode: "CSCI-403", courseTitle: "Information Security", faculty: "Dr. Aisha Khan", students: 38, status: "Pending" },
  { courseCode: "BBA-201", courseTitle: "Principles of Marketing", faculty: "Ms. Fatima", students: 60, status: "Graded" },
  { courseCode: "PHYS-101", courseTitle: "Physics I", faculty: "Dr. Arshad", students: 75, status: "Pending" },
  { courseCode: "HUM-111", courseTitle: "Communication Skills", faculty: "Dr. Sobia", students: 120, status: "Graded" },
];

export function AdminResultsDashboard() {
  const { toast } = useToast();
  const [courses, setCourses] = useState(allCourseGradingStatus);
  const pendingCount = courses.filter(c => c.status === 'Pending').length;

  const handlePublishResults = () => {
    if (pendingCount > 0) {
      toast({
        variant: "destructive",
        title: "Cannot Publish Results",
        description: `There are still ${pendingCount} courses with pending grades.`,
      });
      return;
    }
    toast({
      title: "Results Published!",
      description: "Final results for the semester have been successfully published and are now visible to students.",
    });
  };

  return (
    <div className="space-y-6">
       <div className="grid gap-6 md:grid-cols-3">
          <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Courses</CardTitle>
                  <FileUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">{courses.length}</div>
                  <p className="text-xs text-muted-foreground">For the current semester</p>
              </CardContent>
          </Card>
          <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Graded Submissions</CardTitle>
                  <CheckCircle className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">{courses.length - pendingCount}</div>
                  <p className="text-xs text-muted-foreground">Out of {courses.length} total courses</p>
              </CardContent>
          </Card>
          <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Pending Submissions</CardTitle>
                  <Clock className="h-4 w-4 text-destructive" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold text-destructive">{pendingCount}</div>
                  <p className="text-xs text-muted-foreground">Awaiting faculty submission</p>
              </CardContent>
          </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="font-headline text-2xl">Results Administration</CardTitle>
            <CardDescription>Monitor grade submissions and publish final results for the semester.</CardDescription>
          </div>
           <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button disabled={pendingCount > 0}>
                  <Bell className="mr-2 h-4 w-4" />
                  Publish Final Results
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action will publish all final grades for the semester, making them visible to all students. This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handlePublishResults}>Yes, Publish Results</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Course</TableHead>
                <TableHead>Assigned Faculty</TableHead>
                <TableHead>Grading Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {courses.map((course) => (
                <TableRow key={course.courseCode}>
                  <TableCell>
                     <p className="font-medium">{course.courseTitle}</p>
                     <p className="text-sm text-muted-foreground">{course.courseCode}</p>
                  </TableCell>
                  <TableCell>{course.faculty}</TableCell>
                  <TableCell>
                    <Badge variant={course.status === 'Graded' ? 'secondary' : 'destructive'}>{course.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {course.status === 'Pending' && (
                        <Button variant="outline" size="sm">Send Reminder</Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
