'use client';

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { getRequests, addRequest, type Request } from '@/services/it-support';
import { Skeleton } from '@/components/ui/skeleton';

export function ItRequestForm() {
  const { toast } = useToast();
  const [requests, setRequests] = useState<Request[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [issueType, setIssueType] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  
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
          description: "There was an error fetching your support tickets.",
        });
      } finally {
        setIsLoading(false);
      }
    }
    fetchRequests();
  }, [toast]);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!issueType || !description) {
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "Please fill out all required fields.",
      });
      return;
    }

    setIsSubmitting(true);
    try {
        const newRequest = await addRequest({
            issue: description,
            type: issueType,
            location: location
        });
        
        setRequests(prev => [newRequest, ...prev]);

        // Reset form
        setIssueType('');
        setLocation('');
        setDescription('');

        toast({
          title: "Request Submitted!",
          description: `Your ticket (${newRequest.id}) has been created.`,
        });
    } catch (error) {
         toast({
            variant: "destructive",
            title: "Submission Failed",
            description: "Could not submit your request. Please try again.",
        });
    } finally {
        setIsSubmitting(false);
    }
  };


  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Submit an IT Support Request</CardTitle>
          <CardDescription>Facing an IT issue? Let us know, and we'll get it sorted.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="issue-type">Type of Issue</Label>
                <Select onValueChange={setIssueType} value={issueType} required>
                  <SelectTrigger id="issue-type">
                    <SelectValue placeholder="Select issue type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="network">Network/Wi-Fi</SelectItem>
                    <SelectItem value="hardware">Hardware</SelectItem>
                    <SelectItem value="software">Software</SelectItem>
                    <SelectItem value="login">Login/Credentials</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location (Room No.)</Label>
                <Input 
                  id="location" 
                  placeholder="e.g., C-301" 
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Issue Description</Label>
              <Textarea 
                id="description" 
                placeholder="Please describe the issue in detail..." 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>
            <Button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Submitting...' : 'Submit Request'}</Button>
          </form>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">My Requests</CardTitle>
          <CardDescription>Track the status of your submitted requests.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
             <div className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
            </div>
          ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ticket</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requests.map((request) => (
                <TableRow key={request.id}>
                  <TableCell>
                    <p className="font-medium">{request.id}</p>
                    <p className="text-sm text-muted-foreground truncate">{request.issue}</p>
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant={
                      request.status === 'Resolved' ? 'secondary' :
                      request.status === 'In Progress' ? 'default' :
                      'destructive'
                    }>{request.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
