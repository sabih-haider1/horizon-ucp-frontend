'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PlusCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const initialRisks = [
  { id: "RSK-001", risk: "Server infrastructure failure during admission period", category: "IT", impact: "High", probability: "Low", status: "Mitigated" },
  { id: "RSK-002", risk: "Data breach of student personal information", category: "Cybersecurity", impact: "Critical", probability: "Low", status: "Action Plan in Place" },
  { id: "RSK-003", risk: "Low student enrollment for new programs", category: "Financial", impact: "Medium", probability: "Medium", status: "Monitoring" },
  { id: "RSK-004", risk: "Compliance failure with HEC academic policies", category: "Regulatory", impact: "High", probability: "Low", status: "Needs Assessment" },
];

type Risk = typeof initialRisks[0];

export function RiskView() {
  const { toast } = useToast();
  const [risks, setRisks] = useState<Risk[]>(initialRisks);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newRisk: Risk = {
      id: `RSK-00${risks.length + 1}`,
      risk: formData.get('description') as string,
      category: formData.get('category') as string,
      impact: formData.get('impact') as string,
      probability: formData.get('probability') as string,
      status: "Needs Assessment",
    };

    if (!newRisk.risk || !newRisk.category || !newRisk.impact || !newRisk.probability) {
       toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "Please fill out all required fields.",
      });
      return;
    }

    setRisks(prev => [newRisk, ...prev]);
    toast({
        title: "Risk Reported",
        description: `The new risk has been logged for assessment.`,
    });
    setIsDialogOpen(false);
    e.currentTarget.reset();
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline text-2xl">Risk Management</CardTitle>
          <CardDescription>Identify, assess, and mitigate operational risks across the university.</CardDescription>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
                <Button>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Report New Risk
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-xl">
                <DialogHeader>
                    <DialogTitle>Report a New Operational Risk</DialogTitle>
                    <DialogDescription>
                        Fill in the details below to log a new risk for assessment by the management team.
                    </DialogDescription>
                </DialogHeader>
                 <form id="risk-form" onSubmit={handleSubmit} className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="description">Risk Description</Label>
                        <Textarea id="description" name="description" placeholder="Describe the potential risk and its possible consequences..." required />
                    </div>
                     <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="category">Risk Category</Label>
                            <Select name="category" required>
                                <SelectTrigger id="category"><SelectValue placeholder="Select category" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="IT">IT</SelectItem>
                                    <SelectItem value="Cybersecurity">Cybersecurity</SelectItem>
                                    <SelectItem value="Financial">Financial</SelectItem>
                                    <SelectItem value="Regulatory">Regulatory</SelectItem>
                                    <SelectItem value="Operational">Operational</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                             <Label htmlFor="impact">Potential Impact</Label>
                            <Select name="impact" required>
                                <SelectTrigger id="impact"><SelectValue placeholder="Select impact" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Critical">Critical</SelectItem>
                                    <SelectItem value="High">High</SelectItem>
                                    <SelectItem value="Medium">Medium</SelectItem>
                                    <SelectItem value="Low">Low</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                         <div className="space-y-2">
                             <Label htmlFor="probability">Probability</Label>
                            <Select name="probability" required>
                                <SelectTrigger id="probability"><SelectValue placeholder="Select probability" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="High">High</SelectItem>
                                    <SelectItem value="Medium">Medium</SelectItem>
                                    <SelectItem value="Low">Low</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                 </form>
                 <DialogFooter>
                    <Button onClick={() => setIsDialogOpen(false)} variant="outline">Cancel</Button>
                    <Button type="submit" form="risk-form">Log Risk</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Risk ID</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Impact</TableHead>
              <TableHead>Probability</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {risks.map((risk) => (
              <TableRow key={risk.id}>
                <TableCell className="font-mono text-xs">{risk.id}</TableCell>
                <TableCell className="font-medium">{risk.risk}</TableCell>
                <TableCell>
                  <Badge variant={risk.impact === 'High' || risk.impact === 'Critical' ? 'destructive' : 'default'}>
                    {risk.impact}
                  </Badge>
                </TableCell>
                <TableCell>{risk.probability}</TableCell>
                <TableCell>
                  <Badge variant={risk.status === 'Mitigated' ? 'secondary' : 'outline'}>{risk.status}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="outline" size="sm">View Plan</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
