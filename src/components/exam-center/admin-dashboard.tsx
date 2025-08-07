'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, PlusCircle, CalendarDays, UserCheck, School } from 'lucide-react';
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
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from '@/hooks/use-toast';

const initialExams = [
  { id: "EXM-001", course: "CSCI-401 Artificial Intelligence", date: "2024-12-15", time: "09:00 AM - 12:00 PM", location: "Hall A", invigilator: "Dr. Aisha Khan" },
  { id: "EXM-002", course: "PHYS-101 Physics I", date: "2024-12-16", time: "01:00 PM - 04:00 PM", location: "Hall C", invigilator: "Dr. Arshad" },
  { id: "EXM-003", course: "CSCI-402 Computer Networks", date: "2024-12-17", time: "01:00 PM - 04:00 PM", location: "Hall B", invigilator: "Dr. Aisha Khan" },
  { id: "EXM-004", course: "BBA-201 Principles of Marketing", date: "2024-12-18", time: "09:00 AM - 12:00 PM", location: "Hall D", invigilator: "Ms. Fatima" },
  { id: "EXM-005", course: "CSCI-403 Information Security", date: "2024-12-19", time: "09:00 AM - 12:00 PM", location: "Hall A", invigilator: "" },
];

type Exam = typeof initialExams[0];

export function AdminExamDashboard() {
  const { toast } = useToast();
  const [exams, setExams] = useState(initialExams);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleNewExamSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newExam: Exam = {
      id: `EXM-00${exams.length + 1}`,
      course: formData.get('course') as string,
      date: formData.get('date') as string,
      time: formData.get('time') as string,
      location: formData.get('location') as string,
      invigilator: formData.get('invigilator') as string,
    };

    if (!newExam.course || !newExam.date || !newExam.time || !newExam.location) {
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "Please fill out all required fields.",
      });
      return;
    }

    setExams(prev => [newExam, ...prev]);
    toast({
      title: "Exam Scheduled",
      description: `The exam for ${newExam.course} has been added to the schedule.`
    });
    setIsDialogOpen(false);
    e.currentTarget.reset();
  };
  
  return (
    <div className="space-y-6">
       <div className="grid gap-6 md:grid-cols-3">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Exams Scheduled</CardTitle>
                    <CalendarDays className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{exams.length}</div>
                    <p className="text-xs text-muted-foreground">For the Final Term</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Assigned Invigilators</CardTitle>
                    <UserCheck className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{exams.filter(e => e.invigilator).length}</div>
                    <p className="text-xs text-muted-foreground">{exams.filter(e => !e.invigilator).length} exams unassigned</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Exam Locations</CardTitle>
                    <School className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{[...new Set(exams.map(e => e.location))].length}</div>
                    <p className="text-xs text-muted-foreground">Halls & Labs in use</p>
                </CardContent>
            </Card>
        </div>

        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle className="font-headline text-2xl">Examination Center Management</CardTitle>
                    <CardDescription>Schedule exams, assign duties, and manage locations.</CardDescription>
                </div>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Schedule New Exam
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                    <DialogTitle>Schedule New Examination</DialogTitle>
                    <DialogDescription>
                        Fill in the details to add a new exam to the datesheet.
                    </DialogDescription>
                    </DialogHeader>
                    <form id="new-exam-form" onSubmit={handleNewExamSubmit} className="space-y-4 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="course">Course</Label>
                            <Select name="course" required>
                                <SelectTrigger id="course"><SelectValue placeholder="Select a course" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="CSCI-401 Artificial Intelligence">CSCI-401 Artificial Intelligence</SelectItem>
                                    <SelectItem value="CSCI-402 Computer Networks">CSCI-402 Computer Networks</SelectItem>
                                    <SelectItem value="CSCI-403 Information Security">CSCI-403 Information Security</SelectItem>
                                    <SelectItem value="PHYS-101 Physics I">PHYS-101 Physics I</SelectItem>
                                    <SelectItem value="BBA-201 Principles of Marketing">BBA-201 Principles of Marketing</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="date">Date</Label>
                                <Input id="date" name="date" type="date" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="time">Time</Label>
                                <Input id="time" name="time" type="time" required />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                             <div className="space-y-2">
                                <Label htmlFor="location">Location</Label>
                                <Input id="location" name="location" placeholder="e.g., Hall A" required />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="invigilator">Assign Invigilator (Optional)</Label>
                                <Select name="invigilator">
                                    <SelectTrigger id="invigilator"><SelectValue placeholder="Select faculty" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Dr. Aisha Khan">Dr. Aisha Khan</SelectItem>
                                        <SelectItem value="Dr. Arshad">Dr. Arshad</SelectItem>
                                        <SelectItem value="Ms. Fatima">Ms. Fatima</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </form>
                    <DialogFooter>
                    <Button onClick={() => setIsDialogOpen(false)} variant="outline">Cancel</Button>
                    <Button type="submit" form="new-exam-form">Add to Schedule</Button>
                    </DialogFooter>
                </DialogContent>
                </Dialog>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Course</TableHead>
                            <TableHead>Date & Time</TableHead>
                            <TableHead>Location</TableHead>
                            <TableHead>Invigilator</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                    {exams.map(exam => (
                        <TableRow key={exam.id}>
                            <TableCell className="font-medium">{exam.course}</TableCell>
                            <TableCell>{exam.date} at {exam.time}</TableCell>
                            <TableCell>{exam.location}</TableCell>
                            <TableCell>{exam.invigilator || <span className="text-muted-foreground">Not Assigned</span>}</TableCell>
                            <TableCell className="text-right">
                                <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon">
                                    <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                    <DropdownMenuItem>Edit Details</DropdownMenuItem>
                                    <DropdownMenuItem>Assign/Change Invigilator</DropdownMenuItem>
                                    <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">Cancel Exam</DropdownMenuItem>
                                </DropdownMenuContent>
                                </DropdownMenu>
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
