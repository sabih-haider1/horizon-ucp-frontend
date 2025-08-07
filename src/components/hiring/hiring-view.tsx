'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, PlusCircle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from '@/hooks/use-toast';

const initialJobOpenings = [
  { title: "Assistant Professor - Computer Science", department: "Faculty of IT", status: "Open" },
  { title: "Lab Engineer - Electrical Engineering", department: "Faculty of Engineering", status: "Open" },
  { title: "Librarian", department: "Library Services", status: "Closed" },
];

const initialCandidates = [
  { name: "Dr. Aisha Khan", position: "Assistant Professor - CS", status: "Interview Scheduled", avatar: "https://placehold.co/100x100.png", hint: "woman portrait" },
  { name: "Ahmed Ali", position: "Lab Engineer - EE", status: "Under Review", avatar: "https://placehold.co/100x100.png", hint: "man portrait" },
  { name: "Fatima Zahra", position: "Assistant Professor - CS", status: "Shortlisted", avatar: "https://placehold.co/100x100.png", hint: "woman portrait professional" },
];

type CandidateStatus = 'Under Review' | 'Shortlisted' | 'Interview Scheduled' | 'Offer Extended' | 'Hired' | 'Rejected';
const allStatuses: CandidateStatus[] = ['Under Review', 'Shortlisted', 'Interview Scheduled', 'Offer Extended', 'Hired', 'Rejected'];

export function HiringView() {
  const { toast } = useToast();
  const [jobOpenings, setJobOpenings] = useState(initialJobOpenings);
  const [candidates, setCandidates] = useState(initialCandidates);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const handleStatusChange = (candidateName: string, newStatus: CandidateStatus) => {
    setCandidates(prevCandidates => 
      prevCandidates.map(c => 
        c.name === candidateName ? { ...c, status: newStatus as any } : c
      )
    );
    toast({
      title: "Status Updated",
      description: `${candidateName}'s status has been changed to ${newStatus}.`,
    });
  };
  
  const handleNewJobSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const title = formData.get('title') as string;
    const department = formData.get('department') as string;

    if (!title || !department) {
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "Please fill out all required fields.",
      });
      return;
    }

    const newJob = { title, department, status: "Open" };
    setJobOpenings(prev => [newJob, ...prev]);
    toast({
      title: "Job Opening Created",
      description: `The position for ${title} has been posted.`
    });
    setIsDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Academic Staff Hiring</CardTitle>
          <CardDescription>Manage job openings and track candidates through the hiring process.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-lg font-medium">Current Job Openings</h3>
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    New Job Opening
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create New Job Opening</DialogTitle>
                    <DialogDescription>
                      Fill in the details for the new position.
                    </DialogDescription>
                  </DialogHeader>
                  <form id="new-job-form" onSubmit={handleNewJobSubmit} className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Job Title</Label>
                      <Input id="title" name="title" placeholder="e.g., Associate Professor" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="department">Department</Label>
                      <Select name="department" required>
                          <SelectTrigger id="department">
                              <SelectValue placeholder="Select a department" />
                          </SelectTrigger>
                          <SelectContent>
                              <SelectItem value="Faculty of IT">Faculty of IT</SelectItem>
                              <SelectItem value="Faculty of Engineering">Faculty of Engineering</SelectItem>
                              <SelectItem value="Faculty of Pharmacy">Faculty of Pharmacy</SelectItem>
                          </SelectContent>
                      </Select>
                    </div>
                  </form>
                  <DialogFooter>
                    <Button onClick={() => setIsDialogOpen(false)} variant="outline">Cancel</Button>
                    <Button type="submit" form="new-job-form">Create Opening</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {jobOpenings.map(job => (
                <Card key={job.title}>
                  <CardHeader>
                    <CardTitle className="text-base">{job.title}</CardTitle>
                    <CardDescription>{job.department}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex justify-between items-center">
                    <Badge variant={job.status === 'Open' ? 'secondary' : 'outline'}>{job.status}</Badge>
                    <Button variant="outline" size="sm">View Details</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-lg font-medium mt-6 mb-2">Candidate Pipeline</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Candidate</TableHead>
                  <TableHead>Applied For</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {candidates.map(candidate => (
                  <TableRow key={candidate.name}>
                    <TableCell className="font-medium flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={candidate.avatar} data-ai-hint={candidate.hint}/>
                        <AvatarFallback>{candidate.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      {candidate.name}
                    </TableCell>
                    <TableCell>{candidate.position}</TableCell>
                    <TableCell>
                        <Badge variant="default">{candidate.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem>View Profile</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuLabel>Change Status</DropdownMenuLabel>
                          {allStatuses
                            .filter(status => status !== candidate.status)
                            .map(status => (
                              <DropdownMenuItem 
                                key={status} 
                                onClick={() => handleStatusChange(candidate.name, status)}
                              >
                                Set as {status}
                              </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
