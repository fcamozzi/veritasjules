
import type { Risk, Policy, Resource, ActionPlan, AssessmentPillar, CompletedAssessment, MeetingRecord } from './types';

const calculateRiskLevel = (probability: number, impact: number): 'BAIXO' | 'MÉDIO' | 'ALTO' | 'EXTREMO' => {
  const score = probability * impact;
  if (score >= 16) return 'EXTREMO';
  if (score >= 10) return 'ALTO';
  if (score >= 5) return 'MÉDIO';
  return 'BAIXO';
};

const risksData: Omit<Risk, 'level'>[] = [
  {
    id: 'R001',
    name: 'Vulnerabilidade crítica de cibersegurança na plataforma',
    causes: ['Software desatualizado', 'Configuração incorreta de firewall'],
    consequences: ['Vazamento de dados de clientes', 'Perda de reputação', 'Multas regulatórias'],
    categories: ['Tecnológico', 'Segurança'],
    probability: { level: 2, label: 'Improvável' },
    impact: { level: 2, label: 'Menor' },
    responsibles: ['CTO'],
    actionPlans: ['PA001'],
    contingencyPlans: ['C001'],
  },
  {
    id: 'R002',
    name: 'Obsolescência da arquitetura de microserviços atual',
    causes: ['Falta de investimento em modernização', 'Débito técnico acumulado'],
    consequences: ['Dificuldade em implementar novas features', 'Aumento do custo de manutenção', 'Instabilidade do sistema'],
    categories: ['Tecnológico'],
    probability: { level: 4, label: 'Provável' },
    impact: { level: 4, label: 'Maior' },
    responsibles: ['Arquiteto Principal', 'Time de Engenharia'],
    actionPlans: ['PA002'],
    contingencyPlans: [],
  },
  {
    id: 'R005',
    name: 'Mudanças no GDPR afetando funcionalidades core',
    causes: ['Nova interpretação da lei por órgão regulador', 'Publicação de nova diretriz'],
    consequences: ['Necessidade de redesenvolvimento de funcionalidades', 'Risco de não conformidade temporária'],
    categories: ['Regulatório', 'Legal'],
    probability: { level: 3, label: 'Possível' },
    impact: { level: 4, label: 'Maior' },
    responsibles: ['Legal Counsel'],
    actionPlans: ['PA003'],
    contingencyPlans: ['C002'],
  },
  {
    id: 'R006',
    name: 'Não conformidade com novas regulamentações de IA',
    causes: ['Falta de clareza na nova legislação', 'Rápida evolução da tecnologia de IA'],
    consequences: ['Interrupção do desenvolvimento de produtos de IA', 'Sanções legais'],
    categories: ['Regulatório', 'IA'],
    probability: { level: 4, label: 'Provável' },
    impact: { level: 3, label: 'Moderado' },
    responsibles: ['Conselheiro de Compliance', 'Head de IA'],
    actionPlans: [],
    contingencyPlans: [],
  },
  {
    id: 'R007',
    name: 'Entrada de Microsoft/Google no mercado de compliance',
    causes: ['Aquisição de concorrente menor por um grande player', 'Lançamento de produto similar com forte investimento'],
    consequences: ['Perda de market share', 'Pressão sobre preços', 'Aumento do custo de aquisição de clientes'],
    categories: ['Mercado'],
    probability: { level: 3, label: 'Possível' },
    impact: { level: 5, label: 'Catastrófico' },
    responsibles: ['CEO', 'Diretoria'],
    actionPlans: ['PA004'],
    contingencyPlans: ['C003'],
  },
];

export const mockRisks: Risk[] = risksData.map(risk => ({
  ...risk,
  level: calculateRiskLevel(risk.probability.level, risk.impact.level),
}));

