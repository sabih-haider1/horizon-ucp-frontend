
"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  SidebarInset,
  SidebarMenuSkeleton
} from '@/components/ui/sidebar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  BookCopy,
  ChevronDown,
  ClipboardCheck,
  CreditCard,
  DollarSign,
  FileText,
  Gavel,
  GraduationCap,
  Handshake,
  HeartHandshake,
  Landmark,
  LayoutDashboard,
  Library,
  LogOut,
  Scale,
  Settings,
  ShieldAlert,
  ShoppingCart,
  Target,
  Users,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { useUser, type UserRole } from '@/context/UserContext';


type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  roles: (UserRole | 'Student' | 'Faculty' | 'Admin')[];
};

const allNavItems: NavItem[] = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['Student', 'Faculty', 'Admin'] },
  // Student functions
  { href: '/dashboard/admissions', label: 'Admissions', icon: FileText, roles: ['Student', 'Admin'] },
  { href: '/dashboard/courses', label: 'Courses', icon: BookCopy, roles: ['Student', 'Faculty', 'Admin'] },
  { href: '/dashboard/fees', label: 'Fee Payment', icon: CreditCard, roles: ['Student', 'Admin'] },
  { href: '/dashboard/results', label: 'Results', icon: ClipboardCheck, roles: ['Student', 'Faculty', 'Admin'] },
  { href: '/dashboard/library', label: 'Library', icon: Library, roles: ['Student', 'Faculty', 'Admin'] },
  { href: '/dashboard/exam-center', label: 'Exam Center', icon: GraduationCap, roles: ['Student', 'Faculty', 'Admin'] },
  { href: '/dashboard/student-services', label: 'Counseling', icon: HeartHandshake, roles: ['Student', 'Admin'] },
  { href: '/dashboard/it-support', label: 'IT Support', icon: Wrench, roles: ['Student', 'Faculty', 'Admin'] },
  // Admin/Staff functions
  { href: '/dashboard/hiring', label: 'Hiring', icon: Users, roles: ['Admin'] },
  { href: '/dashboard/payroll', label: 'Payroll', icon: DollarSign, roles: ['Admin'] },
  { href: '/dashboard/procurement', label: 'Procurement', icon: ShoppingCart, roles: ['Admin'] },
  { href: '/dashboard/budgeting', label: 'Budgeting', icon: Landmark, roles: ['Admin'] },
  { href: '/dashboard/audit', label: 'Audit', icon: Gavel, roles: ['Admin'] },
  { href: '/dashboard/policies', label: 'Policies', icon: Scale, roles: ['Admin'] },
  { href: '/dashboard/strategy', label: 'Strategy', icon: Target, roles: ['Admin'] },
  { href: '/dashboard/risk', label: 'Risk Mgt.', icon: ShieldAlert, roles: ['Admin'] },
  { href: '/dashboard/pr', label: 'PR & Engagement', icon: Handshake, roles: ['Admin'] },
  // General
  { href: '/dashboard/settings', label: 'Settings', icon: Settings, roles: ['Student', 'Faculty', 'Admin'] },
];

export function SidebarNav({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { role, user, setRole, isLoading } = useUser();

  const handleLogout = () => {
    setRole(null);
    router.push('/');
  };
  
  const navItems = allNavItems.filter(item => item.roles.includes(role || 'Student'));
  const currentLabel = allNavItems.find(item => item.href === pathname)?.label || 'Dashboard';

  const getInitials = (name: string | undefined) => {
      if (!name) return 'U';
      return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }


  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2 p-2">
            <div className="rounded-lg bg-primary p-2 text-primary-foreground">
              <GraduationCap className="h-6 w-6" />
            </div>
            <span className="font-headline text-lg font-semibold">UCP Horizon</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {isLoading ? (
               Array.from({ length: 8 }).map((_, i) => <SidebarMenuSkeleton key={i} showIcon />)
            ) : navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-auto w-full justify-start gap-2 p-2 text-left">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user?.avatarUrl} alt={user?.name} data-ai-hint={user?.avatarHint} />
                  <AvatarFallback>{getInitials(user?.name)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 overflow-hidden">
                  <p className="truncate font-medium">{user?.name || 'Loading...'}</p>
                  <p className="truncate text-xs text-muted-foreground">{role ? `${role} View` : (user?.id || 'Loading...')}</p>
                </div>
                <ChevronDown className="h-4 w-4 shrink-0" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{user?.name || 'Loading...'}</p>
                  <p className="text-xs leading-none text-muted-foreground">{user?.email || 'Loading...'}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/dashboard/settings" className="flex w-full items-center cursor-pointer">
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Profile Settings</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-4 border-b bg-card px-6">
          <SidebarTrigger className="md:hidden" />
          <h1 className="flex-1 font-headline text-xl font-semibold">
            {currentLabel}
          </h1>
          <ThemeToggle />
        </header>
        <main className="flex-1 p-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
