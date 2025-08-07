'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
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
import { useToast } from "@/hooks/use-toast";

const initialBudgets = [
    { department: "Computer Science", proposed: 5000000, approved: 4800000, spent: 2100000, status: "Approved" },
    { department: "Business School", proposed: 4500000, approved: 4500000, spent: 3500000, status: "Approved" },
    { department: "IT Support", proposed: 1200000, approved: 1000000, spent: 950000, status: "Approved" },
    { department: "Library Services", proposed: 800000, approved: 0, spent: 0, status: "Pending Approval" },
];

const formatCurrency = (amount: number) => {
    return `PKR ${new Intl.NumberFormat('en-US').format(amount)}`;
}

export function BudgetingView() {
  const { toast } = useToast();
  const [budgets, setBudgets] = useState(initialBudgets);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const department = formData.get('department') as string;
    const proposed = Number(formData.get('proposed'));
    
    if (!department || !proposed) {
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "Please fill out all required fields.",
      });
      return;
    }

    const newBudget = {
      department,
      proposed,
      approved: 0,
      spent: 0,
      status: "Pending Approval"
    };
    
    setBudgets(prev => [newBudget, ...prev]);
    toast({
      title: "Budget Submitted",
      description: `The budget for ${department} has been submitted for approval.`
    });
    setIsDialogOpen(false);
    e.currentTarget.reset();
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline text-2xl">Financial Planning & Budgeting</CardTitle>
          <CardDescription>Manage departmental budgets for the fiscal year.</CardDescription>
        </div>
        <div className="flex items-center gap-4">
            <Select defaultValue="2024">
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select Year" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="2024">Fiscal Year 2024</SelectItem>
                    <SelectItem value="2023">Fiscal Year 2023</SelectItem>
                </SelectContent>
            </Select>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button>Submit New Budget</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Submit New Departmental Budget</DialogTitle>
                  <DialogDescription>
                    Fill in the details below to submit a budget for the next fiscal year.
                  </DialogDescription>
                </DialogHeader>
                <form id="budget-form" onSubmit={handleSubmit} className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="department">Department</Label>
                     <Select name="department" required>
                        <SelectTrigger id="department">
                            <SelectValue placeholder="Select a department" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Faculty of IT">Faculty of Information Technology</SelectItem>
                            <SelectItem value="Faculty of Engineering">Faculty of Engineering</SelectItem>
                            <SelectItem value="Faculty of Pharmacy">Faculty of Pharmaceutical Sciences</SelectItem>
                            <SelectItem value="UCP Business School">UCP Business School</SelectItem>
                            <SelectItem value="Library Services">Library Services</SelectItem>
                            <SelectItem value="IT Support">IT Support</SelectItem>
                        </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="proposed">Proposed Amount (PKR)</Label>
                    <Input id="proposed" name="proposed" type="number" placeholder="e.g., 5000000" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="justification">Justification</Label>
                    <Textarea id="justification" name="justification" placeholder="Provide a brief justification for the proposed budget..." required />
                  </div>
                </form>
                <DialogFooter>
                  <Button onClick={() => setIsDialogOpen(false)} variant="outline">Cancel</Button>
                  <Button type="submit" form="budget-form">Submit for Approval</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Department</TableHead>
              <TableHead>Approved Budget</TableHead>
              <TableHead>Amount Spent</TableHead>
              <TableHead className="w-[200px]">Utilization</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {budgets.map((budget) => (
              <TableRow key={budget.department}>
                <TableCell className="font-medium">{budget.department}</TableCell>
                <TableCell>{formatCurrency(budget.approved)}</TableCell>
                <TableCell>{formatCurrency(budget.spent)}</TableCell>
                <TableCell>
                    {budget.approved > 0 && <Progress value={(budget.spent / budget.approved) * 100} />}
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="outline" size="sm">View Details</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
