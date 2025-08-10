
"use client";

import { AppSidebar } from "@/components/sidebar";
import { AppHeader } from "@/components/header";
import { RiskProvider } from "@/contexts/risk-context";
import { ActionPlanProvider } from "@/contexts/action-plan-context";

export function AppShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
        <RiskProvider>
            <ActionPlanProvider>
                <AppSidebar />
                <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
                    <AppHeader />
                    <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
                        {children}
                    </main>
                </div>
            </ActionPlanProvider>
        </RiskProvider>
    </div>
  );
}
