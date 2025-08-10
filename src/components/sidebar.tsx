
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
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
  Archive,
} from "lucide-react";
import { signOut } from "@/firebase/config";
import { auth } from "@/firebase/config";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { useToast } from "@/hooks/use-toast";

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

const iconColors: { [key: string]: string } = {
    "/dashboard": "text-blue-400",
    "/compliance": "text-green-400",
    "/risks": "text-orange-400",
    "/risks/analysis": "text-red-400",
    "/policies": "text-indigo-400",
    "/action-plans": "text-yellow-400",
    "/resources": "text-teal-400",
    "/assessment": "text-cyan-400",
    "/library": "text-purple-400",
    "/suggestions": "text-pink-400",
    "/trash": "text-gray-400",
};


export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();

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
    <aside className="fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r border-gray-200 bg-gradient-to-b from-gray-800 to-blue-300 sm:flex dark:from-gray-900 dark:to-blue-800 dark:border-gray-700">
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
                  <item.icon className={cn("h-5 w-5", 
                     pathname.startsWith(item.href) ? "text-accent-foreground" : iconColors[item.href] || "text-gray-400"
                  )} />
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
                    <User className="h-5 w-5 text-gray-400" />
                    <span className="sr-only">Perfil</span>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right">Perfil</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="text-muted-foreground" onClick={handleLogout}>
                  <LogOut className="h-5 w-5 text-gray-400" />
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
