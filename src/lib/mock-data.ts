import type { Risk, Policy, Resource } from './types';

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
    category: 'Médico',
    probability: { level: 2, label: 'Improvável' },
    impact: { level: 2, label: 'Menor' },
    responsible: 'CTO',
    status: 'Em Mitigação',
  },
  {
    id: 'R002',
    name: 'Obsolescência da arquitetura de microserviços atual',
    category: 'Tecnológico',
    probability: { level: 4, label: 'Provável' },
    impact: { level: 4, label: 'Maior' },
    responsible: 'Arquiteto Principal',
    status: 'Monitoramento',
  },
  {
    id: 'R003',
    name: 'Falha de escalabilidade durante picos de demanda',
    category: 'Tecnológico',
    probability: { level: 2, label: 'Improvável' },
    impact: { level: 4, label: 'Maior' },
    responsible: 'DevOps Lead',
    status: 'Mitigado',
  },
  {
    id: 'R004',
    name: 'Perda de certificação SOC 2 Type II',
    category: 'Regulatório',
    probability: { level: 2, label: 'Improvável' },
    impact: { level: 5, label: 'Catastrófico' },
    responsible: 'Compliance Officer',
    status: 'Mitigado',
  },
  {
    id: 'R005',
    name: 'Mudanças no GDPR afetando funcionalidades core',
    category: 'Regulatório',
    probability: { level: 3, label: 'Possível' },
    impact: { level: 4, label: 'Maior' },
    responsible: 'Legal Counsel',
    status: 'Em Mitigação',
  },
  {
    id: 'R006',
    name: 'Não conformidade com novas regulamentações de IA',
    category: 'Regulatório',
    probability: { level: 4, label: 'Provável' },
    impact: { level: 3, label: 'Moderado' },
    responsible: 'Chief Legal Officer',
    status: 'Identificado',
  },
  {
    id: 'R007',
    name: 'Entrada de Microsoft/Google no mercado de compliance',
    category: 'Mercado',
    probability: { level: 3, label: 'Possível' },
    impact: { level: 5, label: 'Catastrófico' },
    responsible: 'CEO',
    status: 'Monitoramento',
  },
];

export const mockRisks: Risk[] = risksData.map(risk => ({
  ...risk,
  level: calculateRiskLevel(risk.probability.level, risk.impact.level),
}));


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
