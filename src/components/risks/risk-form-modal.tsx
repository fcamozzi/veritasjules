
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
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { Checkbox } from '../ui/checkbox';
import { mockActionPlans } from '@/lib/mock-data';
import { ScrollArea } from '../ui/scroll-area';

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

const availableCategories = ['Tecnológico', 'Segurança', 'Financeiro', 'Legal', 'Regulatório', 'IA', 'Mercado'];
const availableResponsibles = ['CTO', 'Time de Engenharia', 'Arquiteto Principal', 'Legal Counsel', 'Conselheiro de Compliance', 'Head de IA', 'CEO', 'Diretoria'];
const actionPlans = mockActionPlans.filter(p => p.type === 'Ação');
const contingencyPlans = mockActionPlans.filter(p => p.type === 'Contingência');


const riskSchema = z.object({
  name: z.string().min(1, 'O nome do risco é obrigatório.'),
  causes: z.string().optional(),
  consequences: z.string().optional(),
  categories: z.array(z.string()).min(1, 'Selecione ao menos uma categoria.'),
  responsibles: z.array(z.string()).min(1, 'Selecione ao menos um responsável.'),
  probabilityLevel: z.coerce.number().min(1).max(5),
  impactLevel: z.coerce.number().min(1).max(5),
  actionPlans: z.array(z.string()).optional(),
  contingencyPlans: z.array(z.string()).optional(),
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
      causes: '',
      consequences: '',
      categories: [],
      responsibles: [],
      probabilityLevel: 1,
      impactLevel: 1,
      actionPlans: [],
      contingencyPlans: [],
    },
  });

  useEffect(() => {
    if (risk) {
      reset({
        name: risk.name,
        causes: risk.causes.join('\n'),
        consequences: risk.consequences.join('\n'),
        categories: risk.categories,
        responsibles: risk.responsibles,
        probabilityLevel: risk.probability.level,
        impactLevel: risk.impact.level,
        actionPlans: risk.actionPlans,
        contingencyPlans: risk.contingencyPlans,
      });
    } else {
      reset({
        name: '',
        causes: '',
        consequences: '',
        categories: [],
        responsibles: [],
        probabilityLevel: 1,
        impactLevel: 1,
        actionPlans: [],
        contingencyPlans: [],
      });
    }
  }, [risk, reset, isOpen]);

  const onSubmit = (data: RiskFormData) => {
    const probability = probabilityLevels.find(p => p.level === data.probabilityLevel)!;
    const impact = impactLevels.find(i => i.level === data.impactLevel)!;

    const riskPayload = {
      name: data.name,
      causes: data.causes?.split('\n').filter(c => c.trim() !== '') || [],
      consequences: data.consequences?.split('\n').filter(c => c.trim() !== '') || [],
      categories: data.categories,
      responsibles: data.responsibles,
      probability,
      impact,
      actionPlans: data.actionPlans || [],
      contingencyPlans: data.contingencyPlans || [],
    };

    if (risk) {
      updateRisk(risk.id, riskPayload);
       toast({
        title: "Risco Atualizado!",
        description: `O risco "${data.name}" foi atualizado com sucesso.`,
      });
    } else {
      addRisk(riskPayload);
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

  const renderMultiSelectAccordion = (name: "categories" | "responsibles" | "actionPlans" | "contingencyPlans", title: string, options: {id: string, title: string}[]) => (
    <Controller
        name={name}
        control={control}
        render={({ field }) => (
            <Accordion type="single" collapsible>
                <AccordionItem value="item-1">
                    <AccordionTrigger>{title} ({field.value?.length || 0})</AccordionTrigger>
                    <AccordionContent className="p-2 max-h-48 overflow-y-auto">
                        {options.map((option) => (
                            <div key={option.id} className="flex items-center gap-2 p-1">
                                <Checkbox
                                    id={`${name}-${option.id}`}
                                    checked={field.value?.includes(option.id)}
                                    onCheckedChange={(checked) => {
                                        const newValue = checked
                                            ? [...(field.value || []), option.id]
                                            : (field.value || []).filter((id) => id !== option.id);
                                        field.onChange(newValue);
                                    }}
                                />
                                <Label htmlFor={`${name}-${option.id}`}>{option.title}</Label>
                            </div>
                        ))}
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        )}
    />
);


  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[625px] flex flex-col max-h-[90vh]">
        <DialogHeader>
          <DialogTitle>{risk ? 'Editar Risco' : 'Adicionar Novo Risco'}</DialogTitle>
        </DialogHeader>
         <ScrollArea className="flex-grow pr-6 -mr-6">
            <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 py-4">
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="causes">Causas do Risco</Label>
                      <Controller
                        name="causes"
                        control={control}
                        render={({ field }) => (
                          <Textarea
                            id="causes"
                            {...field}
                            className="mt-1"
                            placeholder="Narre as prováveis causas que podem desencadear o risco. (uma por linha)"
                            rows={4}
                          />
                        )}
                      />
                    </div>
                    <div>
                      <Label htmlFor="consequences">Consequências do Risco</Label>
                      <Controller
                        name="consequences"
                        control={control}
                        render={({ field }) => (
                          <Textarea
                            id="consequences"
                            {...field}
                            className="mt-1"
                            placeholder="Narre as prováveis consequências caso o risco se materialize. (uma por linha)"
                            rows={4}
                          />
                        )}
                      />
                    </div>
                </div>

                {renderMultiSelectAccordion("categories", "Categorias", availableCategories.map(c => ({id: c, title: c})))}
                {errors.categories && <p className="text-sm text-destructive mt-1">{errors.categories.message}</p>}
                
                {renderMultiSelectAccordion("responsibles", "Responsáveis", availableResponsibles.map(r => ({id: r, title: r})))}
                {errors.responsibles && <p className="text-sm text-destructive mt-1">{errors.responsibles.message}</p>}

              <div className="grid grid-cols-2 gap-4">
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
              </div>
                
                {renderMultiSelectAccordion("actionPlans", "Planos de Ação", actionPlans)}
                {renderMultiSelectAccordion("contingencyPlans", "Planos de Contingência", contingencyPlans)}
            </form>
        </ScrollArea>

        <DialogFooter className="pt-4 flex-shrink-0">
            <DialogClose asChild>
                <Button type="button" variant="outline">Cancelar</Button>
            </DialogClose>
            <Button type="button" onClick={handleSubmit(onSubmit)}>
                {risk ? <Save className="mr-2 h-4 w-4"/> : <PlusCircle className="mr-2 h-4 w-4" />}
                {risk ? 'Salvar Alterações' : 'Criar Risco'}
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
