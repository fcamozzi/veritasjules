
"use client";

import { createContext, useContext, useState, ReactNode } from 'react';
import { mockRisks as initialRisks } from '@/lib/mock-data';
import type { Risk } from '@/lib/types';
import { useToast } from "@/hooks/use-toast";

interface RiskContextType {
  activeRisks: Risk[];
  trashedRisks: Risk[];
  moveToTrash: (riskId: string) => void;
  restoreFromTrash: (riskId: string) => void;
  deletePermanently: (riskId: string) => void;
}

const RiskContext = createContext<RiskContextType | undefined>(undefined);

export function RiskProvider({ children }: { children: ReactNode }) {
  const { toast } = useToast();
  const [activeRisks, setActiveRisks] = useState<Risk[]>(
      initialRisks.filter(risk => risk.id !== 'R003' && risk.id !== 'R004')
  );
  const [trashedRisks, setTrashedRisks] = useState<Risk[]>(
      initialRisks.filter(risk => risk.id === 'R003' || risk.id === 'R004')
  );

  const moveToTrash = (riskId: string) => {
    const riskToMove = activeRisks.find(r => r.id === riskId);
    if (riskToMove) {
      setActiveRisks(prev => prev.filter(r => r.id !== riskId));
      setTrashedRisks(prev => [...prev, riskToMove]);
       toast({
        title: "Risco movido para a lixeira",
        description: `O risco "${riskToMove.name}" foi movido.`,
      });
    }
  };

  const restoreFromTrash = (riskId: string) => {
    const riskToRestore = trashedRisks.find(r => r.id === riskId);
    if (riskToRestore) {
      setTrashedRisks(prev => prev.filter(r => r.id !== riskId));
      setActiveRisks(prev => [...prev, riskToRestore]);
      toast({
        title: "Risco restaurado",
        description: `O risco "${riskToRestore.name}" foi restaurado.`,
      });
    }
  };

  const deletePermanently = (riskId: string) => {
    const riskToDelete = trashedRisks.find(r => r.id === riskId);
    if (riskToDelete) {
        setTrashedRisks(prev => prev.filter(r => r.id !== riskId));
        toast({
            variant: "destructive",
            title: "Risco excluído permanentemente",
            description: `O risco "${riskToDelete.name}" foi removido para sempre.`,
        });
    }
  };

  return (
    <RiskContext.Provider value={{ activeRisks, trashedRisks, moveToTrash, restoreFromTrash, deletePermanently }}>
      {children}
    </RiskContext.Provider>
  );
}

export function useRisks() {
  const context = useContext(RiskContext);
  if (context === undefined) {
    throw new Error('useRisks must be used within a RiskProvider');
  }
  return context;
}
