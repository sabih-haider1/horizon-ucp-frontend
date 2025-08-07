'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Check, X } from "lucide-react";
import { useToast } from '@/hooks/use-toast';
import { getRequests, updateRequestStatus, type Request, type RequestStatus } from '@/services/procurement';
import { Skeleton } from '@/components/ui/skeleton';

export function ProcurementAdminDashboard() {
  const { toast } = useToast();
  const [requests, setRequests] = useState<Request[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchAllRequests() {
        setIsLoading(true);
        try {
            const data = await getRequests();
            setRequests(data);
        } catch (error) {
            toast({ variant: "destructive", title: "Failed to load procurement requests." });
        } finally {
            setIsLoading(false);
        }
    }
    fetchAllRequests();
  }, [toast]);

  const handleStatusChange = async (requestId: string, status: RequestStatus) => {
    try {
      await updateRequestStatus(requestId, status);
      setRequests(prev => prev.map(req => req.id === requestId ? { ...req, status } : req));
      toast({
        title: "Request Updated",
        description: `Request ${requestId} has been ${status.toLowerCase()}.`
      });
    } catch (error) {
       toast({ variant: "destructive", title: "Failed to update request." });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Procurement Admin Dashboard</CardTitle>
        <CardDescription>Review and manage all departmental procurement requests.</CardDescription>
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
                <TableHead>Request ID</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Item</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requests.map((request) => (
                <TableRow key={request.id}>
                  <TableCell className="font-mono text-xs">{request.id}</TableCell>
                  <TableCell>{request.department}</TableCell>
                  <TableCell className="font-medium">{request.item}</TableCell>
                  <TableCell>{request.date}</TableCell>
                  <TableCell>
                    <Badge variant={
                      request.status === 'Approved' ? 'secondary' :
                      request.status === 'In Process' ? 'default' :
                      request.status === 'Rejected' ? 'destructive' :
                      'outline'
                    }>{request.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {request.status === 'Pending Approval' ? (
                      <div className="flex gap-2 justify-end">
                        <Button size="sm" variant="outline" onClick={() => handleStatusChange(request.id, 'Approved')}>
                            <Check className="mr-2 h-4 w-4" /> Approve
                        </Button>
                        <Button size="sm" variant="destructive" onClick={() => handleStatusChange(request.id, 'Rejected')}>
                            <X className="mr-2 h-4 w-4" /> Reject
                        </Button>
                      </div>
                    ) : (
                      <Button size="sm" variant="ghost" disabled>No actions</Button>
                    )}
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
