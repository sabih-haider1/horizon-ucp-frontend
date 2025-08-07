'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from '@/hooks/use-toast';

const initialCourses = [
    { code: "CSCI-101", title: "Intro to Computer Science", credits: 3, department: "Computer Science" },
    { code: "MATH-101", title: "Calculus I", credits: 3, department: "Mathematics" },
    { code: "PHYS-101", title: "Physics I", credits: 4, department: "Physics" },
    { code: "CSCI-401", title: "Artificial Intelligence", credits: 3, department: "Computer Science" },
    { code: "CSCI-402", title: "Computer Networks", credits: 3, department: "Computer Science" },
    { code: "BBA-201", title: "Principles of Marketing", credits: 3, department: "UCP Business School" },
    { code: "HUM-111", title: "Communication Skills", credits: 2, department: "Humanities & Social Sciences" },
    { code: "EE-201", title: "Circuit Analysis", credits: 4, department: "Faculty of Engineering" },
];

type Course = typeof initialCourses[0];

export function AdminCourseCatalog() {
  const { toast } = useToast();
  const [courses, setCourses] = useState(initialCourses);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleNewCourseSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newCourse: Course = {
      code: formData.get('code') as string,
      title: formData.get('title') as string,
      department: formData.get('department') as string,
      credits: Number(formData.get('credits')),
    };

    if (!newCourse.code || !newCourse.title || !newCourse.department || !newCourse.credits) {
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "Please fill out all required fields.",
      });
      return;
    }

    setCourses(prev => [newCourse, ...prev]);
    toast({
      title: "Course Created",
      description: `The course "${newCourse.title}" has been added to the catalog.`
    });
    setIsDialogOpen(false);
    e.currentTarget.reset();
  };
  
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline text-2xl">Course Catalog Management</CardTitle>
          <CardDescription>Manage the university's official course catalog.</CardDescription>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              New Course
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Course</DialogTitle>
              <DialogDescription>
                Fill in the details for the new course to add it to the catalog.
              </DialogDescription>
            </DialogHeader>
            <form id="new-course-form" onSubmit={handleNewCourseSubmit} className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="code">Course Code</Label>
                  <Input id="code" name="code" placeholder="e.g., CSCI-404" required />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="credits">Credit Hours</Label>
                  <Input id="credits" name="credits" type="number" placeholder="e.g., 3" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="title">Course Title</Label>
                <Input id="title" name="title" placeholder="e.g., Advanced Algorithms" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                <Select name="department" required>
                    <SelectTrigger id="department">
                        <SelectValue placeholder="Select a department" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Computer Science">Computer Science</SelectItem>
                        <SelectItem value="Faculty of Engineering">Faculty of Engineering</SelectItem>
                        <SelectItem value="Faculty of Pharmaceutical Sciences">Faculty of Pharmaceutical Sciences</SelectItem>
                        <SelectItem value="UCP Business School">UCP Business School</SelectItem>
                        <SelectItem value="Humanities & Social Sciences">Humanities & Social Sciences</SelectItem>
                        <SelectItem value="Mathematics">Mathematics</SelectItem>
                        <SelectItem value="Physics">Physics</SelectItem>
                    </SelectContent>
                </Select>
              </div>
            </form>
            <DialogFooter>
              <Button onClick={() => setIsDialogOpen(false)} variant="outline">Cancel</Button>
              <Button type="submit" form="new-course-form">Create Course</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
         <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Code</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Credits</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {courses.map(course => (
                <TableRow key={course.code}>
                  <TableCell className="font-mono text-xs">{course.code}</TableCell>
                  <TableCell className="font-medium">{course.title}</TableCell>
                  <TableCell>{course.department}</TableCell>
                  <TableCell>{course.credits}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>Edit Course</DropdownMenuItem>
                        <DropdownMenuItem>View Sections</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">Archive Course</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
      </CardContent>
    </Card>
  );
}