'use client';

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useToast } from "@/hooks/use-toast";
import { getRequests, updateRequestStatus, type Request, type RequestStatus } from '@/services/it-support';
import { Skeleton } from '@/components/ui/skeleton';

export function ItAdminDashboard() {
  const { toast } = useToast();
  const [requests, setRequests] =useState<Request[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchRequests() {
      setIsLoading(true);
      try {
        const data = await getRequests();
        setRequests(data);
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Failed to load requests",
          description: "There was an error fetching support tickets.",
        });
      } finally {
        setIsLoading(false);
      }
    }
    fetchRequests();
  }, [toast]);

  const handleStatusChange = async (requestId: string, status: RequestStatus) => {
    try {
      await updateRequestStatus(requestId, status);
      setRequests(prev => prev.map(req => req.id === requestId ? { ...req, status } : req));
      toast({
        title: "Status Updated",
        description: `Ticket ${requestId} has been marked as ${status}.`
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Update Failed",
        description: "Could not update the ticket status."
      });
    }
  };

  const statusOptions: RequestStatus[] = ['Open', 'In Progress', 'Resolved'];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">IT Support Dashboard</CardTitle>
        <CardDescription>View and manage all active IT support tickets across the university.</CardDescription>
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
                <TableHead>Ticket ID</TableHead>
                <TableHead>Issue</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Submitted On</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requests.map((request) => (
                <TableRow key={request.id}>
                  <TableCell className="font-mono text-xs">{request.id}</TableCell>
                  <TableCell className="font-medium">{request.issue}</TableCell>
                  <TableCell>{request.location}</TableCell>
                  <TableCell>{request.date}</TableCell>
                  <TableCell>
                    <Badge variant={
                      request.status === 'Resolved' ? 'secondary' :
                      request.status === 'In Progress' ? 'default' :
                      'destructive'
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
                        {statusOptions.filter(status => status !== request.status).map(status => (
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
