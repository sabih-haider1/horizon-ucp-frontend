import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Target, Lightbulb, TrendingUp, PlusCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const strategicGoals = [
  { 
    id: "SG-01",
    title: "Enhance Academic Excellence and Research Output",
    icon: Lightbulb,
    progress: 65,
    initiatives: [
      { id: "INIT-001", name: "Launch 3 new PhD programs", status: "On Track", owner: "Academics" },
      { id: "INIT-002", name: "Increase research publications by 20%", status: "On Track", owner: "ORIC" },
      { id: "INIT-003", name: "Establish International Research Collaborations", status: "At Risk", owner: "International Office" },
    ]
  },
  { 
    id: "SG-02",
    title: "Improve Campus Infrastructure and Digital Services",
    icon: TrendingUp,
    progress: 40,
    initiatives: [
        { id: "INIT-004", name: "Renovate Business School Building", status: "Completed", owner: "Admin" },
        { id: "INIT-005", name: "Deploy campus-wide high-speed Wi-Fi", status: "In Progress", owner: "IT" },
    ]
  },
  { 
    id: "SG-03",
    title: "Strengthen Industry Linkages and Student Placement",
    icon: Target,
    progress: 80,
    initiatives: [
        { id: "INIT-006", name: "Host Annual Career Fair", status: "Completed", owner: "Placement Office" },
        { id: "INIT-007", name: "Sign 10 new MoUs with industry partners", status: "On Track", owner: "Corporate Relations" },
    ]
  },
];

export default function StrategyPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
            <CardTitle className="font-headline text-2xl">Strategic Planning & Execution</CardTitle>
            <CardDescription>Track progress against the university's long-term strategic goals.</CardDescription>
            </div>
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Initiative
            </Button>
        </CardHeader>
        <CardContent>
            <Accordion type="single" collapsible className="w-full" defaultValue="SG-01">
                {strategicGoals.map((goal) => (
                <AccordionItem value={goal.id} key={goal.id}>
                    <AccordionTrigger>
                        <div className="flex items-center gap-4 w-full pr-4">
                            <goal.icon className="h-6 w-6 text-primary" />
                            <div className="flex-1 text-left">
                                <p className="font-semibold">{goal.title}</p>
                                <Progress value={goal.progress} className="mt-2 h-2" />
                            </div>
                            <span className="text-lg font-bold text-primary">{goal.progress}%</span>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Initiative</TableHead>
                                    <TableHead>Owner</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                             <TableBody>
                                {goal.initiatives.map((initiative) => (
                                    <TableRow key={initiative.id}>
                                        <TableCell>{initiative.name}</TableCell>
                                        <TableCell>{initiative.owner}</TableCell>
                                        <TableCell>{initiative.status}</TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="outline" size="sm">View Details</Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </AccordionContent>
                </AccordionItem>
                ))}
            </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
