import type { Risk, Policy, Resource, ActionPlan } from './types';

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
    categories: ['Regulatório', 'IA'],
    probability: { level: 4, label: 'Provável' },
    impact: { level: 3, label: 'Moderado' },
    responsibles: ['Chief Legal Officer', 'Head de IA'],
    actionPlans: [],
    contingencyPlans: [],
  },
  {
    id: 'R007',
    name: 'Entrada de Microsoft/Google no mercado de compliance',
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
    { id: 'C002', title: 'Equipe Jurídica Externa', type: 'Contingência', description: 'Acionar equipe jurídica externa para avaliação de impacto regulatório.', priority: 'Média', status: 'Existente', assignee: 'Chief Legal Officer', dueDate: 'N/A', lastSimulationDate: '2024-01-20', nextSimulationDate: '2025-01-20' },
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
