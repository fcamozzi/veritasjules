
"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useRouter } from 'next/navigation';
import { mockCompletedAssessments } from '@/lib/mock-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MeetingRecords } from '@/components/library/meeting-records';

const levelColors: { [key: number]: string } = {
  0: 'bg-gray-400',
  1: 'bg-red-500',
  2: 'bg-orange-500',
  3: 'bg-yellow-500',
  4: 'bg-blue-500',
  5: 'bg-green-500',
};

const getMaturityLevel = (score: number) => {
  if (score >= 90) return { label: 'Otimizado', color: 'bg-green-500', value: 5 };
  if (score >= 70) return { label: 'Gerenciado', color: 'bg-blue-500', value: 4 };
  if (score >= 50) return { label: 'Definido', color: 'bg-yellow-500 text-black', value: 3 };
  if (score >= 30) return { label: 'Desenvolvendo', color: 'bg-orange-500', value: 2 };
  if (score >= 10) return { label: 'Inicial/Ad Hoc', color: 'bg-red-500', value: 1 };
  return { label: 'Inexistente', color: 'bg-gray-400', value: 0 };
};

function AssessmentsContent() {
    const router = useRouter();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <CardDescription className="font-semibold">
                    Visualize e compare os resultados das autoavaliações de maturidade em gestão de riscos.
                </CardDescription>
                <Button onClick={() => router.push('/assessment')}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Iniciar Nova Avaliação
                </Button>
            </div>
             <Accordion type="multiple" defaultValue={mockCompletedAssessments.map(a => a.id)} className="w-full space-y-4">
                {mockCompletedAssessments.map((assessment) => {
                const overallMaturity = getMaturityLevel(assessment.overallScore);
                const chartData = Object.values(assessment.scores).map(p => ({ name: p.title, Pontuação: p.score }));

                return (
                    <AccordionItem value={assessment.id} key={assessment.id} className="border rounded-lg bg-card">
                    <AccordionTrigger className="p-6 text-lg font-semibold hover:no-underline">
                        <div className="flex flex-col md:flex-row md:items-center justify-between w-full pr-4">
                            <div className='text-left'>
                                <p>Avaliação de {assessment.date}</p>
                                <p className="text-sm font-normal text-foreground font-semibold">Realizada por: {assessment.user}</p>
                            </div>
                            <div className="flex items-center gap-4 mt-2 md:mt-0">
                                <span className="text-base font-medium text-foreground">Maturidade Geral:</span>
                                <Badge className={`text-base ${overallMaturity.color}`}>{overallMaturity.label}</Badge>
                            </div>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="p-6 border-t">
                        <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <h3 className="font-semibold text-lg">Pontuação por Pilar</h3>
                            {Object.values(assessment.scores).map((pillar) => {
                            const pillarMaturity = getMaturityLevel(pillar.score);
                            return (
                                    <div key={pillar.title}>
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="text-sm font-medium">{pillar.title}</span>
                                            <Badge variant="outline" className={`text-xs ${pillarMaturity.color} border-transparent`}>{pillarMaturity.label}</Badge>
                                        </div>
                                        <Progress value={pillar.score} />
                                    </div>
                            )
                            })}
                        </div>
                        <div className="overflow-x-auto min-w-[300px] md:min-w-[400px]">
                            <h3 className="font-semibold text-lg mb-4 text-center">Gráfico de Resultados</h3>
                            <ResponsiveContainer width="100%" height={250}>
                                <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 20, left: 40, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                                    <XAxis type="number" domain={[0, 100]} />
                                    <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 12 }} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}
                                        labelStyle={{ color: 'hsl(var(--foreground))' }}
                                        formatter={(value: number) => [`${value}%`, "Pontuação"]}
                                    />
                                    <Legend />
                                    <Bar dataKey="Pontuação" fill="hsl(var(--primary))" barSize={30} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                        </div>
                    </AccordionContent>
                    </AccordionItem>
                );
                })}
            </Accordion>
        </div>
    )
}

export default function LibraryPage() {
  return (
    <div className="space-y-6">
      <CardHeader className="px-0">
            <CardTitle>Biblioteca</CardTitle>
      </CardHeader>
      
        <Tabs defaultValue="assessments">
            <TabsList className="mb-4">
                <TabsTrigger value="assessments">Autoavaliações</TabsTrigger>
                <TabsTrigger value="meetings">Registros de Reuniões</TabsTrigger>
            </TabsList>
            <TabsContent value="assessments">
                <AssessmentsContent />
            </TabsContent>
            <TabsContent value="meetings">
                <MeetingRecords />
            </TabsContent>
        </Tabs>
    </div>
  );
}
