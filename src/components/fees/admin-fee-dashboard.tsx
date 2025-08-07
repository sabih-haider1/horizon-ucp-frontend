'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DollarSign, Search, Users, FileWarning } from "lucide-react";

const allTransactions = [
  { studentId: "L1F22BSSE007", studentName: "Muhammad Ahmad", amount: "PKR 125,000", date: "2024-05-28", status: "Paid" },
  { studentId: "L1F21BBA012", studentName: "Ayesha Siddiqa", amount: "PKR 130,000", date: "2024-05-27", status: "Paid" },
  { studentId: "L1F20PHARM05", studentName: "Bilal Khan", amount: "PKR 150,000", date: "2024-05-26", status: "Pending" },
  { studentId: "L1F23BSEE031", studentName: "Fatima Ali", amount: "PKR 140,000", date: "2024-05-25", status: "Paid" },
  { studentId: "L1F22BSCS101", studentName: "Usman Ghani", amount: "PKR 5,000", date: "2024-05-24", status: "Overdue" },
];

export function AdminFeeDashboard() {

  return (
    <div className="space-y-6">
        <div className="grid gap-6 md:grid-cols-3">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Revenue (Semester)</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">PKR 45.2M</div>
                    <p className="text-xs text-muted-foreground">+5.2% from last semester</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Paid Challans</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">4,805</div>
                    <p className="text-xs text-muted-foreground">95% of total challans</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Overdue Payments</CardTitle>
                    <FileWarning className="h-4 w-4 text-destructive" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-destructive">123</div>
                    <p className="text-xs text-muted-foreground">PKR 1.8M outstanding</p>
                </CardContent>
            </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Fee Collection & Financials</CardTitle>
            <CardDescription>Monitor and manage student fee payments and financial records.</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="flex items-center gap-2 mb-4">
                <Input placeholder="Search by Student ID or Name..." className="max-w-sm"/>
                <Button>
                    <Search className="mr-2 h-4 w-4"/>
                    Search
                </Button>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student ID</TableHead>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Payment Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {allTransactions.map((payment) => (
                  <TableRow key={payment.studentId}>
                    <TableCell className="font-mono text-xs">{payment.studentId}</TableCell>
                    <TableCell className="font-medium">{payment.studentName}</TableCell>
                    <TableCell>{payment.amount}</TableCell>
                    <TableCell>{payment.date}</TableCell>
                    <TableCell>
                      <Badge variant={
                          payment.status === 'Paid' ? 'secondary' :
                          payment.status === 'Pending' ? 'default' : 
                          'destructive'
                        }>{payment.status}</Badge>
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
    </div>
  );
}
