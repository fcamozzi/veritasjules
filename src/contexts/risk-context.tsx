
"use client";

import { createContext, useContext, useState, ReactNode } from 'react';
import { mockRisks as initialRisks } from '@/lib/mock-data';
import type { Risk } from '@/lib/types';
import { useToast } from "@/hooks/use-toast";

const calculateRiskLevel = (probability: number, impact: number): 'BAIXO' | 'MÉDIO' | 'ALTO' | 'EXTREMO' => {
  const score = probability * impact;
  if (score >= 16) return 'EXTREMO';
  if (score >= 10) return 'ALTO';
  if (score >= 5) return 'MÉDIO';
  return 'BAIXO';
};

interface RiskContextType {
  activeRisks: Risk[];
  trashedRisks: Risk[];
  addRisk: (riskData: Omit<Risk, 'id' | 'level'>) => void;
  updateRisk: (riskId: string, riskData: Partial<Omit<Risk, 'id' | 'level'>>) => void;
  moveToTrash: (riskId: string) => void;
  restoreFromTrash: (riskId: string) => void;
  deletePermanently: (riskId: string) => void;
}

const RiskContext = createContext<RiskContextType | undefined>(undefined);

export function RiskProvider({ children }: { children: ReactNode }) {
  const { toast } = useToast();
  const [activeRisks, setActiveRisks] = useState<Risk[]>(initialRisks);
  const [trashedRisks, setTrashedRisks] = useState<Risk[]>([]);

  const addRisk = (riskData: Omit<Risk, 'id' | 'level'>) => {
    const newIdNumber = Math.max(0, ...activeRisks.map(r => parseInt(r.id.substring(1))), ...trashedRisks.map(r => parseInt(r.id.substring(1)))) + 1;
    const newId = `R${String(newIdNumber).padStart(3, '0')}`;
    
    const newRisk: Risk = {
      ...riskData,
      id: newId,
      level: calculateRiskLevel(riskData.probability.level, riskData.impact.level),
    };
    setActiveRisks(prev => [...prev, newRisk]);
  };

  const updateRisk = (riskId: string, riskData: Partial<Omit<Risk, 'id' | 'level'>>) => {
    setActiveRisks(prev => prev.map(r => {
      if (r.id === riskId) {
        const updatedRisk = { ...r, ...riskData };
        return {
          ...updatedRisk,
          level: calculateRiskLevel(updatedRisk.probability.level, updatedRisk.impact.level),
        };
      }
      return r;
    }));
  };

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
    <RiskContext.Provider value={{ activeRisks, trashedRisks, addRisk, updateRisk, moveToTrash, restoreFromTrash, deletePermanently }}>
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
