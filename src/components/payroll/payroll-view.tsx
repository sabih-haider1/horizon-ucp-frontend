'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useToast } from '@/hooks/use-toast';

const initialEmployees = [
    { id: "EMP-001", name: "Dr. Arshad", department: "Computer Science", salary: "PKR 250,000", status: "Paid" },
    { id: "EMP-002", name: "Ms. Fatima", department: "Business School", salary: "PKR 220,000", status: "Paid" },
    { id: "EMP-003", name: "Mr. Bilal", department: "IT Support", salary: "PKR 90,000", status: "Pending" },
    { id: "EMP-004", name: "Dr. Sobia", department: "Pharmacy", salary: "PKR 240,000", status: "Paid" },
    { id: "EMP-005", name: "Mr. Jawad", department: "Library Services", salary: "PKR 75,000", status: "Pending" },
];

type EmployeeStatus = 'Paid' | 'Pending';

export function PayrollView() {
  const { toast } = useToast();
  const [employees, setEmployees] = useState(initialEmployees);

  const handleProcessPayment = (employeeId: string) => {
    setEmployees(prev => 
      prev.map(emp => 
        emp.id === employeeId ? { ...emp, status: 'Paid' as EmployeeStatus } : emp
      )
    );
    toast({
      title: 'Payment Processed',
      description: `Payment for employee ${employeeId} has been successfully processed.`,
    });
  };

  const handleProcessAll = () => {
    const pendingCount = employees.filter(e => e.status === 'Pending').length;
    if (pendingCount === 0) {
      toast({
        title: 'No Pending Payments',
        description: 'All payrolls for the selected month are already processed.',
      });
      return;
    }
    
    setEmployees(prev => 
      prev.map(emp => 
        emp.status === 'Pending' ? { ...emp, status: 'Paid' as EmployeeStatus } : emp
      )
    );
    toast({
      title: 'All Pending Payments Processed',
      description: `${pendingCount} payroll(s) have been successfully processed.`,
    });
  };


  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline text-2xl">Payroll Management</CardTitle>
          <CardDescription>Process and manage staff payroll for the current month.</CardDescription>
        </div>
        <div className="flex items-center gap-4">
            <Select defaultValue="2024-05">
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select Month" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="2024-05">May 2024</SelectItem>
                    <SelectItem value="2024-04">April 2024</SelectItem>
                    <SelectItem value="2024-03">March 2024</SelectItem>
                </SelectContent>
            </Select>
            <Button onClick={handleProcessAll}>Process All Pending</Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Employee ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Salary</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {employees.map((employee) => (
              <TableRow key={employee.id}>
                <TableCell className="font-medium">{employee.id}</TableCell>
                <TableCell>{employee.name}</TableCell>
                <TableCell>{employee.department}</TableCell>
                <TableCell>{employee.salary}</TableCell>
                <TableCell>
                   <Badge variant={employee.status === 'Paid' ? 'secondary' : 'destructive'}>
                    {employee.status === 'Paid' ? <CheckCircle className="mr-1 h-3 w-3" /> : <Clock className="mr-1 h-3 w-3" />}
                    {employee.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  {employee.status === 'Pending' ? (
                    <Button size="sm" onClick={() => handleProcessPayment(employee.id)}>Process Payment</Button>
                  ) : (
                    <Button variant="outline" size="sm">View Payslip</Button>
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
