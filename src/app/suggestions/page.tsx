
"use client";

import React, { useState, useMemo } from "react";
import { Lightbulb, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { suggestBestPractices } from "@/ai/flows/compliance-best-practices";
import { useToast } from "@/hooks/use-toast";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { TermTooltip } from "@/components/term-tooltip";

// Helper function to parse and render text with formatting
const renderFormattedText = (text: string) => {
  const termRegex = /<Termo>(.*?)<\/Termo><Explicação>(.*?)<\/Explicação>/g;
  const boldRegex = /\*\*(.*?)\*\*/g;

  // Combine regex and process the string
  const combinedRegex = new RegExp(`(${termRegex.source}|${boldRegex.source})`, 'g');

  const parts = text.split(combinedRegex).filter(part => part);

  return parts.map((part, index) => {
    // Check for tooltip
    const termMatch = new RegExp(`^${termRegex.source}$`).exec(part);
    if (termMatch) {
      const [, term, explanation] = termMatch;
      return <TermTooltip key={index} term={term} explanation={explanation}>{term}</TermTooltip>;
    }

    // Check for bold
    const boldMatch = new RegExp(`^${boldRegex.source}$`).exec(part);
    if (boldMatch) {
      const [, boldText] = boldMatch;
      return <strong key={index}>{boldText}</strong>;
    }
    
    // Regular text
    return <span key={index}>{part}</span>;
  });
};

export default function SuggestionsPage() {
  const [loading, setLoading] = useState(false);
  const [problem, setProblem] = useState("");
  const [suggestions, setSuggestions] = useState<string[] | null>(null);
  const { toast } = useToast();

  const handleSuggest = async () => {
    if (!problem.trim()) {
      toast({
        variant: "destructive",
        title: "Campo obrigatório",
        description: "Por favor, descreva o problema de compliance.",
      });
      return;
    }
    setLoading(true);
    setSuggestions(null);
    try {
      const result = await suggestBestPractices({ complianceProblem: problem });
      setSuggestions(result.suggestedPolicies);
    } catch (error) {
      console.error("Failed to get suggestions:", error);
      toast({
        variant: "destructive",
        title: "Erro ao buscar sugestões",
        description: "Não foi possível conectar ao serviço de IA. Tente novamente mais tarde.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-start pt-8">
        <Card className="w-full max-w-3xl">
          <CardHeader>
            <CardTitle>Sugerir Melhores Práticas</CardTitle>
            <CardDescription className="font-semibold">
              Descreva um problema de compliance e a IA irá sugerir e classificar as melhores práticas e políticas para lidar com ele.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid w-full gap-1.5">
              <Label htmlFor="problem">Problema de Compliance</Label>
              <Textarea
                id="problem"
                placeholder="Ex: Risco de vazamento de dados de clientes em nossa plataforma de e-commerce."
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                rows={4}
              />
            </div>
            {loading && (
              <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
                <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                <p className="text-lg font-semibold">Buscando as melhores práticas...</p>
                <p className="text-sm text-foreground font-semibold">Isso pode levar alguns instantes.</p>
              </div>
            )}
            {suggestions && (
              <div>
                <h3 className="text-lg font-semibold mb-2">Sugestões de Políticas</h3>
                 <Accordion type="single" collapsible className="w-full">
                    {suggestions.map((suggestion, index) => (
                        <AccordionItem value={`item-${index}`} key={index}>
                            <AccordionTrigger>
                                <span className="text-left">{`Sugestão ${index + 1}`}</span>
                            </AccordionTrigger>
                            <AccordionContent>
                              <p>
                                {renderFormattedText(suggestion)}
                              </p>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                 </Accordion>
              </div>
            )}
            {!suggestions && !loading && (
                <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
                    <Lightbulb className="h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-lg font-semibold">Aguardando seu problema</p>
                    <p className="text-sm text-foreground font-semibold">Descreva a situação para receber sugestões personalizadas.</p>
                </div>
            )}
          </CardContent>
          <CardFooter>
            <Button onClick={handleSuggest} disabled={loading} className="w-full">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Sugerindo...
                </>
              ) : (
                "Sugerir Práticas"
              )}
            </Button>
          </CardFooter>
        </Card>
    </div>
  );
}
