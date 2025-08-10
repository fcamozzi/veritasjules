
"use client";

import Link from "next/link";
import React, { useMemo } from 'react';
import { usePathname, useRouter } from "next/navigation";
import {
  PanelLeft,
  Search,
  User,
  LogOut,
  BookCopy,
  GanttChartSquare,
  LayoutDashboard,
  Library,
  Lightbulb,
  SearchX,
  Siren,
  Trash2,
  ClipboardCheck,
  Landmark,
  Archive,
  Bell,
  AlertTriangle,
  CalendarClock,
} from "lucide-react";
import { signOut } from '@/firebase/config';
import { auth } from '@/firebase/config';
import { parseISO, isAfter } from 'date-fns';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useToast } from "@/hooks/use-toast";
import { useRisks } from "@/contexts/risk-context";
import { useActionPlans } from "@/contexts/action-plan-context";
import { Badge } from "./ui/badge";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/compliance", icon: Landmark, label: "Compliance e seus Pilares" },
  { href: "/risks", icon: GanttChartSquare, label: "Gestão de Riscos" },
  { href: "/risks/analysis", icon: SearchX, label: "Análise de Inconsistências" },
  { href: "/policies", icon: BookCopy, label: "Gestão de Políticas" },
  { href: "/action-plans", icon: Siren, label: "Planos de Ação e Contingência" },
  { href: "/resources", icon: Library, label: "Base de Conhecimento" },
  { href: "/assessment", icon: ClipboardCheck, label: "Autoavaliação" },
  { href: "/library", icon: Archive, label: "Biblioteca" },
  { href: "/suggestions", icon: Lightbulb, label: "Sugerir Práticas" },
  { href: "/trash", icon: Trash2, label: "Lixeira" },
];

function BreadcrumbNav() {
  const pathname = usePathname();
  const pathParts = pathname.split("/").filter(Boolean);

  const breadcrumbs = pathParts.map((part, index) => {
    const href = "/" + pathParts.slice(0, index + 1).join("/");
    const isLast = index === pathParts.length - 1;
    const label = navItems.find(item => item.href === href || href.startsWith(item.href))?.label || part.charAt(0).toUpperCase() + part.slice(1);
    
    return { href, label, isLast };
  });

  return (
    <Breadcrumb className="hidden md:flex">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="/dashboard">Dashboard</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        {breadcrumbs.map((crumb, index) => (
          (crumb.label.toLowerCase() !== 'dashboard') && <React.Fragment key={crumb.href}>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              {crumb.isLast ? (
                <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
              ) : (
                <BreadcrumbLink asChild>
                  <Link href={crumb.href}>{crumb.label}</Link>
                </BreadcrumbLink>
              )}
            </BreadcrumbItem>
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}

export function AppHeader() {
  const router = useRouter();
  const { toast } = useToast();
  const { activeRisks } = useRisks();
  const { actionPlans } = useActionPlans();

  const notifications = useMemo(() => {
    const today = new Date();
    const alerts = [];

    // Riscos Extremos
    const extremeRisks = activeRisks.filter(r => r.level === 'EXTREMO');
    if (extremeRisks.length > 0) {
        alerts.push({ 
            type: 'extreme_risk', 
            count: extremeRisks.length,
            title: `${extremeRisks.length} Risco(s) Extremo(s)`,
            href: '/risks', 
            icon: <AlertTriangle className="h-4 w-4 text-destructive" /> 
        });
    }

    // Planos de Ação Atrasados
    const overdueActionPlans = actionPlans.filter(p => 
        p.type === 'Ação' && 
        p.status !== 'Implantados' &&
        p.dueDate && p.dueDate !== 'N/A' &&
        isAfter(today, parseISO(p.dueDate))
    );
     if (overdueActionPlans.length > 0) {
        alerts.push({ 
            type: 'overdue_action_plan',
            count: overdueActionPlans.length,
            title: `${overdueActionPlans.length} Plano(s) de Ação Atrasado(s)`,
            href: '/action-plans',
            icon: <CalendarClock className="h-4 w-4 text-orange-500" />
        });
    }

    // Simulações de Contingência Atrasadas
    const overdueContingencyPlans = actionPlans.filter(p => 
        p.type === 'Contingência' &&
        p.nextSimulationDate && p.nextSimulationDate !== 'N/A' &&
        isAfter(today, parseISO(p.nextSimulationDate))
    );
    if (overdueContingencyPlans.length > 0) {
        alerts.push({
            type: 'overdue_contingency_plan',
            count: overdueContingencyPlans.length,
            title: `${overdueContingencyPlans.length} Simulação(ões) de Contingência Atrasada(s)`,
            href: '/action-plans',
            icon: <CalendarClock className="h-4 w-4 text-yellow-500" />
        });
    }

    return alerts;
  }, [activeRisks, actionPlans]);

  const totalNotifications = notifications.reduce((acc, curr) => acc + curr.count, 0);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push('/login');
      toast({
        title: 'Logout bem-sucedido',
        description: 'Você foi desconectado com segurança.',
      });
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
      toast({
        variant: 'destructive',
        title: 'Erro no Logout',
        description: 'Não foi possível sair. Por favor, tente novamente.',
      });
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
      <Sheet>
        <SheetTrigger asChild>
          <Button size="icon" variant="outline" className="sm:hidden">
            <PanelLeft className="h-5 w-5" />
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="sm:max-w-xs">
          <nav className="grid gap-6 text-lg font-medium">
            <Link
              href="/dashboard"
              className="group flex h-10 w-10 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:text-base"
            >
              <p className="font-bold text-primary-foreground transition-all group-hover:scale-110">V</p>
              <span className="sr-only">VERITAS</span>
            </Link>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-4 px-2.5 text-foreground hover:text-foreground"
              >
                <item.icon className="h-5 w-5 text-secondary" />
                {item.label}
              </Link>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
      <BreadcrumbNav />
      <div className="relative ml-auto flex-1 md:grow-0">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-foreground" />
        <Input
          type="search"
          placeholder="Pesquisar..."
          className="w-full rounded-lg bg-secondary pl-8 md:w-[200px] lg:w-[336px]"
        />
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" className="h-10 w-10 relative">
                <Bell className="h-5 w-5" />
                {totalNotifications > 0 && (
                    <Badge variant="destructive" className="absolute -top-2 -right-2 h-6 w-6 rounded-full flex items-center justify-center p-0">
                        {totalNotifications}
                    </Badge>
                )}
                <span className="sr-only">Toggle notifications</span>
            </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Notificações</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {notifications.length > 0 ? (
                <DropdownMenuGroup>
                    {notifications.map((notification) => (
                        <DropdownMenuItem key={notification.type} asChild>
                            <Link href={notification.href} className="flex items-center gap-2 cursor-pointer">
                                {notification.icon}
                                <span>{notification.title}</span>
                            </Link>
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuGroup>
            ) : (
                <DropdownMenuItem disabled>
                    Nenhuma notificação nova.
                </DropdownMenuItem>
            )}
        </DropdownMenuContent>
      </DropdownMenu>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="overflow-hidden rounded-full"
          >
            <User className="h-5 w-5" />
            <span className="sr-only">Toggle user menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Minha Conta</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <User className="mr-2 h-4 w-4" />
            <span>Perfil</span>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
            <LogOut className="mr-2 h-4 w-4" />
            <span>Sair</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
