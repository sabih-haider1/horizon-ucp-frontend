'use client';

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { PlusCircle, Twitter, Facebook, Instagram } from "lucide-react";

const campaigns = [
  { id: "CAMP-2024-FALL", name: "Fall 2024 Admissions Drive", status: "Active", startDate: "2024-07-01", endDate: "2024-09-15" },
  { id: "CAMP-2024-ALUMNI", name: "Alumni Homecoming 2024", status: "Planning", startDate: "2024-10-01", endDate: "2024-10-31" },
  { id: "CAMP-2024-TECHFEST", name: "UCP TechFest 2024", status: "Completed", startDate: "2024-04-10", endDate: "2024-04-12" },
];

export function PrView() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="font-headline text-2xl">Public Relations & Engagement</CardTitle>
            <CardDescription>Manage PR campaigns, events, and stakeholder engagement.</CardDescription>
          </div>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            New Campaign
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Campaign Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Start Date</TableHead>
                <TableHead>End Date</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {campaigns.map((campaign) => (
                <TableRow key={campaign.id}>
                  <TableCell className="font-medium">{campaign.name}</TableCell>
                  <TableCell>
                    <Badge variant={
                      campaign.status === 'Active' ? 'default' :
                      campaign.status === 'Completed' ? 'secondary' :
                      'outline'
                    }>{campaign.status}</Badge>
                  </TableCell>
                  <TableCell>{campaign.startDate}</TableCell>
                  <TableCell>{campaign.endDate}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">View Details</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
            <CardHeader>
                <CardTitle className="font-headline">Events Calendar</CardTitle>
                <CardDescription>Schedule and view upcoming PR events.</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
                 <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="rounded-md border"
                />
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Social Media</CardTitle>
                <CardDescription>Monitor university social channels.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                    <Twitter className="h-6 w-6 text-sky-500" />
                    <div>
                        <p className="font-medium">UCP Official</p>
                        <p className="text-sm text-muted-foreground">@ucp_lahore</p>
                    </div>
                </div>
                 <div className="flex items-center gap-4">
                    <Facebook className="h-6 w-6 text-blue-600" />
                    <div>
                        <p className="font-medium">University of Central Punjab</p>
                        <p className="text-sm text-muted-foreground">/ucplahore</p>
                    </div>
                </div>
                 <div className="flex items-center gap-4">
                    <Instagram className="h-6 w-6 text-pink-500" />
                    <div>
                        <p className="font-medium">UCP Official</p>
                        <p className="text-sm text-muted-foreground">@ucp_lahore</p>
                    </div>
                </div>
                <Button className="w-full" variant="outline">View Social Feeds</Button>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
