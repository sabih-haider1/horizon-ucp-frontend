'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, BookOpen, Clock, DollarSign } from "lucide-react";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import Link from "next/link";
import { DashboardGrid } from "./dashboard-grid";
import dynamic from 'next/dynamic'
import { Skeleton } from "../ui/skeleton";

const gradesData = [
    { semester: "Fall '23", gpa: 3.5 },
    { semester: "Spring '24", gpa: 3.65 },
]

const chartConfig = {
  gpa: {
    label: "GPA",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

const upcomingDeadlines = [
    { title: "Final Project Submission - CSCI-301", date: "2024-12-10" },
    { title: "Exam Registration Deadline", date: "2024-12-12" },
    { title: "Finals Week Begins", date: "2024-12-15" },
]

const DynamicBarChart = dynamic(
  () => import('recharts').then((mod) => mod.BarChart),
  {
    ssr: false,
    loading: () => <Skeleton className="h-[200px] w-full" />,
  }
);


export function StudentDashboard() {
  return (
    <div className="flex flex-col gap-6">
       <div>
            <h2 className="font-headline text-3xl font-bold tracking-tight">
              Welcome, Student!
            </h2>
            <p className="text-muted-foreground">
              Here's a summary of your academic progress and upcoming tasks.
            </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Current CGPA</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">3.58</div>
                    <p className="text-xs text-muted-foreground">+0.15 from last semester</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Courses Enrolled</CardTitle>
                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">5</div>
                    <p className="text-xs text-muted-foreground">Total of 15 credit hours</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Attendance</CardTitle>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">92%</div>
                    <Progress value={92} className="mt-2 h-2" />
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Fees Due</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-destructive">PKR 15,000</div>
                    <p className="text-xs text-muted-foreground">Due by 2024-09-01</p>
                </CardContent>
            </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
             <Card>
                <CardHeader>
                    <CardTitle>GPA Trend</CardTitle>
                    <CardDescription>Your GPA progression over the last two semesters.</CardDescription>
                </CardHeader>
                <CardContent>
                   <ChartContainer config={chartConfig} className="h-[200px] w-full">
                        <DynamicBarChart accessibilityLayer data={gradesData}>
                             <CartesianGrid vertical={false} />
                             <XAxis
                                dataKey="semester"
                                tickLine={false}
                                tickMargin={10}
                                axisLine={false}
                            />
                             <YAxis hide domain={[2.0, 4.0]} />
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <Bar dataKey="gpa" fill="var(--color-gpa)" radius={4} />
                        </DynamicBarChart>
                    </ChartContainer>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Upcoming Deadlines</CardTitle>
                     <CardDescription>Important dates to keep in mind.</CardDescription>
                </CardHeader>
                <CardContent>
                     <Table>
                        <TableBody>
                            {upcomingDeadlines.map((item) => (
                                <TableRow key={item.title}>
                                    <TableCell>
                                        <p className="font-medium">{item.title}</p>
                                    </TableCell>
                                    <TableCell className="text-right text-muted-foreground">{item.date}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>

        <div>
            <h3 className="font-headline text-2xl font-bold tracking-tight mb-4">
                Portal Modules
            </h3>
            <DashboardGrid />
        </div>
    </div>
  )
}
