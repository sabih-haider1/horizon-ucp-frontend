
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Book, CheckCircle, Clock, PlusCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const acquisitionRequests = [
  { id: "ACQ-001", title: "Compilers: Principles, Techniques, & Tools", requestedBy: "Dr. Aisha Khan", status: "Pending" },
  { id: "ACQ-002", title: "A Brief History of Time by Stephen Hawking", requestedBy: "L1F22BSSE007", status: "Pending" },
  { id: "ACQ-003", title: "Fundamentals of Electric Circuits", requestedBy: "Dr. Arshad", status: "Approved" },
];

export function AdminLibraryDashboard() {
  const { toast } = useToast();
  
  const handleRequest = (id: string, status: 'Approved' | 'Rejected') => {
      toast({
        title: `Request ${status}`,
        description: `Acquisition request ${id} has been ${status.toLowerCase()}.`
      })
      // In a real app, you'd update the state here.
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Books</CardTitle>
            <Book className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">75,890</div>
            <p className="text-xs text-muted-foreground">+2,012 since last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Books Checked Out</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,234</div>
            <p className="text-xs text-muted-foreground">Across all departments</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue Books</CardTitle>
            <Clock className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">89</div>
            <p className="text-xs text-muted-foreground">Notifications have been sent</p>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle className="font-headline text-2xl">Library Resource Management</CardTitle>
                <CardDescription>Manage book catalog, acquisitions, and circulation.</CardDescription>
            </div>
             <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add New Book
            </Button>
        </CardHeader>
        <CardContent>
          <h3 className="text-lg font-medium mb-4">New Acquisition Requests</h3>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Request ID</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Requested By</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {acquisitionRequests.map((request) => (
                <TableRow key={request.id}>
                  <TableCell className="font-mono text-xs">{request.id}</TableCell>
                  <TableCell className="font-medium">{request.title}</TableCell>
                  <TableCell>{request.requestedBy}</TableCell>
                  <TableCell>
                    <Badge variant={request.status === 'Approved' ? 'secondary' : 'default'}>
                      {request.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {request.status === 'Pending' ? (
                      <div className="flex gap-2 justify-end">
                        <Button size="sm" onClick={() => handleRequest(request.id, 'Approved')}>Approve</Button>
                        <Button size="sm" variant="destructive" onClick={() => handleRequest(request.id, 'Rejected')}>Reject</Button>
                      </div>
                    ) : (
                      <Button size="sm" variant="ghost" disabled>Handled</Button>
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
