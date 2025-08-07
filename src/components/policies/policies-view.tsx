'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { FilePlus, Download, MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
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
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from '@/hooks/use-toast';

type PolicyStatus = "Draft" | "In Review" | "Approved" | "Rejected";

const initialPolicies = [
  { id: "POL-AC-001", title: "Updated Grading Policy", department: "Academics", status: "Approved" as PolicyStatus, version: "2.1", date: "2024-04-15" },
  { id: "POL-AD-003", title: "Remote Work Policy", department: "Administration", status: "In Review" as PolicyStatus, version: "1.0", date: "2024-05-10" },
  { id: "POL-IT-005", title: "Data Retention Policy", department: "IT", status: "Draft" as PolicyStatus, version: "0.8", date: "2024-05-20" },
  { id: "POL-HR-002", title: "Faculty Leave Policy", department: "HR", status: "Approved" as PolicyStatus, version: "3.0", date: "2023-09-01" },
];

const allStatuses: PolicyStatus[] = ["Draft", "In Review", "Approved", "Rejected"];

export function PoliciesView() {
  const { toast } = useToast();
  const [policies, setPolicies] = useState(initialPolicies);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const title = formData.get('title') as string;
    const department = formData.get('department') as string;
    const description = formData.get('description') as string;
    
    if (!title || !department || !description) {
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "Please fill out all required fields.",
      });
      return;
    }

    const newPolicy = {
      id: `POL-NEW-00${policies.length - 3}`, // simple ID generation
      title,
      department,
      status: "Draft" as PolicyStatus,
      version: "0.1",
      date: new Date().toISOString().split('T')[0],
    };
    
    setPolicies(prev => [newPolicy, ...prev]);
    toast({
      title: "Policy Submitted",
      description: `The policy "${title}" has been submitted for review.`
    });
    setIsDialogOpen(false);
    e.currentTarget.reset();
  };

  const handleStatusChange = (policyId: string, status: PolicyStatus) => {
    setPolicies(prev =>
      prev.map(p => (p.id === policyId ? { ...p, status } : p))
    );
    toast({
      title: "Status Updated",
      description: `Policy ${policyId} is now ${status}.`
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline text-2xl">Policy Management</CardTitle>
          <CardDescription>Manage academic and administrative policies from proposal to approval.</CardDescription>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <FilePlus className="mr-2 h-4 w-4" />
              Propose New Policy
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>Propose a New Policy</DialogTitle>
              <DialogDescription>
                Fill in the details below to submit a new policy for review and approval.
              </DialogDescription>
            </DialogHeader>
            <form id="policy-form" onSubmit={handleSubmit} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="title">Policy Title</Label>
                <Input id="title" name="title" placeholder="e.g., Campus Cybersecurity Policy" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="department">Responsible Department</Label>
                 <Select name="department" required>
                    <SelectTrigger id="department">
                        <SelectValue placeholder="Select a department" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Academics">Academics</SelectItem>
                        <SelectItem value="Administration">Administration</SelectItem>
                        <SelectItem value="IT">IT</SelectItem>
                        <SelectItem value="HR">HR</SelectItem>
                        <SelectItem value="Finance">Finance</SelectItem>
                    </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Policy Description / Justification</Label>
                <Textarea id="description" name="description" placeholder="Provide a brief summary and justification for the proposed policy..." required />
              </div>
            </form>
            <DialogFooter>
              <Button onClick={() => setIsDialogOpen(false)} variant="outline">Cancel</Button>
              <Button type="submit" form="policy-form">Submit for Review</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Policy ID</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {policies.map((policy) => (
              <TableRow key={policy.id}>
                <TableCell className="font-medium">{policy.id}</TableCell>
                <TableCell>{policy.title}</TableCell>
                <TableCell>{policy.department}</TableCell>
                <TableCell>
                  <Badge variant={
                      policy.status === 'Approved' ? 'secondary' :
                      policy.status === 'In Review' ? 'default' :
                      policy.status === 'Rejected' ? 'destructive' :
                      'outline'
                    }>{policy.status}</Badge>
                </TableCell>
                <TableCell className="text-right">
                   {policy.status === 'Approved' ? (
                    <Button variant="outline" size="sm">
                        <Download className="mr-2 h-4 w-4" />
                        Download
                    </Button>
                  ) : (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                         <DropdownMenuSeparator />
                        {allStatuses.filter(s => s !== policy.status).map(status => (
                          <DropdownMenuItem key={status} onSelect={() => handleStatusChange(policy.id, status)}>
                            Mark as {status}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