export const mockActionPlans: ActionPlan[] = [
    { id: 'PA001', title: 'Implementar WAF', type: 'Ação', description: 'Implementar Web Application Firewall para mitigar ataques.', priority: 'Alta', status: 'Em Implantação', assignee: 'Time de Segurança', dueDate: '2024-09-30' },
    { id: 'PA002', title: 'Refatorar Microsserviços', type: 'Ação', description: 'Iniciar projeto de refatoração da arquitetura legada.', priority: 'Alta', status: 'Existente', assignee: 'Time de Engenharia', dueDate: '2025-03-31' },
    { id: 'PA003', title: 'Revisar Política de Dados', type: 'Ação', description: 'Revisar e adaptar a política de privacidade de dados conforme novas diretrizes do GDPR.', priority: 'Média', status: 'Implantados', assignee: 'Legal Counsel', dueDate: '2024-07-15' },
    { id: 'PA004', title: 'Análise Competitiva', type: 'Ação', description: 'Realizar análise competitiva aprofundada.', priority: 'Crítica', status: 'Em Implantação', assignee: 'Diretoria', dueDate: '2024-08-30' },
    { id: 'C001', title: 'Plano de Comunicação de Crise', type: 'Contingência', description: 'Ativar plano de comunicação para incidentes de segurança.', priority: 'Alta', status: 'Existente', assignee: 'Time de Comunicação', dueDate: 'N/A', lastSimulationDate: '2024-03-10', nextSimulationDate: '2024-09-10' },
    { id: 'C002', title: 'Equipe Jurídica Externa', type: 'Contingência', description: 'Acionar equipe jurídica externa para avaliação de impacto regulatório.', priority: 'Média', status: 'Existente', assignee: 'Conselheiro de Compliance', dueDate: 'N/A', lastSimulationDate: '2024-01-20', nextSimulationDate: '2025-01-20' },
    { id: 'C003', title: 'Diversificação de Produto', type: 'Contingência', description: 'Acelerar plano de diversificação de produto.', priority: 'Alta', status: 'Existente', assignee: 'CEO', dueDate: 'N/A', lastSimulationDate: 'N/A', nextSimulationDate: '2024-12-01' },
];


export const mockPolicies: Policy[] = [
  { id: 'P001', title: 'Política de Segurança da Informação', type: 'Política', status: 'Ativo', createdAt: '2023-01-15' },
  { id: 'P002', title: 'Procedimento de Resposta a Incidentes', type: 'Procedimento', status: 'Ativo', createdAt: '2023-02-20' },
  { id: 'P003', title: 'Template de Acordo de Confidencialidade', type: 'Template', status: 'Ativo', createdAt: '2023-03-10' },
  { id: 'P004', title: 'Política de Privacidade e Proteção de Dados', type: 'Política', status: 'Em Desenvolvimento', createdAt: '2023-08-01' },
  { id: 'P005', title: 'Procedimento de Onboarding de Colaboradores', type: 'Procedimento', status: 'Ativo', createdAt: '2022-11-05' },
];

export const mockResources: Resource[] = [
    { id: 'RES001', title: 'Guia Completo da LGPD', type: 'document', description: 'Documento detalhado sobre a Lei Geral de Proteção de Dados.', tags: ['lgpd', 'legal', 'dados'], url: '#' },
    { id: 'RES002', title: 'Webinar: Prevenção a Fraudes', type: 'video', description: 'Gravação do webinar sobre as melhores práticas para prevenção de fraudes financeiras.', tags: ['fraude', 'financeiro', 'webinar'], url: '#' },
    { id: 'RES003', title: 'Norma ISO 27001', type: 'standard', description: 'Padrão internacional para sistemas de gestão de segurança da informação.', tags: ['iso27001', 'segurança', 'padrão'], url: '#' },
    { id: 'RES004', title: 'Checklist de Compliance Trabalhista', type: 'document', description: 'Um checklist prático para garantir a conformidade com as leis trabalhistas.', tags: ['trabalhista', 'legal', 'checklist'], url: '#' },
    { id: 'RES005', title: 'Introdução à Governança Corporativa', type: 'video', description: 'Vídeo explicativo sobre os conceitos fundamentais de governança.', tags: ['governança', 'video', 'princípios'], url: '#' },
];


