'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PlusCircle } from "lucide-react";
import { useToast } from '@/hooks/use-toast';
import { getRequests, addRequest, type Request } from '@/services/procurement';
import { Skeleton } from '@/components/ui/skeleton';

export function ProcurementRequestForm() {
  const { toast } = useToast();
  const [requests, setRequests] = useState<Request[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [department, setDepartment] = useState('');
  const [itemDescription, setItemDescription] = useState('');
  const [quantity, setQuantity] = useState('');
  const [justification, setJustification] = useState('');

  useEffect(() => {
    async function fetchUserRequests() {
        setIsLoading(true);
        try {
            const allRequests = await getRequests();
            // In a real app, this would be filtered by user ID
            setRequests(allRequests.slice(0, 3)); 
        } catch (error) {
            toast({ variant: "destructive", title: "Failed to load your requests." });
        } finally {
            setIsLoading(false);
        }
    }
    fetchUserRequests();
  }, [toast]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!department || !itemDescription || !quantity || !justification) {
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "Please fill out all required fields.",
      });
      return;
    }

    try {
        const newRequest = await addRequest({
            item: `${quantity}x ${itemDescription}`,
            department: department,
        });
        setRequests(prev => [newRequest, ...prev]);
        
        // Reset form
        setDepartment('');
        setItemDescription('');
        setQuantity('');
        setJustification('');

        toast({
          title: "Request Submitted!",
          description: `Your request (${newRequest.id}) has been submitted for approval.`,
        });
    } catch(error) {
        toast({ variant: "destructive", title: "Failed to submit request." });
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Submit Procurement Request</CardTitle>
          <CardDescription>Fill out the form to request new goods or services for your department.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="department">Requesting Department</Label>
              <Select onValueChange={setDepartment} value={department} required>
                <SelectTrigger id="department">
                  <SelectValue placeholder="Select your department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Faculty of IT">Faculty of Information Technology</SelectItem>
                  <SelectItem value="Faculty of Engineering">Faculty of Engineering</SelectItem>
                  <SelectItem value="Faculty of Pharmacy">Faculty of Pharmaceutical Sciences</SelectItem>
                  <SelectItem value="UCP Business School">UCP Business School</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="item-description">Item Description & Specifications</Label>
              <Textarea 
                id="item-description" 
                placeholder="e.g., Dell Latitude 5420, 16GB RAM, 512GB SSD" 
                value={itemDescription}
                onChange={e => setItemDescription(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input 
                    id="quantity" 
                    type="number" 
                    placeholder="e.g., 10" 
                    value={quantity}
                    onChange={e => setQuantity(e.target.value)}
                    required
                  />
              </div>
               <div className="space-y-2">
                  <Label htmlFor="justification">Business Justification</Label>
                  <Input 
                    id="justification" 
                    placeholder="e.g., For new faculty members" 
                    value={justification}
                    onChange={e => setJustification(e.target.value)}
                    required
                  />
              </div>
            </div>
             <div className="space-y-2">
                  <Label htmlFor="attachment">Attach Quotation (Optional)</Label>
                  <Input id="attachment" type="file" />
              </div>
            <Button type="submit">
              <PlusCircle className="mr-2 h-4 w-4" />
              Submit Request
            </Button>
          </form>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">My Requests</CardTitle>
          <CardDescription>Track the status of your procurement requests.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
             <div className="space-y-2">
                {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-14 w-full" />)}
            </div>
          ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Request</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requests.map((request) => (
                <TableRow key={request.id}>
                  <TableCell>
                    <p className="font-medium">{request.id}</p>
                    <p className="text-sm text-muted-foreground truncate">{request.item}</p>
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant={
                      request.status === 'Approved' ? 'secondary' :
                      request.status === 'In Process' ? 'default' :
                      request.status === 'Rejected' ? 'destructive' :
                      'outline'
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
