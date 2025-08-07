'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { getCounselingRequests, addCounselingRequest, type Request } from '@/services/counseling';
import { Skeleton } from '@/components/ui/skeleton';

export function StudentCounselingView() {
  const { toast } = useToast();
  const [appointments, setAppointments] = useState<Request[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serviceType, setServiceType] = useState('');
  const [reason, setReason] = useState('');
  
  useEffect(() => {
    async function fetchRequests() {
      setIsLoading(true);
      try {
        const data = await getCounselingRequests();
        // In a real app, this would be filtered by current user.
        // For this mock, we'll just show the ones associated with the mocked student.
        setAppointments(data.filter(r => r.studentId === 'L1F22BSSE007')); 
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Failed to load requests",
          description: "There was an error fetching your appointment history.",
        });
      } finally {
        setIsLoading(false);
      }
    }
    fetchRequests();
  }, [toast]);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceType || !reason) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please select a service type and provide a reason.',
      });
      return;
    }
    
    setIsSubmitting(true);
    try {
      const newAppointment = await addCounselingRequest({ type: serviceType, reason });
      setAppointments(prev => [newAppointment, ...prev]);
      toast({
        title: 'Request Submitted',
        description: 'Your appointment request has been submitted.',
      });
      setServiceType('');
      setReason('');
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
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Request a Counseling Session</CardTitle>
            <CardDescription>Book an appointment with our student support team.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="service-type">Type of Service</Label>
                <Select value={serviceType} onValueChange={setServiceType} required>
                  <SelectTrigger id="service-type">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Academic Advising">Academic Advising</SelectItem>
                    <SelectItem value="Career Counseling">Career Counseling</SelectItem>
                    <SelectItem value="Personal Counseling">Personal Counseling</SelectItem>
                    <SelectItem value="Other Inquiry">Other Inquiry</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="reason">Reason for Appointment</Label>
                <Textarea 
                  id="reason" 
                  placeholder="Briefly describe what you'd like to discuss..." 
                  rows={5}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Request'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-3">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">My Appointments</CardTitle>
            <CardDescription>Track the status of your counseling requests.</CardDescription>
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
                    <TableHead>Request ID</TableHead>
                    <TableHead>Service</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {appointments.map((request) => (
                    <TableRow key={request.id}>
                      <TableCell className="font-mono text-xs">{request.id}</TableCell>
                      <TableCell className="font-medium">{request.type}</TableCell>
                      <TableCell>{request.date}</TableCell>
                      <TableCell>
                        <Badge variant={
                          request.status === 'Completed' ? 'secondary' :
                          request.status === 'Scheduled' ? 'default' :
                          'outline'
                        }>{request.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                         <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm">View Details</Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Appointment Details</DialogTitle>
                                <DialogDescription>
                                  Details for your appointment request {request.id}.
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4 py-4">
                                <div className="grid grid-cols-3 items-center gap-4">
                                  <Label className="text-right">Request ID</Label>
                                  <span className="col-span-2 font-mono text-sm">{request.id}</span>
                                </div>
                                <div className="grid grid-cols-3 items-center gap-4">
                                  <Label className="text-right">Service Type</Label>
                                  <span className="col-span-2">{request.type}</span>
                                </div>
                                <div className="grid grid-cols-3 items-center gap-4">
                                  <Label className="text-right">Reason</Label>
                                  <p className="col-span-2 text-sm">{request.reason}</p>
                                </div>
                                <div className="grid grid-cols-3 items-center gap-4">
                                  <Label className="text-right">Status</Label>
                                  <Badge variant={
                                    request.status === 'Completed' ? 'secondary' :
                                    request.status === 'Scheduled' ? 'default' :
                                    'outline'
                                  }>{request.status}</Badge>
                                </div>
                                {request.status === 'Scheduled' && (
                                  <div className="space-y-2 rounded-md border bg-muted p-4">
                                    <h4 className="font-semibold">Session Details</h4>
                                    <p className="text-sm text-muted-foreground">Your session is scheduled with <strong>Dr. Anum Fatima</strong> on <strong>{new Date(request.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} at 11:00 AM</strong> in the Student Services Center.</p>
                                  </div>
                                )}
                                {request.status === 'Completed' && (
                                  <div className="space-y-2 rounded-md border bg-muted p-4">
                                    <h4 className="font-semibold">Counselor Notes</h4>
                                    <p className="text-sm text-muted-foreground">The student was advised on course selection strategies for the upcoming semester, focusing on balancing workload and prerequisites. A follow-up session is recommended before the enrollment deadline.</p>
                                  </div>
                                )}
                              </div>
                              <DialogFooter>
                                  <DialogClose asChild>
                                      <Button variant="outline">Close</Button>
                                  </DialogClose>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
