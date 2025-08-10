
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CheckCircle, Landmark, ShieldCheck, Scale, Users, Megaphone, Search, Microscope, Handshake, Target, Gavel } from "lucide-react";

const pillars = [
  {
    icon: <Target className="h-6 w-6 text-primary" />,
    title: "Comprometimento da Alta Gestão (Tone at the Top)",
    content: "O sucesso de um programa de compliance começa no topo. A liderança deve demonstrar, por meio de ações e palavras, um compromisso inequívoco com a cultura de ética e integridade. Isso envolve alocar recursos adequados, participar ativamente das iniciativas e responsabilizar-se pelos resultados."
  },
  {
    icon: <Scale className="h-6 w-6 text-primary" />,
    title: "Avaliação de Riscos (Risk Assessment)",
    content: "Nenhuma empresa é imune a riscos. Este pilar envolve a identificação, análise e avaliação periódica dos riscos de compliance específicos para a organização. Uma avaliação de riscos eficaz permite que a empresa priorize seus esforços e recursos nas áreas de maior vulnerabilidade."
  },
  {
    icon: <ShieldCheck className="h-6 w-6 text-primary" />,
    title: "Código de Conduta e Políticas Internas",
    content: "Documentos claros e acessíveis que estabelecem as expectativas de comportamento para todos os colaboradores. O Código de Conduta serve como a constituição da empresa, enquanto as políticas detalham procedimentos específicos para áreas como anticorrupção, assédio e proteção de dados."
  },
    {
    icon: <Users className="h-6 w-6 text-primary" />,
    title: "Controles Internos",
    content: "São os mecanismos, regras e procedimentos implementados para garantir que as políticas sejam cumpridas e que os riscos sejam mitigados. Exemplos incluem alçadas de aprovação, segregação de funções e reconciliações financeiras. Eles são a aplicação prática das diretrizes de compliance."
  },
  {
    icon: <Megaphone className="h-6 w-6 text-primary" />,
    title: "Treinamento e Comunicação",
    content: "Não basta ter regras; é preciso que todos as conheçam. Este pilar foca em educar continuamente os colaboradores sobre suas responsabilidades de compliance, as políticas da empresa e os riscos relevantes. A comunicação deve ser clara, constante e adaptada a diferentes públicos."
  },
  {
    icon: <Search className="h-6 w-6 text-primary" />,
    title: "Canais de Denúncia (Whistleblowing)",
    content: "Criação de canais seguros e confidenciais para que colaboradores e terceiros possam relatar suspeitas de irregularidades sem medo de retaliação. A existência e a confiança nesses canais são vitais para a detecção precoce de problemas."
  },
   {
    icon: <Microscope className="h-6 w-6 text-primary" />,
    title: "Monitoramento e Auditoria",
    content: "Verificação contínua para garantir que o programa de compliance está funcionando como esperado. Isso inclui auditorias internas, monitoramento de transações e análise de dados para identificar desvios e oportunidades de melhoria."
  },
  {
    icon: <Handshake className="h-6 w-6 text-primary" />,
    title: "Due Diligence de Terceiros",
    content: "A responsabilidade de uma empresa se estende à sua cadeia de valor. Este pilar consiste em investigar a integridade e a reputação de parceiros de negócios, fornecedores e outros terceiros antes de iniciar um relacionamento, mitigando riscos de corrupção e outras violações."
  },
];


export default function CompliancePillarsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>O Que é Compliance?</CardTitle>
          <CardDescription className="font-semibold">Entenda a origem, a finalidade e as vantagens de um programa de governança e conformidade.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-foreground font-semibold">
          <p>
            A palavra "Compliance" vem do verbo em inglês "to comply", que significa agir de acordo com uma regra, uma instrução ou um comando. No mundo corporativo, <strong className="text-foreground">Compliance é o conjunto de disciplinas para fazer cumprir as normas</strong> legais e regulamentares, as políticas e as diretrizes estabelecidas para o negócio, bem como evitar, detectar e tratar quaisquer desvios ou inconformidades que possam ocorrer.
          </p>
          <p>
            Sua origem como instrumento de controle interno remonta ao início do século XX nos Estados Unidos, com a criação do Banco Central Americano (FED) em 1913. No entanto, ganhou força globalmente a partir da década de 1970 com leis como o FCPA (Foreign Corrupt Practices Act), que visava combater a corrupção por empresas americanas no exterior. Hoje, é um elemento central da <strong className="text-foreground">Governança, Risco e Compliance (GRC)</strong>.
          </p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Landmark className="text-primary" />
            Principais Benefícios do Compliance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {[
              { text: "Proteção da Reputação e da Marca.", icon: <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" /> },
              { text: "Redução de multas em caso de violações (conforme a Lei Anticorrupção brasileira - Lei nº 12.846/2013, e legislações internacionais como o FCPA americano e o UK Bribery Act).", icon: <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" /> },
              { text: "Decisões do STJ, TCU e TCE/GO já consideram programas de compliance como critério para atenuação de sanções e avaliação da boa-fé corporativa.", icon: <Gavel className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" /> },
              { text: "Aumento da Vantagem Competitiva e Sustentabilidade do Negócio.", icon: <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" /> },
              { text: "Prevenção de Perdas Financeiras e Sanções Legais.", icon: <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" /> },
              { text: "Melhora da Eficiência Operacional e Tomada de Decisão.", icon: <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" /> },
              { text: "Fomento de um Ambiente de Trabalho Ético e Seguro.", icon: <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" /> },
              { text: "Maior Atração e Retenção de Talentos e Investidores.", icon: <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" /> }
            ].map((benefit, index) => (
              <li key={index} className="flex items-start">
                {benefit.icon}
                <span className="text-foreground font-semibold">{benefit.text}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Os Pilares de um Programa de Compliance Efetivo</CardTitle>
          <CardDescription className="font-semibold">Um programa robusto se sustenta em pilares interconectados que criam uma cultura de integridade.</CardDescription>
        </CardHeader>
        <CardContent>
           <Accordion type="single" collapsible className="w-full">
            {pillars.map((pillar, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger className="text-base hover:no-underline">
                  <div className="flex items-center gap-4">
                    {pillar.icon}
                    <span className="font-semibold">{pillar.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-foreground font-semibold pl-14 text-sm">
                  {pillar.content}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
