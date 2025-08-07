'use client';

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const suggestedCourses = [
  { code: "CSCI-401", title: "Artificial Intelligence", credits: 3, sections: ["A", "B", "C"] },
  { code: "CSCI-402", title: "Computer Networks", credits: 3, sections: ["A", "B"] },
  { code: "CSCI-403", title: "Information Security", credits: 3, sections: ["A", "C", "D"] },
];

const allCoursesData = [
    { code: "CSCI-101", title: "Intro to Computer Science", credits: 3, department: "Computer Science" },
    { code: "MATH-101", title: "Calculus I", credits: 3, department: "Mathematics" },
    { code: "PHYS-101", title: "Physics I", credits: 4, department: "Physics" },
    { code: "CSCI-401", title: "Artificial Intelligence", credits: 3, department: "Computer Science" },
    { code: "CSCI-402", title: "Computer Networks", credits: 3, department: "Computer Science" },
    { code: "BBA-201", title: "Principles of Marketing", credits: 3, department: "Business" },
    { code: "HUM-111", title: "Communication Skills", credits: 2, department: "Humanities" },
    { code: "EE-201", title: "Circuit Analysis", credits: 4, department: "Electrical Engineering" },
]

export function StudentEnrollment() {
  const { toast } = useToast();
  const [allCourses, setAllCourses] = useState(allCoursesData);
  const [searchQuery, setSearchQuery] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  
  const handleExpressEnroll = () => {
    toast({
      title: "Enrollment Successful!",
      description: "You have been enrolled in the suggested courses.",
    });
  };

  const handleCustomEnroll = () => {
     toast({
      title: "Courses Added to Timetable",
      description: "Please finalize your timetable before the deadline.",
    });
  }
  
  const handleSearch = () => {
    let filteredCourses = allCoursesData;

    if (searchQuery) {
        filteredCourses = filteredCourses.filter(course => 
            course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            course.code.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    if (departmentFilter !== 'all') {
        filteredCourses = filteredCourses.filter(course => course.department === departmentFilter);
    }
    
    setAllCourses(filteredCourses);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Course Enrollment</CardTitle>
        <CardDescription>Select your courses for the upcoming semester.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="express" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="express">Express Enrollment</TabsTrigger>
            <TabsTrigger value="custom">Custom Enrollment</TabsTrigger>
          </TabsList>
          <TabsContent value="express">
            <Card className="mt-4">
              <CardHeader>
                <CardTitle>Express Enrollment</CardTitle>
                <CardDescription>We've suggested a schedule for you. Just pick a section for each course.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Course</TableHead>
                      <TableHead>Credits</TableHead>
                      <TableHead>Section</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {suggestedCourses.map(course => (
                      <TableRow key={course.code}>
                        <TableCell>
                          <p className="font-medium">{course.code}</p>
                          <p className="text-sm text-muted-foreground">{course.title}</p>
                        </TableCell>
                        <TableCell>{course.credits}</TableCell>
                        <TableCell>
                          <RadioGroup defaultValue={course.sections[0]} className="flex gap-4">
                            {course.sections.map(section => (
                              <div key={section} className="flex items-center space-x-2">
                                <RadioGroupItem value={section} id={`${course.code}-${section}`} />
                                <Label htmlFor={`${course.code}-${section}`}>{section}</Label>
                              </div>
                            ))}
                          </RadioGroup>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <div className="flex justify-end">
                    <Button onClick={handleExpressEnroll}>Enroll in Selected Courses</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="custom">
            <Card className="mt-4">
              <CardHeader>
                <CardTitle>Custom Enrollment</CardTitle>
                <CardDescription>Manually select your courses, sections, and build your own timetable.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4 mb-4">
                    <Input 
                      placeholder="Search by course code or title..." 
                      className="flex-1"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    />
                     <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                        <SelectTrigger className="w-[220px]">
                            <SelectValue placeholder="Filter by Dept." />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Departments</SelectItem>
                            <SelectItem value="Computer Science">Computer Science</SelectItem>
                            <SelectItem value="Mathematics">Mathematics</SelectItem>
                            <SelectItem value="Physics">Physics</SelectItem>
                            <SelectItem value="Business">Business</SelectItem>
                            <SelectItem value="Humanities">Humanities</SelectItem>
                            <SelectItem value="Electrical Engineering">Electrical Engineering</SelectItem>
                        </SelectContent>
                    </Select>
                    <Button onClick={handleSearch}>Search</Button>
                </div>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[50px]"></TableHead>
                            <TableHead>Course</TableHead>
                            <TableHead>Department</TableHead>
                            <TableHead>Credits</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {allCourses.map(course => (
                            <TableRow key={course.code}>
                                <TableCell>
                                    <Checkbox id={`select-${course.code}`}/>
                                </TableCell>
                                <TableCell>
                                    <Label htmlFor={`select-${course.code}`} className="font-medium cursor-pointer">{course.title}</Label>
                                    <p className="text-sm text-muted-foreground">{course.code}</p>
                                </TableCell>
                                <TableCell>{course.department}</TableCell>
                                <TableCell>{course.credits}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                 </Table>
                 <div className="flex justify-end mt-4">
                    <Button onClick={handleCustomEnroll}>Add Selected Courses to Timetable</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
