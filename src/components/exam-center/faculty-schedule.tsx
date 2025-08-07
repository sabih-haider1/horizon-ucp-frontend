'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const facultySchedule = [
  { course: "CSCI-401 Artificial Intelligence", date: "2024-12-15", time: "09:00 AM - 12:00 PM", location: "Hall A", duty: "Primary Invigilator" },
  { course: "PHYS-101 Physics I", date: "2024-12-16", time: "01:00 PM - 04:00 PM", location: "Hall C", duty: "Support Invigilator" },
  { course: "CSCI-402 Computer Networks", date: "2024-12-17", time: "01:00 PM - 04:00 PM", location: "Hall B", duty: "Primary Invigilator" },
];

export function FacultyDutySchedule() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>My Invigilation Schedule</CardTitle>
                <CardDescription>Your assigned duties for the final term examinations.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Course</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Duty</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {facultySchedule.map(exam => (
                    <TableRow key={exam.course}>
                        <TableCell className="font-medium">{exam.course}</TableCell>
                        <TableCell>{exam.date}</TableCell>
                        <TableCell>{exam.time}</TableCell>
                        <TableCell>{exam.location}</TableCell>
                        <TableCell>{exam.duty}</TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
