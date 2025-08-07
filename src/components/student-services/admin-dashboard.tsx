'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from "@/hooks/use-toast";
import { getCounselingRequests, updateCounselingRequestStatus, type Request, type RequestStatus } from '@/services/counseling';
import { Skeleton } from '@/components/ui/skeleton';

const allStatuses: RequestStatus[] = ['Pending', 'Scheduled', 'Completed'];

export function AdminCounselingDashboard() {
  const { toast } = useToast();
  const [requests, setRequests] = useState<Request[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchRequests() {
      setIsLoading(true);
      try {
        const data = await getCounselingRequests();
        setRequests(data);
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Failed to load requests",
          description: "There was an error fetching counseling requests.",
        });
      } finally {
        setIsLoading(false);
      }
    }
    fetchRequests();
  }, [toast]);

  const handleStatusChange = async (requestId: string, status: RequestStatus) => {
    try {
      await updateCounselingRequestStatus(requestId, status);
      setRequests(prev => prev.map(req => req.id === requestId ? { ...req, status } : req));
      toast({
        title: "Status Updated",
        description: `Request ${requestId} has been marked as ${status}.`
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Update Failed",
        description: "Could not update the request status."
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Counseling Services Management</CardTitle>
        <CardDescription>Review and manage all student counseling requests.</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-2">
            {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-14 w-full" />)}
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Service Type</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requests.map((request) => (
                <TableRow key={request.id}>
                  <TableCell>
                    <p className="font-medium">{request.studentName}</p>
                    <p className="text-sm text-muted-foreground">{request.studentId}</p>
                  </TableCell>
                  <TableCell>{request.type}</TableCell>
                  <TableCell>{request.date}</TableCell>
                  <TableCell>
                    <Badge variant={
                      request.status === 'Completed' ? 'secondary' :
                      request.status === 'Scheduled' ? 'default' :
                      'outline'
                    }>{request.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Change Status</DropdownMenuLabel>
                        {allStatuses
                          .filter(status => status !== request.status)
                          .map(status => (
                            <DropdownMenuItem key={status} onSelect={() => handleStatusChange(request.id, status)}>
                              Mark as {status}
                            </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
