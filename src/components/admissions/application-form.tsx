'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from '@/components/ui/textarea';
import { Progress } from "@/components/ui/progress";
import { useToast } from '@/hooks/use-toast';
import { CheckCircle, FileText } from 'lucide-react';

const steps = [
  { id: 1, title: 'Personal Information' },
  { id: 2, title: 'Academic Records' },
  { id: 3, title: 'Program Selection' },
  { id: 4, title: 'Document Upload' },
  { id: 5, title: 'Review & Submit' },
];

const initialFormData = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  prevInstitute: '',
  degree: '',
  grades: '',
  faculty: '',
  program: '',
};

export function ApplicationForm() {
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [applicationId, setApplicationId] = useState('');

  const handleNext = () => {
    setCurrentStep((prev) => (prev < steps.length ? prev + 1 : prev));
  };

  const handlePrev = () => {
    setCurrentStep((prev) => (prev > 1 ? prev - 1 : prev));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };
  
  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({...prev, [name]: value}));
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Generate a mock application ID
    const newId = `UCP-APP-${Math.floor(10000 + Math.random() * 90000)}`;
    setApplicationId(newId);
    setIsSubmitted(true);
    toast({
      title: "Application Submitted!",
      description: `Your application (${newId}) has been received.`,
    });
  };

  if (isSubmitted) {
    return (
       <Card>
         <CardHeader>
           <CardTitle className="font-headline text-2xl">Application Submitted</CardTitle>
           <CardDescription>Thank you for applying to the University of Central Punjab.</CardDescription>
         </CardHeader>
         <CardContent className="flex flex-col items-center justify-center text-center space-y-4 py-12">
            <CheckCircle className="h-20 w-20 text-green-500" />
            <h3 className="text-xl font-semibold">Your Application is Under Review</h3>
            <p className="text-muted-foreground">
                Your Application ID is <span className="font-bold text-primary">{applicationId}</span>.
            </p>
            <p>You will be notified about the next steps via email.</p>
            <Button onClick={() => {
                setIsSubmitted(false);
                setCurrentStep(1);
                setFormData(initialFormData);
            }}>
                Submit Another Application
            </Button>
         </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">New Admission Application</CardTitle>
        <CardDescription>
          Step {currentStep}: {steps[currentStep-1].title}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Progress value={(currentStep / steps.length) * 100} className="mb-6" />
        <form id="application-form" onSubmit={handleSubmit}>
          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input id="fullName" value={formData.fullName} onChange={handleChange} required />
                 </div>
                 <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" value={formData.email} onChange={handleChange} required />
                 </div>
              </div>
              <div className="space-y-2">
                 <Label htmlFor="phone">Phone Number</Label>
                 <Input id="phone" type="tel" value={formData.phone} onChange={handleChange} required />
              </div>
              <div className="space-y-2">
                 <Label htmlFor="address">Mailing Address</Label>
                 <Textarea id="address" value={formData.address} onChange={handleChange} required />
              </div>
            </div>
          )}
          {currentStep === 2 && (
             <div className="space-y-4">
              <div className="space-y-2">
                  <Label htmlFor="prevInstitute">Previous Institute</Label>
                  <Input id="prevInstitute" value={formData.prevInstitute} onChange={handleChange} required />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <Label htmlFor="degree">Degree / Certificate</Label>
                    <Input id="degree" value={formData.degree} onChange={handleChange} required />
                 </div>
                 <div className="space-y-2">
                    <Label htmlFor="grades">Grades / GPA</Label>
                    <Input id="grades" value={formData.grades} onChange={handleChange} required />
                 </div>
              </div>
            </div>
          )}
           {currentStep === 3 && (
             <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="faculty">Select Faculty</Label>
                    <Select name="faculty" onValueChange={(value) => handleSelectChange('faculty', value)} defaultValue={formData.faculty}>
                        <SelectTrigger id="faculty">
                            <SelectValue placeholder="Choose a faculty" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Faculty of IT">Faculty of Information Technology</SelectItem>
                            <SelectItem value="UCP Business School">UCP Business School</SelectItem>
                            <SelectItem value="Faculty of Engineering">Faculty of Engineering</SelectItem>
                            <SelectItem value="Faculty of Pharmacy">Faculty of Pharmaceutical Sciences</SelectItem>
                            <SelectItem value="Faculty of Humanities">Faculty of Humanities & Social Sciences</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="program">Select Program</Label>
                    <Select name="program" onValueChange={(value) => handleSelectChange('program', value)} defaultValue={formData.program} disabled={!formData.faculty}>
                        <SelectTrigger id="program">
                            <SelectValue placeholder="Choose a program" />
                        </SelectTrigger>
                        <SelectContent>
                           {/* This would be dynamically populated in a real app */}
                           <SelectItem value="BS Computer Science">BS Computer Science</SelectItem>
                           <SelectItem value="BS Software Engineering">BS Software Engineering</SelectItem>
                           <SelectItem value="BBA (Hons)">BBA (Hons)</SelectItem>
                           <SelectItem value="Pharm-D">Pharm-D</SelectItem>
                           <SelectItem value="BS Psychology">BS Psychology</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
          )}
          {currentStep === 4 && (
             <div className="space-y-4">
                 <div className="space-y-2">
                    <Label htmlFor="transcript">Academic Transcript / Marksheet</Label>
                    <Input id="transcript" type="file" required />
                 </div>
                 <div className="space-y-2">
                    <Label htmlFor="id-card">ID Card / B-Form</Label>
                    <Input id="id-card" type="file" required />
                 </div>
             </div>
          )}
          {currentStep === 5 && (
            <div className="space-y-6">
                <div className="space-y-4">
                    <h4 className="font-semibold">Personal Information</h4>
                    <div className="text-sm text-muted-foreground grid grid-cols-2 gap-2">
                       <p><strong>Full Name:</strong> {formData.fullName}</p>
                       <p><strong>Email:</strong> {formData.email}</p>
                       <p><strong>Phone:</strong> {formData.phone}</p>
                       <p><strong>Address:</strong> {formData.address}</p>
                    </div>
                </div>
                 <div className="space-y-4">
                    <h4 className="font-semibold">Academic & Program Details</h4>
                    <div className="text-sm text-muted-foreground grid grid-cols-2 gap-2">
                       <p><strong>Institute:</strong> {formData.prevInstitute}</p>
                       <p><strong>Degree:</strong> {formData.degree}</p>
                       <p><strong>Grades:</strong> {formData.grades}</p>
                       <p><strong>Faculty:</strong> {formData.faculty}</p>
                       <p><strong>Program:</strong> {formData.program}</p>
                    </div>
                </div>
                 <div className="flex items-center p-4 bg-muted rounded-lg">
                    <FileText className="h-6 w-6 mr-4 text-primary"/>
                    <div>
                        <p className="font-semibold">Documents Ready for Upload</p>
                        <p className="text-sm text-muted-foreground">Your documents will be uploaded upon submission.</p>
                    </div>
                </div>
            </div>
          )}
        </form>
      </CardContent>
      <CardFooter className="flex justify-between">
        {currentStep > 1 ? (
          <Button variant="outline" onClick={handlePrev}>Previous</Button>
        ) : <div />}
        {currentStep < steps.length ? (
          <Button onClick={handleNext}>Next Step</Button>
        ) : (
          <Button type="submit" form="application-form">Submit Application</Button>
        )}
      </CardFooter>
    </Card>
  );
}
