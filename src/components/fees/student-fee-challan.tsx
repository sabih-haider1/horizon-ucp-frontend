'use client';

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const initialPayments = [
  { id: "CH-001", description: "Fall 2024 Semester Fee", amount: "PKR 125,000", dueDate: "2024-08-30", status: "Pending" },
  { id: "CH-002", description: "Spring 2024 Semester Fee", amount: "PKR 120,000", dueDate: "2024-01-30", status: "Paid" },
  { id: "CH-003", description: "Library Fine", amount: "PKR 500", dueDate: "2023-11-15", status: "Paid" },
];

export function StudentFeeChallan() {
  const { toast } = useToast();
  const [payments, setPayments] = useState(initialPayments);

  const handlePayment = (paymentId: string) => {
    setPayments(prevPayments => 
      prevPayments.map(p => 
        p.id === paymentId ? { ...p, status: 'Paid' } : p
      )
    );
    toast({
      title: "Payment Successful",
      description: `Payment for challan ${paymentId} has been confirmed.`,
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">My Fee Payments</CardTitle>
        <CardDescription>Manage your fee challans and view payment history.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Challan ID</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {payments.map((payment) => (
              <TableRow key={payment.id}>
                <TableCell className="font-medium">{payment.id}</TableCell>
                <TableCell>{payment.description}</TableCell>
                <TableCell>{payment.amount}</TableCell>
                <TableCell>{payment.dueDate}</TableCell>
                <TableCell>
                  <Badge variant={payment.status === 'Paid' ? 'secondary' : 'destructive'}>{payment.status}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  {payment.status === 'Pending' ? (
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm">Pay Now</Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Confirm Fee Payment</DialogTitle>
                          <DialogDescription>
                            You are about to pay {payment.amount} for {payment.description}. Please enter your card details to proceed.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                           <div className="space-y-2">
                             <Label htmlFor="card-number">Card Number</Label>
                             <Input id="card-number" placeholder="**** **** **** 1234" />
                           </div>
                           <div className="grid grid-cols-3 gap-4">
                             <div className="space-y-2">
                               <Label htmlFor="expiry">Expiry</Label>
                               <Input id="expiry" placeholder="MM/YY" />
                             </div>
                             <div className="space-y-2">
                               <Label htmlFor="cvc">CVC</Label>
                               <Input id="cvc" placeholder="123" />
                             </div>
                              <div className="space-y-2">
                               <Label htmlFor="zip">ZIP</Label>
                               <Input id="zip" placeholder="54000" />
                             </div>
                           </div>
                        </div>
                        <DialogFooter>
                          <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                          </DialogClose>
                          <DialogClose asChild>
                            <Button onClick={() => handlePayment(payment.id)}>Confirm Payment</Button>
                          </DialogClose>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  ) : (
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="outline" size="sm">View Receipt</Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-md">
                            <DialogHeader>
                                <DialogTitle>Payment Receipt</DialogTitle>
                                <DialogDescription>
                                    Official receipt for Challan ID: {payment.id}
                                </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-3 py-4 text-sm">
                                <div className="flex justify-between items-center">
                                    <span className="text-muted-foreground">Description</span>
                                    <span className="font-medium text-right">{payment.description}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-muted-foreground">Payment Date</span>
                                    <span className="font-medium">{payment.dueDate}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-muted-foreground">Transaction ID</span>
                                    <span className="font-mono text-xs">TXN-UCP-{Date.now().toString().slice(-6)}</span>
                                </div>
                                <div className="flex justify-between items-center border-t pt-3 mt-3">
                                    <span className="text-muted-foreground font-bold">Amount Paid</span>
                                    <span className="font-bold text-lg text-primary">{payment.amount}</span>
                                </div>
                            </div>
                            <DialogFooter>
                                <DialogClose asChild>
                                    <Button variant="outline">Close</Button>
                                </DialogClose>
                                <Button>Download PDF</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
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