export const mockAssessmentPillars: AssessmentPillar[] = [
  {
    id: 'p1',
    title: 'Governança e Estratégia',
    questions: [
      { id: 'q1', question: 'A responsabilidade pela gestão de riscos está claramente definida e atribuída (ex: Comitê de Riscos)?' },
      { id: 'q2', question: 'Existe uma política de gestão de riscos formalizada, aprovada e comunicada?' },
      { id: 'q3', question: 'O apetite a risco da organização está definido e alinhado com a estratégia de negócios?' },
      { id: 'q13', question: 'O programa de compliance possui um responsável (ex: Conselheiro de Compliance) com autonomia e recursos adequados?' },
      { id: 'q14', question: 'As métricas de desempenho de [[GRC (Governança, Risco e Compliance)|GRC é uma abordagem estruturada para alinhar TI com objetivos de negócio, gerenciando riscos e atendendo a requisitos de conformidade.]] ([[KPIs|Key Performance Indicators]] e [[KRIs|Key Risk Indicators]]) são reportadas e analisadas criticamente pela alta gestão?' },
    ],
  },
  {
    id: 'p2',
    title: 'Cultura e Conscientização',
    questions: [
      { id: 'q4', question: 'A alta administração demonstra ativamente seu compromisso com a gestão de riscos ([[tone at the top|O termo refere-se à atitude da liderança em relação à ética e conformidade, que influencia toda a organização]])?' },
      { id: 'q5', question: 'Existem programas de treinamento contínuo sobre riscos e compliance para os colaboradores?' },
      { id: 'q6', question: 'A comunicação sobre riscos é transparente e encoraja os colaboradores a reportar preocupações sem medo de retaliação?' },
      { id: 'q15', question: 'Existe um canal de denúncias independente e eficaz, amplamente divulgado e com processo de investigação formal?' },
      { id: 'q16', question: 'O desempenho em compliance e ética é um fator considerado nas avaliações de desempenho e promoções?' },
    ],
  },
  {
    id: 'p3',
    title: 'Processo e Metodologia',
    questions: [
      { id: 'q7', question: 'O processo de identificação de riscos é sistemático e cobre todas as áreas críticas da organização?' },
      { id: 'q8', question: 'A metodologia de avaliação de riscos (probabilidade e impacto) é consistente e bem definida?' },
      { id: 'q9', question: 'Os planos de resposta aos riscos são documentados, monitorados e atualizados regularmente?' },
      { id: 'q17', question: 'Existe um processo formal de [[Due Diligence|Diligência Prévia de terceiros para avaliar riscos de corrupção, reputacionais e outros]]?' },
      { id: 'q18', question: 'Os controles internos são testados periodicamente para garantir sua eficácia e adequação?' },
    ],
  },
    {
    id: 'p4',
    title: 'Tecnologia e Ferramentas',
    questions: [
      { id: 'q10', question: 'A organização utiliza uma plataforma centralizada para registrar e monitorar os riscos, controles e planos de ação?' },
      { id: 'q11', question: 'Os principais indicadores de risco ([[KRIs|Key Risk Indicators]]) são monitorados por meio de dashboards ou relatórios automatizados?' },
      { id: 'q12', question: 'As ferramentas de gestão de riscos estão integradas com outros sistemas relevantes (ex: auditoria, compliance)?' },
      { id: 'q19', question: 'A empresa utiliza automação (ex: [[RPA|Robotic Process Automation]], IA) para monitorar transações e identificar potenciais violações de políticas?' },
      { id: 'q20', question: 'Existe um sistema para gerenciar o ciclo de vida de políticas e procedimentos (criação, revisão, aprovação, comunicação)?' },
    ],
  },
];

export const mockCompletedAssessments: CompletedAssessment[] = [
  {
    id: 'A001',
    date: '2024-06-01',
    user: 'Admin',
    scores: {
      p1: { score: 75, title: 'Governança e Estratégia' },
      p2: { score: 60, title: 'Cultura e Conscientização' },
      p3: { score: 80, title: 'Processo e Metodologia' },
      p4: { score: 50, title: 'Tecnologia e Ferramentas' },
    },
    overallScore: 66,
  },
    {
    id: 'A002',
    date: '2023-12-15',
    user: 'Admin',
    scores: {
      p1: { score: 65, title: 'Governança e Estratégia' },
      p2: { score: 55, title: 'Cultura e Conscientização' },
      p3: { score: 70, title: 'Processo e Metodologia' },
      p4: { score: 40, title: 'Tecnologia e Ferramentas' },
    },
    overallScore: 58,
  },
];

export const mockMeetingRecords: MeetingRecord[] = [
  { id: 'M001', title: 'Reunião Trimestral do Comitê de Riscos', date: '2024-05-20', participants: ['CEO', 'CFO', 'CTO', 'Conselheiro de Compliance'], url: '#' },
  { id: 'M002', title: 'Análise de Riscos do Projeto Phoenix', date: '2024-05-15', participants: ['Head de IA', 'Arquiteto Principal', 'Time de Engenharia'], url: '#' },
  { id: 'M003', title: 'Revisão da Política de Segurança da Informação', date: '2024-04-30', participants: ['CTO', 'Time de Segurança', 'Legal Counsel'], url: '#' },
];
