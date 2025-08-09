"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookCopy,
  GanttChartSquare,
  LayoutDashboard,
  Library,
  Lightbulb,
  LogOut,
  SearchX,
  Settings,
  Siren,
  Trash2,
  User,
  ClipboardCheck,
  Landmark,
} from "lucide-react";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard", className: "text-blue-500" },
  { href: "/compliance", icon: Landmark, label: "Compliance e seus Pilares", className: "text-green-600" },
  { href: "/risks", icon: GanttChartSquare, label: "Gestão de Riscos", className: "text-orange-500" },
  { href: "/risks/analysis", icon: SearchX, label: "Análise de Inconsistências", className: "text-red-600" },
  { href: "/policies", icon: BookCopy, label: "Gestão de Políticas", className: "text-blue-500" },
  { href: "/action-plans", icon: Siren, label: "Planos de Ação e Contingência", className: "text-yellow-600" },
  { href: "/resources", icon: Library, label: "Base de Conhecimento", className: "text-green-600" },
  { href: "/assessment", icon: ClipboardCheck, label: "Autoavaliação", className: "text-indigo-500" },
  { href: "/library", icon: Library, label: "Biblioteca", className: "text-indigo-500" },
  { href: "/suggestions", icon: Lightbulb, label: "Sugerir Práticas", className: "text-purple-500" },
  { href: "/trash", icon: Trash2, label: "Lixeira", className: "text-gray-500" },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r bg-background sm:flex">
      <nav className="flex flex-col items-center gap-4 px-2 sm:py-5">
        <Link
          href="/dashboard"
          className="group flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:h-8 md:w-8 md:text-base"
        >
          <p className="transition-all group-hover:scale-110">V</p>
          <span className="sr-only">VERITAS</span>
        </Link>
        <TooltipProvider>
          {navItems.map((item) => (
            <Tooltip key={item.href}>
              <TooltipTrigger asChild>
                <Link
                  href={item.href}
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8",
                    pathname.startsWith(item.href) && "bg-accent text-accent-foreground"
                  )}
                >
                  <item.icon className={cn("h-5 w-5", item.className)} />
                  <span className="sr-only">{item.label}</span>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right">{item.label}</TooltipContent>
            </Tooltip>
          ))}
        </TooltipProvider>
      </nav>
      <nav className="mt-auto flex flex-col items-center gap-4 px-2 sm:py-5">
        <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="https://placehold.co/40x40.png" alt="@usuário" data-ai-hint="profile picture" />
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                  <span className="sr-only">Perfil</span>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right">Perfil</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="text-muted-foreground">
                  <LogOut className="h-5 w-5" />
                   <span className="sr-only">Sair</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">Sair</TooltipContent>
            </Tooltip>
        </TooltipProvider>
      </nav>
    </aside>
  );
}
