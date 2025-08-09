"use client";

import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useRisks } from '@/contexts/risk-context';
import type { Risk } from '@/lib/types';
import { PlusCircle, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const probabilityLevels = [
  { level: 1, label: 'Raro' },
  { level: 2, label: 'Improvável' },
  { level: 3, label: 'Possível' },
  { level: 4, label: 'Provável' },
  { level: 5, label: 'Quase Certo' },
];

const impactLevels = [
    { level: 1, label: 'Insignificante' },
    { level: 2, label: 'Menor' },
    { level: 3, label: 'Moderado' },
    { level: 4, label: 'Maior' },
    { level: 5, label: 'Catastrófico' },
];

const riskSchema = z.object({
  name: z.string().min(1, 'O nome do risco é obrigatório.'),
  category: z.string().min(1, 'A categoria é obrigatória.'),
  responsible: z.string().min(1, 'O responsável é obrigatório.'),
  probabilityLevel: z.coerce.number().min(1).max(5),
  impactLevel: z.coerce.number().min(1).max(5),
  status: z.enum(['Em Mitigação', 'Monitoramento', 'Mitigado', 'Identificado']),
});

type RiskFormData = z.infer<typeof riskSchema>;

interface RiskFormModalProps {
  risk?: Risk | null;
  isOpen: boolean;
  onClose: () => void;
}

export function RiskFormModal({ risk, isOpen, onClose }: RiskFormModalProps) {
  const { addRisk, updateRisk } = useRisks();
  const { toast } = useToast();
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RiskFormData>({
    resolver: zodResolver(riskSchema),
    defaultValues: {
      name: '',
      category: '',
      responsible: '',
      probabilityLevel: 1,
      impactLevel: 1,
      status: 'Identificado',
    },
  });

  useEffect(() => {
    if (risk) {
      reset({
        name: risk.name,
        category: risk.category,
        responsible: risk.responsible,
        probabilityLevel: risk.probability.level,
        impactLevel: risk.impact.level,
        status: risk.status,
      });
    } else {
      reset({
        name: '',
        category: '',
        responsible: '',
        probabilityLevel: 1,
        impactLevel: 1,
        status: 'Identificado',
      });
    }
  }, [risk, reset]);

  const onSubmit = (data: RiskFormData) => {
    const probability = probabilityLevels.find(p => p.level === data.probabilityLevel)!;
    const impact = impactLevels.find(i => i.level === data.impactLevel)!;

    if (risk) {
      updateRisk(risk.id, {
        ...data,
        probability,
        impact,
      });
       toast({
        title: "Risco Atualizado!",
        description: `O risco "${data.name}" foi atualizado com sucesso.`,
      });
    } else {
      addRisk({
        ...data,
        probability,
        impact,
      });
       toast({
        title: "Risco Adicionado!",
        description: `O risco "${data.name}" foi criado com sucesso.`,
      });
    }
    onClose();
  };
  
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      onClose();
    }
  };


  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle>{risk ? 'Editar Risco' : 'Adicionar Novo Risco'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6 py-4">
            <div>
              <Label htmlFor="name">Nome do Risco</Label>
              <Controller
                name="name"
                control={control}
                render={({ field }) => (
                  <Textarea id="name" {...field} className="mt-1" placeholder="Descreva o risco..." />
                )}
              />
              {errors.name && <p className="text-sm text-destructive mt-1">{errors.name.message}</p>}
            </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="category">Categoria</Label>
              <Controller
                name="category"
                control={control}
                render={({ field }) => (
                  <Input id="category" {...field} className="mt-1" placeholder="Ex: Financeiro" />
                )}
              />
              {errors.category && <p className="text-sm text-destructive mt-1">{errors.category.message}</p>}
            </div>
            <div>
              <Label htmlFor="responsible">Responsável</Label>
              <Controller
                name="responsible"
                control={control}
                render={({ field }) => (
                  <Input id="responsible" {...field} className="mt-1" placeholder="Ex: CTO, Time de Finanças" />
                )}
              />
               {errors.responsible && <p className="text-sm text-destructive mt-1">{errors.responsible.message}</p>}
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
             <div>
                <Label>Probabilidade</Label>
                <Controller
                    name="probabilityLevel"
                    control={control}
                    render={({ field }) => (
                        <Select onValueChange={field.onChange} defaultValue={String(field.value)}>
                            <SelectTrigger className="mt-1">
                                <SelectValue placeholder="Selecione" />
                            </SelectTrigger>
                            <SelectContent>
                                {probabilityLevels.map(p => <SelectItem key={p.level} value={String(p.level)}>{`${p.level} - ${p.label}`}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    )}
                />
             </div>
             <div>
                <Label>Impacto</Label>
                <Controller
                    name="impactLevel"
                    control={control}
                    render={({ field }) => (
                        <Select onValueChange={field.onChange} defaultValue={String(field.value)}>
                            <SelectTrigger className="mt-1">
                                <SelectValue placeholder="Selecione" />
                            </SelectTrigger>
                            <SelectContent>
                                {impactLevels.map(i => <SelectItem key={i.level} value={String(i.level)}>{`${i.level} - ${i.label}`}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    )}
                />
             </div>
            <div>
                <Label>Status</Label>
                 <Controller
                    name="status"
                    control={control}
                    render={({ field }) => (
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <SelectTrigger className="mt-1">
                                <SelectValue placeholder="Selecione" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Identificado">Identificado</SelectItem>
                                <SelectItem value="Em Mitigação">Em Mitigação</SelectItem>
                                <SelectItem value="Monitoramento">Monitoramento</SelectItem>
                                <SelectItem value="Mitigado">Mitigado</SelectItem>
                            </SelectContent>
                        </Select>
                    )}
                />
            </div>
          </div>

          <DialogFooter className="pt-4">
            <DialogClose asChild>
                <Button type="button" variant="outline">Cancelar</Button>
            </DialogClose>
            <Button type="submit">
                {risk ? <Save className="mr-2 h-4 w-4"/> : <PlusCircle className="mr-2 h-4 w-4" />}
                {risk ? 'Salvar Alterações' : 'Criar Risco'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
