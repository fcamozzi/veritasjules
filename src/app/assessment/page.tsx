
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { mockAssessmentPillars } from '@/lib/mock-data';
import type { AssessmentAnswers } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CheckCircle, AlertTriangle, Info } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const maturityLevels = [
  { value: 0, label: 'Inexistente' },
  { value: 1, label: 'Inicial/Ad Hoc' },
  { value: 2, label: 'Desenvolvendo' },
  { value: 3, label: 'Definido' },
  { value: 4, label: 'Gerenciado' },
  { value: 5, label: 'Otimizado' },
];

export default function AssessmentPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [answers, setAnswers] = useState<AssessmentAnswers>({});

  const totalQuestions = mockAssessmentPillars.reduce((acc, pillar) => acc + pillar.questions.length, 0);
  const answeredQuestions = Object.keys(answers).length;
  const progress = (answeredQuestions / totalQuestions) * 100;

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: parseInt(value, 10),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (answeredQuestions < totalQuestions) {
      toast({
        variant: 'destructive',
        title: 'Questionário Incompleto',
        description: 'Por favor, responda todas as perguntas antes de finalizar.',
      });
      return;
    }
    
    // TODO: In a real app, save the answers to a database
    // and then redirect to the results page.
    console.log('Assessment submitted:', answers);
    
    toast({
        title: 'Avaliação Finalizada!',
        description: 'Seus resultados foram salvos na Biblioteca.',
        action: (
            <Button variant="outline" size="sm" onClick={() => router.push('/library')}>
                Ver Resultados
            </Button>
        ),
    });

    // For now, we just redirect to the library page.
    router.push('/library');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Autoavaliação de Maturidade em Gestão de Riscos</CardTitle>
        <CardDescription>
          Avalie o nível de maturidade dos processos de GRC da sua organização.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-8">
            <Alert>
                <Info className="h-4 w-4" />
                <AlertTitle>Seja Honesto em Suas Respostas</AlertTitle>
                <AlertDescription>
                    Para que a avaliação gere um resultado preciso e útil, é fundamental que suas respostas reflitam a realidade atual dos processos da sua empresa.
                </AlertDescription>
            </Alert>


            <div className="space-y-2">
                <div className="flex justify-between items-center mb-1">
                    <Label>Progresso</Label>
                    <span className="text-sm font-medium text-primary">{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} />
            </div>

            <Accordion type="multiple" defaultValue={mockAssessmentPillars.map(p => p.id)} className="w-full">
            {mockAssessmentPillars.map((pillar) => (
              <AccordionItem value={pillar.id} key={pillar.id}>
                 <AccordionTrigger className="text-lg font-semibold">{pillar.title}</AccordionTrigger>
                 <AccordionContent>
                    <div className="space-y-6 p-2">
                        {pillar.questions.map((q) => (
                        <div key={q.id}>
                            <Label className="font-semibold text-base">{q.question}</Label>
                            <RadioGroup
                            onValueChange={(value) => handleAnswerChange(q.id, value)}
                            className="mt-3 flex flex-wrap gap-x-6 gap-y-3"
                            >
                            {maturityLevels.map((level) => (
                                <div key={level.value} className="flex items-center space-x-2">
                                <RadioGroupItem value={String(level.value)} id={`${q.id}-${level.value}`} />
                                <Label htmlFor={`${q.id}-${level.value}`}>{level.label}</Label>
                                </div>
                            ))}
                            </RadioGroup>
                        </div>
                        ))}
                    </div>
                 </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </form>
      </CardContent>
      <CardFooter className="flex justify-end">
         <Button onClick={handleSubmit} size="lg">
          {answeredQuestions < totalQuestions ? (
            <>
              <AlertTriangle className="mr-2 h-4 w-4" />
              <span>Finalizar ({answeredQuestions}/{totalQuestions})</span>
            </>
          ) : (
             <>
              <CheckCircle className="mr-2 h-4 w-4" />
              <span>Finalizar Avaliação</span>
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
