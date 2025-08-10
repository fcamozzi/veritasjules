
"use client";

import { createContext, useContext, useState, ReactNode } from 'react';
import { mockActionPlans as initialActionPlans } from '@/lib/mock-data';
import type { ActionPlan } from '@/lib/types';
import { useToast } from "@/hooks/use-toast";

interface ActionPlanContextType {
  actionPlans: ActionPlan[];
  updateActionPlan: (planId: string, planData: Partial<Omit<ActionPlan, 'id'>>) => void;
  // Add other methods like add, delete if needed later
}

const ActionPlanContext = createContext<ActionPlanContextType | undefined>(undefined);

export function ActionPlanProvider({ children }: { children: ReactNode }) {
  const { toast } = useToast();
  const [actionPlans, setActionPlans] = useState<ActionPlan[]>(initialActionPlans);

  const updateActionPlan = (planId: string, planData: Partial<Omit<ActionPlan, 'id'>>) => {
    setActionPlans(prev => prev.map(p => {
      if (p.id === planId) {
        return { ...p, ...planData };
      }
      return p;
    }));
    toast({
        title: "Plano Atualizado!",
        description: `O plano "${planData.title}" foi atualizado com sucesso.`,
    });
  };


  return (
    <ActionPlanContext.Provider value={{ actionPlans, updateActionPlan }}>
      {children}
    </ActionPlanContext.Provider>
  );
}

export function useActionPlans() {
  const context = useContext(ActionPlanContext);
  if (context === undefined) {
    throw new Error('useActionPlans must be used within an ActionPlanProvider');
  }
  return context;
}
