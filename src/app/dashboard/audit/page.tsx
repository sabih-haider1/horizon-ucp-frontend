import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Download } from "lucide-react";

const audits = [
  { id: "AUD-2023-Q4", type: "Financial Statement Audit", period: "Q4 2023", status: "Completed", reportUrl: "#" },
  { id: "AUD-2024-Q1", type: "IT Infrastructure Security Audit", period: "Q1 2024", status: "Completed", reportUrl: "#" },
  { id: "AUD-2024-Q2", type: "Academic Policy Compliance Audit", period: "Q2 2024", status: "In Progress", reportUrl: null },
  { id: "AUD-2024-Q3", type: "Procurement Process Audit", period: "Q3 2024", status: "Scheduled", reportUrl: null },
];

export default function AuditPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Audit and Assurance</CardTitle>
        <CardDescription>View audit schedules, track progress, and access final reports.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Audit Period</TableHead>
              <TableHead>Audit Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {audits.map((audit) => (
              <TableRow key={audit.id}>
                <TableCell className="font-medium">{audit.period}</TableCell>
                <TableCell>{audit.type}</TableCell>
                <TableCell>
                  <Badge variant={
                      audit.status === 'Completed' ? 'secondary' :
                      audit.status === 'In Progress' ? 'default' :
                      'outline'
                    }>{audit.status}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  {audit.status === 'Completed' ? (
                    <Button variant="outline" size="sm">
                        <Download className="mr-2 h-4 w-4" />
                        Download Report
                    </Button>
                  ) : (
                    <Button variant="outline" size="sm" disabled>View Details</Button>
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
