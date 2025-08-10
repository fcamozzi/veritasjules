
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import type { ActionPlan } from '@/lib/types';
import { Save, CalendarIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { useActionPlans } from '@/contexts/action-plan-context';
import { format, parseISO } from 'date-fns';

const availableStatuses = ['Existente', 'Em Implantação', 'Implantados', 'Sobrestados'];

const planSchema = z.object({
  title: z.string().min(1, 'O título é obrigatório.'),
  status: z.string().min(1, 'O status é obrigatório.'),
  lastSimulationDate: z.date().optional().nullable(),
  nextSimulationDate: z.date().optional().nullable(),
});

type PlanFormData = z.infer<typeof planSchema>;

interface ActionPlanFormModalProps {
  plan?: ActionPlan | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ActionPlanFormModal({ plan, isOpen, onClose }: ActionPlanFormModalProps) {
  const { updateActionPlan } = useActionPlans();
  const { toast } = useToast();
  
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PlanFormData>({
    resolver: zodResolver(planSchema),
    defaultValues: {
      title: '',
      status: '',
      lastSimulationDate: null,
      nextSimulationDate: null,
    },
  });

  useEffect(() => {
    if (isOpen) {
        if (plan) {
          reset({
            title: plan.title,
            status: plan.status,
            lastSimulationDate: plan.lastSimulationDate ? new Date(plan.lastSimulationDate) : null,
            nextSimulationDate: plan.nextSimulationDate ? new Date(plan.nextSimulationDate) : null,
          });
        } else {
          reset({
            title: '',
            status: '',
            lastSimulationDate: null,
            nextSimulationDate: null,
          });
        }
    }
  }, [plan, reset, isOpen]);
  
  const onSubmit = (data: PlanFormData) => {
    if (!plan) return;

    const payload: Partial<ActionPlan> = {
        title: data.title,
        status: data.status as ActionPlan['status'],
    };

    if (plan.type === 'Contingência') {
        payload.lastSimulationDate = data.lastSimulationDate ? format(data.lastSimulationDate, 'yyyy-MM-dd') : undefined;
        payload.nextSimulationDate = data.nextSimulationDate ? format(data.nextSimulationDate, 'yyyy-MM-dd') : undefined;
    }
    
    updateActionPlan(plan.id, payload);
    onClose();
  };
  
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Editar Plano</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-4">
            <div>
              <Label htmlFor="title">Título do Plano</Label>
              <Controller
                name="title"
                control={control}
                render={({ field }) => (
                  <Input id="title" {...field} className="mt-1" />
                )}
              />
              {errors.title && <p className="text-sm text-destructive mt-1">{errors.title.message}</p>}
            </div>
            
            <div>
                <Label>Status</Label>
                <Controller
                    name="status"
                    control={control}
                    render={({ field }) => (
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <SelectTrigger className="mt-1">
                                <SelectValue placeholder="Selecione o status" />
                            </SelectTrigger>
                            <SelectContent>
                                {availableStatuses.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    )}
                />
                 {errors.status && <p className="text-sm text-destructive mt-1">{errors.status.message}</p>}
            </div>

            {plan?.type === 'Contingência' && (
                <>
                <div>
                    <Label>Data da Última Simulação</Label>
                    <Controller
                        name="lastSimulationDate"
                        control={control}
                        render={({ field }) => (
                        <Popover>
                            <PopoverTrigger asChild>
                            <Button
                                variant={"outline"}
                                className={cn(
                                "w-full justify-start text-left font-normal mt-1",
                                !field.value && "text-muted-foreground"
                                )}
                            >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {field.value ? format(field.value, "dd/MM/yyyy") : <span>Selecione a data</span>}
                            </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                            <Calendar
                                mode="single"
                                selected={field.value ?? undefined}
                                onSelect={field.onChange}
                                initialFocus
                            />
                            </PopoverContent>
                        </Popover>
                        )}
                    />
                </div>
                <div>
                    <Label>Previsão Próxima Simulação</Label>
                    <Controller
                        name="nextSimulationDate"
                        control={control}
                        render={({ field }) => (
                        <Popover>
                            <PopoverTrigger asChild>
                            <Button
                                variant={"outline"}
                                className={cn(
                                "w-full justify-start text-left font-normal mt-1",
                                !field.value && "text-muted-foreground"
                                )}
                            >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {field.value ? format(field.value, "dd/MM/yyyy") : <span>Selecione a data</span>}
                            </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                            <Calendar
                                mode="single"
                                selected={field.value ?? undefined}
                                onSelect={field.onChange}
                                initialFocus
                            />
                            </PopoverContent>
                        </Popover>
                        )}
                    />
                </div>
                </>
            )}

            <DialogFooter className="pt-4">
                <DialogClose asChild>
                    <Button type="button" variant="outline">Cancelar</Button>
                </DialogClose>
                <Button type="submit">
                    <Save className="mr-2 h-4 w-4"/>
                    Salvar Alterações
                </Button>
            </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
