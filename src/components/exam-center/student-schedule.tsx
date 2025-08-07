'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download } from "lucide-react";

const studentSchedule = [
  { course: "CSCI-401 Artificial Intelligence", date: "2024-12-15", time: "09:00 AM - 12:00 PM", location: "Hall A" },
  { course: "CSCI-402 Computer Networks", date: "2024-12-17", time: "01:00 PM - 04:00 PM", location: "Hall B" },
  { course: "CSCI-403 Information Security", date: "2024-12-19", time: "09:00 AM - 12:00 PM", location: "Hall A" },
];

export function StudentExamSchedule() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle>My Datesheet</CardTitle>
                <CardDescription>Your personal exam schedule for the final term.</CardDescription>
            </div>
            <Button>
                <Download className="mr-2 h-4 w-4" />
                Download Roll Number Slip
            </Button>
            </CardHeader>
            <CardContent>
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Course</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Location</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {studentSchedule.map(exam => (
                    <TableRow key={exam.course}>
                    <TableCell className="font-medium">{exam.course}</TableCell>
                    <TableCell>{exam.date}</TableCell>
                    <TableCell>{exam.time}</TableCell>
                    <TableCell>{exam.location}</TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
            </CardContent>
        </Card>
    );
}
