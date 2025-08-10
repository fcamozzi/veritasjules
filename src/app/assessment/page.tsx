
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
import { CheckCircle, AlertTriangle, Info, ArrowLeft, ArrowRight, HelpCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { cn } from '@/lib/utils';
import { TermTooltip } from '@/components/term-tooltip';

const maturityLevels = [
  { value: 0, label: 'Inexistente' },
  { value: 1, label: 'Inicial' },
  { value: 2, label: 'Desenvolvendo' },
  { value: 3, label: 'Definido' },
  { value: 4, label: 'Gerenciado' },
  { value: 5, label: 'Otimizado' },
];

const maturityLevelDescriptions = [
    "0 - Inexistente: O processo não existe, não é executado ou não há evidências.",
    "1 - Inicial: O processo é reativo, informal e depende de indivíduos específicos.",
    "2 - Desenvolvendo: O processo começa a ser documentado, mas ainda é inconsistente.",
    "3 - Definido: O processo está padronizado e documentado em toda a organização.",
    "4 - Gerenciado: O processo é monitorado com métricas quantitativas (KPIs).",
    "5 - Otimizado: O processo é continuamente melhorado com base em dados e feedback."
];

const renderQuestionText = (text: string) => {
    const parts = text.split(/(\[\[.*?\]\])/g);
    return parts.map((part, index) => {
        if (part.startsWith('[[') && part.endsWith(']]')) {
            const [term, explanation] = part.slice(2, -2).split('|');
            return <TermTooltip key={index} term={term} explanation={explanation}>{term}</TermTooltip>;
        }
        return part;
    });
};

export default function AssessmentPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [answers, setAnswers] = useState<AssessmentAnswers>({});
  const [currentPillarIndex, setCurrentPillarIndex] = useState(0);

  const totalPillars = mockAssessmentPillars.length;
  const currentPillar = mockAssessmentPillars[currentPillarIndex];
  const questionsInCurrentPillar = currentPillar.questions.map(q => q.id);
  
  const answeredInCurrentPillar = questionsInCurrentPillar.filter(id => answers[id] !== undefined).length;
  const isCurrentPillarComplete = answeredInCurrentPillar === questionsInCurrentPillar.length;
  
  let questionCounter = 0;
    for (let i = 0; i < currentPillarIndex; i++) {
        questionCounter += mockAssessmentPillars[i].questions.length;
    }


  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: parseInt(value, 10),
    }));
  };

  const goToNextPillar = () => {
    if (isCurrentPillarComplete) {
      if (currentPillarIndex < totalPillars - 1) {
        setCurrentPillarIndex(currentPillarIndex + 1);
      }
    } else {
        toast({
            variant: 'destructive',
            title: 'Perguntas Pendentes',
            description: 'Por favor, responda todas as perguntas deste pilar para avançar.',
        });
    }
  };

  const goToPreviousPillar = () => {
    if (currentPillarIndex > 0) {
      setCurrentPillarIndex(currentPillarIndex - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const totalQuestions = mockAssessmentPillars.reduce((acc, pillar) => acc + pillar.questions.length, 0);
    const answeredQuestions = Object.keys(answers).length;

    if (answeredQuestions < totalQuestions) {
      toast({
        variant: 'destructive',
        title: 'Questionário Incompleto',
        description: 'Por favor, responda todas as perguntas antes de finalizar.',
      });
      return;
    }
    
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
    router.push('/library');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Autoavaliação de Maturidade em Gestão de Riscos</CardTitle>
        <CardDescription className="font-semibold">
          Avalie o nível de maturidade dos processos de GRC da sua organização.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-8">
            <div className="p-4 rounded-lg bg-muted/50">
                <div className="flex justify-between items-center mb-2">
                    <Label>Progresso dos Pilares</Label>
                    <span className="text-sm font-medium text-primary">{currentPillarIndex + 1} de {totalPillars}</span>
                </div>
                 <div className="flex w-full h-2 rounded-full bg-muted overflow-hidden">
                    {mockAssessmentPillars.map((_, index) => (
                        <div key={index} className="flex-1">
                            <div className={cn("h-full transition-colors", 
                                index < currentPillarIndex ? 'bg-primary' : 
                                index === currentPillarIndex ? 'bg-primary/50' : 'bg-muted'
                            )}></div>
                        </div>
                    ))}
                </div>
            </div>

             <Alert>
                <Info className="h-4 w-4" />
                <AlertTitle>Seja Honesto em Suas Respostas</AlertTitle>
                <AlertDescription className="font-semibold">
                    Para que a avaliação gere um resultado preciso e útil, é fundamental que suas respostas reflitam a realidade atual dos processos da sua empresa.
                </AlertDescription>
            </Alert>

             <Alert variant="default" className="bg-primary/5">
                <HelpCircle className="h-4 w-4" />
                <AlertTitle>Entenda os Níveis de Maturidade</AlertTitle>
                <AlertDescription>
                    <ul className="list-none space-y-1 mt-2">
                        {maturityLevelDescriptions.map((desc, index) => (
                            <li key={index} className="text-foreground text-xs font-semibold">{desc}</li>
                        ))}
                    </ul>
                </AlertDescription>
            </Alert>
            
            <div className="space-y-8">
                <h2 className="text-2xl font-semibold text-center">{currentPillar.title}</h2>
                <div className="space-y-8">
                    {currentPillar.questions.map((q, index) => {
                        const questionNumber = questionCounter + index + 1;
                        return (
                            <div key={q.id} className="p-4 border rounded-md">
                                <Label className="font-semibold text-base leading-relaxed flex items-start">
                                    <span className="mr-2 font-bold">{questionNumber}.</span>
                                    <span>{renderQuestionText(q.question)}</span>
                                </Label>
                                <RadioGroup
                                    onValueChange={(value) => handleAnswerChange(q.id, value)}
                                    value={String(answers[q.id] ?? '')}
                                    className="mt-4 flex flex-col space-y-2"
                                >
                                    {maturityLevels.map((level) => (
                                        <Label key={level.value} htmlFor={`${q.id}-${level.value}`} className="flex items-center gap-3 p-2 rounded-md hover:bg-accent cursor-pointer">
                                            <RadioGroupItem value={String(level.value)} id={`${q.id}-${level.value}`} />
                                            <span>{level.label}</span>
                                        </Label>
                                    ))}
                                </RadioGroup>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
         <Button variant="outline" onClick={goToPreviousPillar} disabled={currentPillarIndex === 0}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Anterior
         </Button>

        {currentPillarIndex < totalPillars - 1 ? (
             <Button onClick={goToNextPillar} disabled={!isCurrentPillarComplete}>
                Próximo
                <ArrowRight className="ml-2 h-4 w-4" />
             </Button>
        ) : (
            <Button onClick={handleSubmit} disabled={!isCurrentPillarComplete}>
                 <CheckCircle className="mr-2 h-4 w-4" />
                Finalizar Avaliação
            </Button>
        )}
      </CardFooter>
    </Card>
  );
}
