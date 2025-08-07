'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, FileText, Wrench, Landmark } from "lucide-react";
import { DashboardGrid } from "./dashboard-grid";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis, Pie, PieChart } from "recharts"
import dynamic from 'next/dynamic'
import { Skeleton } from "../ui/skeleton";

const enrollmentData = [
  { year: "2020", total: 4500 },
  { year: "2021", total: 4800 },
  { year: "2022", total: 5200 },
  { year: "2023", total: 5500 },
  { year: "2024", total: 6100 },
]

const enrollmentChartConfig = {
  total: {
    label: "Students",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

const budgetData = [
  { department: "Academics", spent: 4500000, color: "hsl(var(--chart-1))" },
  { department: "Admin", spent: 3200000, color: "hsl(var(--chart-2))" },
  { department: "IT", spent: 1800000, color: "hsl(var(--chart-3))" },
  { department: "Infrastructure", spent: 5500000, color: "hsl(var(--chart-4))" },
]

const budgetChartConfig = {
  spent: {
    label: "Spent",
  },
  Academics: {
    label: "Academics",
    color: "hsl(var(--chart-1))",
  },
  Admin: {
    label: "Admin",
    color: "hsl(var(--chart-2))",
  },
  IT: {
    label: "IT",
    color: "hsl(var(--chart-3))",
  },
  Infrastructure: {
    label: "Infrastructure",
    color: "hsl(var(--chart-4))",
  },
} satisfies ChartConfig

const DynamicBarChart = dynamic(
  () => import('recharts').then((mod) => mod.BarChart),
  {
    ssr: false,
    loading: () => <Skeleton className="h-[250px] w-full" />,
  }
);

const DynamicPieChart = dynamic(
  () => import('recharts').then((mod) => mod.PieChart),
  {
    ssr: false,
    loading: () => <Skeleton className="h-[250px] w-full flex items-center justify-center">Loading Chart...</Skeleton>,
  }
);


export function AdminDashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-headline text-3xl font-bold tracking-tight">
          Administrator Dashboard
        </h2>
        <p className="text-muted-foreground">
          A high-level overview of the university's key metrics and operations.
        </p>
      </div>

       <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">6,152</div>
                    <p className="text-xs text-muted-foreground">+11% from last year</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Admission Apps</CardTitle>
                    <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">+1,234</div>
                    <p className="text-xs text-muted-foreground">250 pending review</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active IT Tickets</CardTitle>
                    <Wrench className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">42</div>
                    <p className="text-xs text-muted-foreground">8 unresolved since yesterday</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Budget Utilization</CardTitle>
                    <Landmark className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">78%</div>
                     <p className="text-xs text-muted-foreground">Total for fiscal year 2024</p>
                </CardContent>
            </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>Enrollment Trends</CardTitle>
                    <CardDescription>Student enrollment from 2020-2024.</CardDescription>
                </CardHeader>
                <CardContent>
                   <ChartContainer config={enrollmentChartConfig} className="h-[250px] w-full">
                        <DynamicBarChart accessibilityLayer data={enrollmentData}>
                             <CartesianGrid vertical={false} />
                             <XAxis
                                dataKey="year"
                                tickLine={false}
                                tickMargin={10}
                                axisLine={false}
                            />
                            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                            <Bar dataKey="total" fill="var(--color-total)" radius={8} />
                        </DynamicBarChart>
                    </ChartContainer>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Budget Spending by Division</CardTitle>
                    <CardDescription>Breakdown of expenses for the current fiscal year.</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-center">
                    <ChartContainer config={budgetChartConfig} className="h-[250px] w-full">
                        <DynamicPieChart>
                            <ChartTooltip content={<ChartTooltipContent nameKey="department" hideLabel />} />
                            <Pie data={budgetData} dataKey="spent" nameKey="department" innerRadius={60} />
                        </DynamicPieChart>
                    </ChartContainer>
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
