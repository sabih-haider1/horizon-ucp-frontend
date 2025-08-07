
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useToast } from '@/hooks/use-toast';
import { useUser, type UserRole } from '@/context/UserContext';
import { Copy } from 'lucide-react';

const sampleUsers = [
  { role: 'Student' as const, email: 'm.ahmad@ucp.edu.pk', password: 'password123' },
  { role: 'Faculty' as const, email: 'a.khan@ucp.edu.pk', password: 'password456' },
  { role: 'Admin' as const, email: 'admin.user@ucp.edu.pk', password: 'password789' },
];

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const { setRole } = useUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [resetEmail, setResetEmail] = useState('');
  const [isResetDialogOpen, setIsResetDialogOpen] = useState(false);


  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const matchedUser = sampleUsers.find(u => u.email === email && u.password === password);

    if (matchedUser) {
        setRole(matchedUser.role);
        router.push('/dashboard');
        toast({
            title: "Login Successful",
            description: `Welcome! You are now logged in as ${matchedUser.role}.`
        })
    } else {
        toast({
            variant: "destructive",
            title: "Login Failed",
            description: "Invalid email or password. Please try again.",
        });
    }
  };

  const handlePasswordResetRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail) {
        toast({
            variant: "destructive",
            title: "Email Required",
            description: "Please enter your email address.",
        });
        return;
    }
    // Simulate sending a reset link
    toast({
      title: "Password Reset Link Sent",
      description: `If an account exists for ${resetEmail}, a reset link has been sent.`,
    });
    setResetEmail('');
    setIsResetDialogOpen(false);
  };
  
  const handleFillCredentials = (user: typeof sampleUsers[0]) => {
    setEmail(user.email);
    setPassword(user.password);
    setRole(user.role);
    toast({
      title: `${user.role} Credentials Filled`,
      description: 'You can now sign in.',
    });
  };

  return (
    <form onSubmit={handleLogin} className="space-y-4 pt-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {sampleUsers.map((user) => (
            <Button key={user.role} type="button" variant="outline" onClick={() => handleFillCredentials(user)}>
              <Copy className="mr-2 h-4 w-4" />
              {user.role}
            </Button>
          ))}
        </div>
        <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            Or sign in manually
          </span>
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">University ID / Email</Label>
        <Input 
          id="email" 
          type="email" 
          placeholder="m.ahmad@ucp.edu.pk" 
          required 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="password">Password</Label>
          <AlertDialog open={isResetDialogOpen} onOpenChange={setIsResetDialogOpen}>
            <AlertDialogTrigger asChild>
                <button type="button" className="text-sm text-primary hover:underline">
                Forgot password?
              </button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <form onSubmit={handlePasswordResetRequest}>
                    <AlertDialogHeader>
                    <AlertDialogTitle>Reset Your Password</AlertDialogTitle>
                    <AlertDialogDescription>
                        Enter your university email address below, and we'll send you a link to reset your password.
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <div className="py-4">
                    <Label htmlFor="reset-email" className="sr-only">Email</Label>
                    <Input 
                        id="reset-email" 
                        type="email" 
                        placeholder="m.ahmad@ucp.edu.pk" 
                        value={resetEmail}
                        onChange={(e) => setResetEmail(e.target.value)}
                        required
                    />
                    </div>
                    <AlertDialogFooter>
                    <AlertDialogCancel type="button">Cancel</AlertDialogCancel>
                    <AlertDialogAction type="submit">Send Reset Link</AlertDialogAction>
                    </AlertDialogFooter>
                </form>
            </AlertDialogContent>
          </AlertDialog>
        </div>
        <Input 
          id="password" 
          type="password" 
          required 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <div className="flex items-center space-x-2">
        <Checkbox id="remember-me" />
        <Label htmlFor="remember-me" className="font-normal">Remember me</Label>
      </div>
      <Button type="submit" className="w-full !mt-6">Sign In</Button>
    </form>
  );
}
