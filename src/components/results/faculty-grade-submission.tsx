'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from '@/hooks/use-toast';

const initialFacultyCourses = [
  { courseCode: "CSCI-401", courseTitle: "Artificial Intelligence", students: 45, status: "Graded" as const },
  { courseCode: "CSCI-402", courseTitle: "Computer Networks", students: 52, status: "Pending" as const },
  { courseCode: "CSCI-403", courseTitle: "Information Security", students: 38, status: "Pending" as const },
];

type FacultyCourse = {
  courseCode: string;
  courseTitle: string;
  students: number;
  status: 'Graded' | 'Pending';
};

export function FacultyGradeSubmission() {
  const { toast } = useToast();
  const [facultyCourses, setFacultyCourses] = useState<FacultyCourse[]>(initialFacultyCourses);
  const [selectedCourse, setSelectedCourse] = useState<FacultyCourse | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleGradeUpload = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedCourse) return;

    const formData = new FormData(e.currentTarget);
    const file = formData.get('grade-sheet') as File;

    if (!file || file.size === 0) {
      toast({
        variant: "destructive",
        title: "Upload Failed",
        description: "Please select a file to upload.",
      });
      return;
    }
    
    setFacultyCourses(prevCourses =>
      prevCourses.map(course =>
        course.courseCode === selectedCourse.courseCode ? { ...course, status: 'Graded' } : course
      )
    );

    toast({
      title: "Grades Uploaded",
      description: `Grades for ${selectedCourse.courseTitle} have been submitted.`,
    });

    setIsDialogOpen(false);
  };

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>My Courses</CardTitle>
            <CardDescription>Submit final grades for your assigned courses.</CardDescription>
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
                <TableHead>Students</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {facultyCourses.map((course) => (
                <TableRow key={course.courseCode}>
                  <TableCell>
                    <p className="font-medium">{course.courseTitle}</p>
                    <p className="text-sm text-muted-foreground">{course.courseCode}</p>
                  </TableCell>
                  <TableCell>{course.students}</TableCell>
                  <TableCell>{course.status}</TableCell>
                  <TableCell className="text-right">
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" onClick={() => setSelectedCourse(course)}>
                        <Upload className="mr-2 h-4 w-4" />
                        {course.status === 'Pending' ? 'Upload Grades' : 'Update Grades'}
                      </Button>
                    </DialogTrigger>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      {selectedCourse && (
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upload Grades for {selectedCourse.courseTitle}</DialogTitle>
            <DialogDescription>
              Upload the final grade sheet for this course. Please ensure the file is in .xlsx or .csv format.
            </DialogDescription>
          </DialogHeader>
          <form id="grade-upload-form" onSubmit={handleGradeUpload}>
            <div className="py-4 space-y-2">
              <Label htmlFor="grade-sheet">Grade Sheet File</Label>
              <Input id="grade-sheet" name="grade-sheet" type="file" accept=".xlsx, .csv" required />
            </div>
          </form>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
            <Button type="submit" form="grade-upload-form">Submit Grades</Button>
          </DialogFooter>
        </DialogContent>
      )}
    </Dialog>
  );
}
