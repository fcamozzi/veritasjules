import type { Risk, Policy, Resource } from './types';

export const mockRisks: Risk[] = [
  { id: 'R001', risk: 'Vazamento de dados de clientes', category: 'Cibernético', probability: 'Média', impact: 'Alto', status: 'Em Mitigação', mitigationPlan: 'Implementar criptografia end-to-end e realizar treinamentos de segurança.' },
  { id: 'R002', risk: 'Fraude em transações financeiras', category: 'Financeiro', probability: 'Baixa', impact: 'Alto', status: 'Aberto', mitigationPlan: 'Adotar sistema de detecção de anomalias em tempo real.' },
  { id: 'R003', risk: 'Não conformidade com a LGPD', category: 'Legal', probability: 'Alta', impact: 'Alto', status: 'Em Mitigação', mitigationPlan: 'Revisar todas as políticas de coleta e tratamento de dados.' },
  { id: 'R004', risk: 'Falha no sistema de produção', category: 'Operacional', probability: 'Média', impact: 'Médio', status: 'Fechado', mitigationPlan: 'Plano de contingência e backup implementado.' },
  { id: 'R005', risk: 'Ataque de Phishing a funcionários', category: 'Cibernético', probability: 'Alta', impact: 'Médio', status: 'Aberto', mitigationPlan: 'Campanhas de conscientização e filtros de e-mail avançados.' },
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
